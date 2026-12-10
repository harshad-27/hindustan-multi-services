"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

export function SafetyNetCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Use window dimensions directly — section is always 100vw
    let W = window.innerWidth;
    let H = mount.clientHeight || window.innerHeight;

    // ── Option B: 1 unit = 1 pixel ───────────────────────────────────────────
    // fov is calculated so that at cameraZ distance, the viewport is exactly W×H px
    const CAM_Z = 600;

    const makeFov = (h: number) =>
      2 * Math.atan(h / (2 * CAM_Z)) * (180 / Math.PI);

    const camera = new THREE.PerspectiveCamera(makeFov(H), W / H, 0.1, 2000);
    camera.position.z = CAM_Z;

    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Grid in pixel units — always covers W×H exactly ──────────────────────
    const SPACING = 52; // px between nodes

    const buildGrid = (w: number, h: number) => {
      // +2 cols/rows so grid bleeds past edges
      const cols = Math.ceil(w / SPACING) + 2;
      const rows = Math.ceil(h / SPACING) + 2;
      const pts: THREE.Vector3[] = [];
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
          pts.push(new THREE.Vector3(
            c * SPACING - w / 2 - SPACING,
            r * SPACING - h / 2 - SPACING,
            0
          ));
      return { pts, cols, rows };
    };

    const buildLines = (pos: THREE.Vector3[], cols: number, rows: number) => {
      const lp: THREE.Vector3[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (c < cols - 1) lp.push(pos[i].clone(), pos[i + 1].clone());
          if (r < rows - 1) lp.push(pos[i].clone(), pos[i + cols].clone());
          if (c < cols - 1 && r < rows - 1) lp.push(pos[i].clone(), pos[i + cols + 1].clone());
        }
      }
      return lp;
    };

    let { pts: origPos, cols: COLS, rows: ROWS } = buildGrid(W, H);
    let lineOriginals = buildLines(origPos, COLS, ROWS);

    const lineGeo = new THREE.BufferGeometry().setFromPoints(lineOriginals.map(p => p.clone()));
    const lineMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.22 });
    const netLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(netLines);

    const makeDotBuf = (pos: THREE.Vector3[]) => {
      const a = new Float32Array(pos.length * 3);
      pos.forEach((p, i) => { a[i*3]=p.x; a[i*3+1]=p.y; a[i*3+2]=p.z; });
      return a;
    };
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(makeDotBuf(origPos), 3));
    // sizeAttenuation false + size in px — consistent dot size regardless of Z deform
    const dotMat = new THREE.PointsMaterial({ color: 0xf59e0b, size: 3.5, transparent: true, opacity: 0.65, sizeAttenuation: false });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    // ── Pointer in pixel space ────────────────────────────────────────────────
    const ptr = { tx: 0, ty: 0, x: 0, y: 0, drag: 0, tdrag: 0 };

    const toPx = (clientX: number, clientY: number) => {
      const rect = mount.getBoundingClientRect();
      return {
        x:  (clientX - rect.left) - W / 2,
        y: -((clientY - rect.top) - H / 2),
      };
    };

    const onMouseMove = (e: MouseEvent) => {
      const p = toPx(e.clientX, e.clientY);
      ptr.tx = p.x; ptr.ty = p.y;
      ptr.tdrag = e.buttons === 1 ? 1 : 0;
    };
    const onMouseDown = () => { ptr.tdrag = 1; };
    const onMouseUp   = () => { ptr.tdrag = 0; };
    const onTouchMove = (e: TouchEvent) => {
      const p = toPx(e.touches[0].clientX, e.touches[0].clientY);
      ptr.tx = p.x; ptr.ty = p.y; ptr.tdrag = 1;
    };
    const onTouchEnd = () => { ptr.tdrag = 0; };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup",   onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend",  onTouchEnd);

    // ── Animation ─────────────────────────────────────────────────────────────
    let frameId: number, t = 0;
    const INFLUENCE = 200; // px

    const deform = (attr: THREE.BufferAttribute, originals: THREE.Vector3[]) => {
      for (let i = 0; i < originals.length; i++) {
        const o = originals[i];
        const dx = o.x - ptr.x;
        const dy = o.y - ptr.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Ambient wave — always present, slow
        const wave = Math.sin(dist * 0.03 - t * 1.8) * 8 * Math.exp(-dist * 0.004);

        // Mouse proximity — smooth subtle Z push
        const ripple = Math.exp(-dist / INFLUENCE) * 30 * Math.sin(dist * 0.025 - t * 2.5);

        // Drag — gentle pull toward camera
        const pull = ptr.drag * Math.exp(-dist / (INFLUENCE * 0.8)) * 55;

        attr.setXYZ(i, o.x, o.y, wave + ripple + pull);
      }
      attr.needsUpdate = true;
    };

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.008;

      ptr.x    += (ptr.tx    - ptr.x)    * 0.08;
      ptr.y    += (ptr.ty    - ptr.y)    * 0.08;
      ptr.drag += (ptr.tdrag - ptr.drag) * 0.12;

      deform(lineGeo.attributes.position as THREE.BufferAttribute, lineOriginals);
      deform(dotGeo.attributes.position  as THREE.BufferAttribute, origPos);

      renderer.render(scene, camera);
    };
    animate();

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => {
      W = window.innerWidth;
      H = mount.clientHeight || window.innerHeight;

      camera.fov = makeFov(H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H);

      // Rebuild grid for new dimensions
      const g = buildGrid(W, H);
      origPos = g.pts; COLS = g.cols; ROWS = g.rows;
      lineOriginals = buildLines(origPos, COLS, ROWS);
      lineGeo.setFromPoints(lineOriginals.map(p => p.clone()));
      dotGeo.setAttribute("position", new THREE.BufferAttribute(makeDotBuf(origPos), 3));
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup",   onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend",  onTouchEnd);
      window.removeEventListener("resize",    onResize);
      renderer.dispose();
      lineGeo.dispose(); lineMat.dispose();
      dotGeo.dispose();  dotMat.dispose();
      // Guard: only clear if canvas is still a child (avoids removeChild crash on nav)
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}
