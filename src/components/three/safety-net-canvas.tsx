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

    // PerspectiveCamera — Z deformation is visible as perspective distortion
    const CAM_Z = 6;
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.z = CAM_Z;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Grid — sized to always overfill the camera frustum ───────────────────
    // At z=0, fov=60, cam_z=6: visible height = 2 * tan(30°) * 6 ≈ 6.93 units
    // visible width = height * aspect
    const ROWS = 22, COLS = 36, SPACING = 0.38;

    const origPos: THREE.Vector3[] = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++)
        origPos.push(new THREE.Vector3(
          (c - (COLS - 1) / 2) * SPACING,
          (r - (ROWS - 1) / 2) * SPACING,
          0
        ));

    const linePts: THREE.Vector3[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        if (c < COLS - 1) linePts.push(origPos[i].clone(), origPos[i + 1].clone());
        if (r < ROWS - 1) linePts.push(origPos[i].clone(), origPos[i + COLS].clone());
        if (c < COLS - 1 && r < ROWS - 1) linePts.push(origPos[i].clone(), origPos[i + COLS + 1].clone());
      }
    }
    const lineOriginals = linePts.map(p => p.clone());

    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.22 });
    const netLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(netLines);

    const dotArr = new Float32Array(origPos.length * 3);
    origPos.forEach((p, i) => { dotArr[i*3]=p.x; dotArr[i*3+1]=p.y; dotArr[i*3+2]=p.z; });
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotArr, 3));
    const dotMat = new THREE.PointsMaterial({ color: 0xf59e0b, size: 0.055, transparent: true, opacity: 0.7, sizeAttenuation: true });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    // ── Pointer in NDC (-1..1) ────────────────────────────────────────────────
    const ptr = { tx: 0, ty: 0, x: 0, y: 0, drag: 0, tdrag: 0 };

    const toNDC = (clientX: number, clientY: number) => {
      const rect = mount.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width)  *  2 - 1,
        y: ((clientY - rect.top)  / rect.height) * -2 + 1,
      };
    };

    const onMouseMove = (e: MouseEvent) => {
      const n = toNDC(e.clientX, e.clientY);
      ptr.tx = n.x; ptr.ty = n.y;
      ptr.tdrag = e.buttons === 1 ? 1 : 0;
    };
    const onMouseDown = () => { ptr.tdrag = 1; };
    const onMouseUp   = () => { ptr.tdrag = 0; };
    const onTouchMove = (e: TouchEvent) => {
      const n = toNDC(e.touches[0].clientX, e.touches[0].clientY);
      ptr.tx = n.x; ptr.ty = n.y; ptr.tdrag = 1;
    };
    const onTouchEnd = () => { ptr.tdrag = 0; };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup",   onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend",  onTouchEnd);

    // ── Deform ────────────────────────────────────────────────────────────────
    let frameId: number, t = 0;

    // Map NDC mouse to scene units (same scale as grid)
    const visH = 2 * Math.tan((60 * Math.PI / 180) / 2) * CAM_Z; // ~6.93
    const visW = visH * (W / H);

    const deform = (attr: THREE.BufferAttribute, originals: THREE.Vector3[]) => {
      const mx = ptr.x * visW / 2;
      const my = ptr.y * visH / 2;

      for (let i = 0; i < originals.length; i++) {
        const o = originals[i];
        const dx = o.x - mx;
        const dy = o.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Ambient wave — always rippling
        const wave = Math.sin(dist * 2.2 - t * 1.8) * 0.12 * Math.exp(-dist * 0.28);

        // Mouse ripple — strong Z push, visible as perspective bulge
        const ripple = Math.exp(-dist * 0.9) * 0.5 * Math.sin(dist * 1.5 - t * 4.5);

        // Drag — pulls mesh toward camera
        const pull = ptr.drag * Math.exp(-dist * 0.7) * 1.2;

        attr.setXYZ(i, o.x, o.y, o.z + wave + ripple + pull);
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
      W = mount.clientWidth;
      H = mount.clientHeight;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H);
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
