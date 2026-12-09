"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

export function SafetyNetCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Scene setup ──────────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Net geometry ─────────────────────────────────────────────────────────
    const COLS = 28;
    const ROWS = 18;
    const SPACING = 0.28;
    const positions: THREE.Vector3[] = [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        positions.push(
          new THREE.Vector3(
            (c - COLS / 2) * SPACING,
            (r - ROWS / 2) * SPACING,
            0
          )
        );
      }
    }

    // Build line segments for the net grid
    const linePoints: THREE.Vector3[] = [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        // horizontal
        if (c < COLS - 1) {
          linePoints.push(positions[idx].clone(), positions[idx + 1].clone());
        }
        // vertical
        if (r < ROWS - 1) {
          linePoints.push(positions[idx].clone(), positions[idx + COLS].clone());
        }
        // diagonal (gives net feel)
        if (c < COLS - 1 && r < ROWS - 1) {
          linePoints.push(positions[idx].clone(), positions[idx + COLS + 1].clone());
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.18,
    });
    const netLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(netLines);

    // Node dots at intersections
    const dotGeo = new THREE.BufferGeometry();
    const dotPositions = new Float32Array(positions.length * 3);
    positions.forEach((p, i) => {
      dotPositions[i * 3] = p.x;
      dotPositions[i * 3 + 1] = p.y;
      dotPositions[i * 3 + 2] = p.z;
    });
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: 0xf59e0b,
      size: 0.04,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    // ── Wave deformation ─────────────────────────────────────────────────────
    const originalPositions = positions.map((p) => p.clone());
    const lineOriginals = linePoints.map((p) => p.clone());

    // ── Mouse tracking ───────────────────────────────────────────────────────
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.ty = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    mount.addEventListener("mousemove", onMouseMove);

    // ── Animation loop ───────────────────────────────────────────────────────
    let frameId: number;
    let t = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.008;

      // Smooth mouse follow
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      // Deform dot positions
      const posAttr = dotGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < positions.length; i++) {
        const orig = originalPositions[i];
        const dx = orig.x - mouse.x * 3.5;
        const dy = orig.y - mouse.y * 2.5;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const wave = Math.sin(dist * 1.8 - t * 2.2) * 0.12 * Math.exp(-dist * 0.35);
        const mouseRipple = Math.exp(-dist * 1.2) * 0.18;

        posAttr.setXYZ(
          i,
          orig.x,
          orig.y,
          orig.z + wave + mouseRipple * Math.sin(t * 3)
        );
      }
      posAttr.needsUpdate = true;

      // Deform line positions
      const linePosAttr = lineGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < linePoints.length; i++) {
        const orig = lineOriginals[i];
        const dx = orig.x - mouse.x * 3.5;
        const dy = orig.y - mouse.y * 2.5;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const wave = Math.sin(dist * 1.8 - t * 2.2) * 0.12 * Math.exp(-dist * 0.35);
        const mouseRipple = Math.exp(-dist * 1.2) * 0.18;

        linePosAttr.setXYZ(
          i,
          orig.x,
          orig.y,
          orig.z + wave + mouseRipple * Math.sin(t * 3)
        );
      }
      linePosAttr.needsUpdate = true;

      // Gentle rotation
      netLines.rotation.z = Math.sin(t * 0.3) * 0.04;
      dots.rotation.z = netLines.rotation.z;

      renderer.render(scene, camera);
    };

    animate();

    // ── Resize ───────────────────────────────────────────────────────────────
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      mount.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
