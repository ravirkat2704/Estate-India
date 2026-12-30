import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroSkyline3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let frameId;
    let resizeObserver;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    try {
      const scene = new THREE.Scene();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || 600;

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 2.2, 11.5);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Ambient & warm golden directional light
      const ambient = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambient);

      const goldLight = new THREE.DirectionalLight(0xe5cfa3, 1.4);
      goldLight.position.set(5, 8, 6);
      scene.add(goldLight);

      // Architectural 3D Skyline Group (positioned right-of-center so hero text on left stays super legible)
      const skylineGroup = new THREE.Group();
      skylineGroup.position.set(width < 768 ? 0.6 : 3.2, -2.3, -1);
      scene.add(skylineGroup);

      const buildingConfigs = [
        { x: -2.2, z: -1.4, w: 0.9, h: 3.4, d: 0.9 },
        { x: -1.1, z: -0.4, w: 1.05, h: 4.8, d: 1.05 },
        { x: 0.15, z: 0.2, w: 1.2, h: 6.1, d: 1.2 },
        { x: 1.45, z: -0.3, w: 1.0, h: 4.3, d: 1.0 },
        { x: 2.55, z: -1.1, w: 0.85, h: 3.1, d: 0.85 },
        { x: -0.4, z: -1.8, w: 0.95, h: 5.2, d: 0.95 },
        { x: 1.0, z: -1.6, w: 1.1, h: 3.9, d: 1.1 },
      ];

      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x101b2a,
        metalness: 0.75,
        roughness: 0.25,
        transparent: true,
        opacity: 0.42,
      });

      const edgeMat = new THREE.LineBasicMaterial({
        color: 0xc4a46b,
        transparent: true,
        opacity: 0.55,
      });

      const towers = buildingConfigs.map((cfg, idx) => {
        const geo = new THREE.BoxGeometry(cfg.w, cfg.h, cfg.d);
        const mesh = new THREE.Mesh(geo, glassMat);
        mesh.position.set(cfg.x, cfg.h / 2, cfg.z);

        const edges = new THREE.EdgesGeometry(geo);
        const line = new THREE.LineSegments(edges, edgeMat);
        mesh.add(line);

        skylineGroup.add(mesh);
        return { mesh, baseY: cfg.h / 2, phase: idx * 0.7 };
      });

      // Subtle architectural ground grid
      const grid = new THREE.GridHelper(14, 18, 0xc4a46b, 0x26384d);
      grid.position.y = 0;
      grid.material.opacity = 0.22;
      grid.material.transparent = true;
      skylineGroup.add(grid);

      // Floating golden dust / bokeh particles
      const isMobile = width < 640;
      const particleCount = isMobile ? 65 : 130;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.2) * 9;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xe5cfa3,
        size: isMobile ? 0.05 : 0.065,
        transparent: true,
        opacity: 0.65,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      const onPointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = entry.contentRect.width;
          const h = entry.contentRect.height;
          if (!w || !h) continue;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          skylineGroup.position.x = w < 768 ? 0.6 : 3.2;
        }
      });
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        pointer.x += (pointer.targetX - pointer.x) * 0.04;
        pointer.y += (pointer.targetY - pointer.y) * 0.04;

        skylineGroup.rotation.y = -0.35 + pointer.x * 0.14 + Math.sin(t * 0.25) * 0.05;
        skylineGroup.rotation.x = pointer.y * 0.05;

        towers.forEach((item) => {
          item.mesh.position.y = item.baseY + Math.sin(t * 0.9 + item.phase) * 0.06;
        });

        particles.rotation.y = t * 0.03;
        particles.position.y = Math.sin(t * 0.4) * 0.12;

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('pointermove', onPointerMove);
        resizeObserver?.disconnect();
        if (renderer?.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  return <div ref={containerRef} className="hero3dCanvas" aria-hidden="true" />;
}
