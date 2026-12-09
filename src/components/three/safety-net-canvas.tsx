"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

export function SafetyNetCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let W = mount.clientWidth;
    let H = mount.clientHeight;

    const scene = new THREE.Scene();

    // OrthographicCamera — maps exactly to pixel space, zero gaps
    const makeCamera = (w: number, h: number) =>
      new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 100);

    let camera = makeCamera(W, H);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Grid in pixel space ───────────────────────────────────────────────────
    const SPACING = 48; // px between nodes

    const buildGrid = (w: number, h: number) => {
      const cols = Math.ceil(w / SPACING) + 2;
      const rows = Math.ceil(h / SPACING) + 2;
      const pts: THREE.Vector3[] = [];

      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
          pts.push(new THREE.Vector3(
            c * SPACING - w / 2 - SPACING / 2,
            r * SPACING - h / 2 - SPACING / 2,
            0
          ));

      return { pts, cols, rows };
    };

    let { pts: origPos, cols: COLS, rows: ROWS } = buildGrid(W, H);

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

    let lineOriginals = buildLines(origPos, COLS, ROWS);

    const lineGeo = new THREE.BufferGeometry().setFromPoints(lineOriginals);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.25 });
    const netLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(netLines);

    const dotGeo = new THREE.BufferGeometry();
    const makeDotArr = (pos: THREE.Vector3[]) => {
      const a = new Float32Array(pos.length * 3);
      pos.forEach((p, i) => { a[i*3]=p.x; a[i*3+1]=p.y; a[i*3+2]=p.z; });
      return a;
    };
    dotGeo.setAttribute("position", new THREE.BufferAttribute(makeDotArr(origPos), 3));
    const dotMat = new THREE.PointsMaterial({ color: 0xf59e0b, size: 3, transparent: true, opacity: 0.65, sizeAttenuation: false });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    // ── Pointer ───────────────────────────────────────────────────────────────
    const ptr = { tx: 0, ty: 0, x: 0, y: 0, drag: 0, tdrag: 0 };

    // Convert client coords → scene pixel space
    const toScene = (clientX: number, clientY: number) => {
      const rect = mount.getBoundingClientRect();
      return {
        x: (clientX - rect.left) - W / 2,
        y: -(clientY - rect.top) + H / 2,
      };
    };

    const onMouseMove = (e: MouseEvent) => {
      const s = toScene(e.clientX, e.clientY);
      ptr.tx = s.x; ptr.ty = s.y;
      ptr.tdrag = e.buttons === 1 ? 1 : 0;
    };
    const onMouseDown = () => { ptr.tdrag = 1; };
    const onMouseUp   = () => { ptr.tdrag = 0; };
    const onTouchMove = (e: TouchEvent) => {
      const s = toScene(e.touches[0].clientX, e.touches[0].clientY);
      ptr.tx = s.x; ptr.ty = s.y; ptr.tdrag = 1;
    };
    const onTouchEnd = () => { ptr.tdrag = 0; };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup",   onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend",  onTouchEnd);

    // ── Animation ─────────────────────────────────────────────────────────────
    let frameId: number, t = 0;
    const INFLUENCE = 180; // px radius of mouse effect

    const deform = (attr: THREE.BufferAttribute, originals: THREE.Vector3[]) => {
      for (let i = 0; i < originals.length; i++) {
        const o = originals[i];
        const dx = o.x - ptr.x;
        const dy = o.y - ptr.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Ambient slow wave
        const wave = Math.sin(dist * 0.035 - t * 2.2) * 6 * Math.exp(-dist * 0.004);

        // Mouse ripple — strong, always on hover
        const ripple = Math.exp(-dist / INFLUENCE) * 28 * Math.sin(dist * 0.05 - t * 5.0);

        // Drag pull — Z depth push
        const pull = ptr.drag * Math.exp(-dist / (INFLUENCE * 0.7)) * 40;

        attr.setXYZ(i, o.x, o.y, wave + ripple + pull);
      }
      attr.needsUpdate = true;
    };

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.008;

      ptr.x    += (ptr.tx    - ptr.x)    * 0.08;
      ptr.y    += (ptr.ty    - ptr.y)    * 0.08;
      ptr.drag += (ptr.tdrag - ptr.drag) * 0.14;

      deform(lineGeo.attributes.position as THREE.BufferAttribute, lineOriginals);
      deform(dotGeo.attributes.position  as THREE.BufferAttribute, origPos);

      renderer.render(scene, camera);
    };
    animate();

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => {
      W = mount.clientWidth;
      H = mount.clientHeight;

      // Rebuild grid to fill new size
      const g = buildGrid(W, H);
      origPos = g.pts; COLS = g.cols; ROWS = g.rows;
      lineOriginals = buildLines(origPos, COLS, ROWS);

      lineGeo.setFromPoints(lineOriginals);
      dotGeo.setAttribute("position", new THREE.BufferAttribute(makeDotArr(origPos), 3));

      camera = makeCamera(W, H);
      camera.position.z = 10;

      renderer.setSize(W, H);
      renderer.render(scene, camera);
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
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}
