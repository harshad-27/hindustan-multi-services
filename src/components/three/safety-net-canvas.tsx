"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

export function SafetyNetCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Grid ─────────────────────────────────────────────────────────────────
    const COLS = 40, ROWS = 24, SPACING = 0.26;
    const origPos: THREE.Vector3[] = [];

    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++)
        origPos.push(new THREE.Vector3((c - COLS / 2) * SPACING, (r - ROWS / 2) * SPACING, 0));

    // Line segments — horizontal + vertical + one diagonal for net feel
    const linePts: THREE.Vector3[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        if (c < COLS - 1) linePts.push(origPos[i].clone(), origPos[i + 1].clone());
        if (r < ROWS - 1) linePts.push(origPos[i].clone(), origPos[i + COLS].clone());
        if (c < COLS - 1 && r < ROWS - 1) linePts.push(origPos[i].clone(), origPos[i + COLS + 1].clone());
      }
    }

    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.28 });
    const netLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(netLines);

    // Dots
    const dotGeo = new THREE.BufferGeometry();
    const dotArr = new Float32Array(origPos.length * 3);
    origPos.forEach((p, i) => { dotArr[i*3]=p.x; dotArr[i*3+1]=p.y; dotArr[i*3+2]=p.z; });
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotArr, 3));
    const dotMat = new THREE.PointsMaterial({ color: 0xf59e0b, size: 0.05, transparent: true, opacity: 0.7, sizeAttenuation: true });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    const lineOriginals = linePts.map(p => p.clone());

    // ── Pointer state ─────────────────────────────────────────────────────────
    // mx/my = smoothed normalised coords (-1..1), drag = pull strength
    const ptr = { tx: 0, ty: 0, x: 0, y: 0, drag: 0, tdrag: 0 };

    const toNDC = (clientX: number, clientY: number) => {
      const rect = mount.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * 2 - 1,
        y: -((clientY - rect.top) / rect.height) * 2 + 1,
      };
    };

    // Mouse — listen on window so content layer doesn't block events
    const onMouseMove = (e: MouseEvent) => {
      const n = toNDC(e.clientX, e.clientY);
      ptr.tx = n.x; ptr.ty = n.y;
      ptr.tdrag = (e.buttons === 1) ? 1 : 0;
    };
    const onMouseDown = () => { ptr.tdrag = 1; };
    const onMouseUp   = () => { ptr.tdrag = 0; };

    // Touch
    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const n = toNDC(touch.clientX, touch.clientY);
      ptr.tx = n.x; ptr.ty = n.y;
      ptr.tdrag = 1;
    };
    const onTouchEnd = () => { ptr.tdrag = 0; };

    window.addEventListener("mousemove",  onMouseMove);
    window.addEventListener("mousedown",  onMouseDown);
    window.addEventListener("mouseup",    onMouseUp);
    window.addEventListener("touchmove",  onTouchMove, { passive: true });
    window.addEventListener("touchend",   onTouchEnd);

    // ── Animation ─────────────────────────────────────────────────────────────
    let frameId: number, t = 0;

    const deform = (
      attr: THREE.BufferAttribute,
      originals: THREE.Vector3[],
    ) => {
      for (let i = 0; i < originals.length; i++) {
        const o = originals[i];
        const dx = o.x - ptr.x * 3.8;
        const dy = o.y - ptr.y * 2.8;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Ambient wave — always present
        const wave = Math.sin(dist * 1.6 - t * 2.0) * 0.08 * Math.exp(-dist * 0.25);

        // Mouse proximity ripple — strong, always active on hover
        const ripple = Math.exp(-dist * 0.9) * 0.35 * Math.sin(dist * 2.5 - t * 4.0);

        // Drag pull — mesh physically follows pointer
        const pull = ptr.drag * Math.exp(-dist * 1.2) * 0.7;

        attr.setXYZ(i, o.x, o.y, o.z + wave + ripple + pull);
      }
      attr.needsUpdate = true;
    };

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.008;

      // Smooth lerp
      ptr.x    += (ptr.tx   - ptr.x)    * 0.07;
      ptr.y    += (ptr.ty   - ptr.y)    * 0.07;
      ptr.drag += (ptr.tdrag - ptr.drag) * 0.12;

      deform(lineGeo.attributes.position as THREE.BufferAttribute, lineOriginals);
      deform(dotGeo.attributes.position  as THREE.BufferAttribute, origPos);

      // Slow ambient rotation
      netLines.rotation.z = Math.sin(t * 0.25) * 0.03;
      dots.rotation.z = netLines.rotation.z;

      renderer.render(scene, camera);
    };
    animate();

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove",  onMouseMove);
      window.removeEventListener("mousedown",  onMouseDown);
      window.removeEventListener("mouseup",    onMouseUp);
      window.removeEventListener("touchmove",  onTouchMove);
      window.removeEventListener("touchend",   onTouchEnd);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      lineGeo.dispose(); lineMat.dispose();
      dotGeo.dispose();  dotMat.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}
