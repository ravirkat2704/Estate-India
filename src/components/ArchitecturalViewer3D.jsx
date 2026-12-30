import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Compass, Sun, Moon, Rotate3d, Building2 } from 'lucide-react';

const MODELS = [
  { id: 'ahmedabad', label: 'Aurelia Skydeck', city: 'Ahmedabad' },
  { id: 'anand', label: 'Courtyard Villa', city: 'Anand' },
  { id: 'vadodara', label: 'Emerald Tower', city: 'Vadodara' },
];

export function ArchitecturalViewer3D() {
  const mountRef = useRef(null);
  const [activeModel, setActiveModel] = useState('ahmedabad');
  const [lighting, setLighting] = useState('night'); // 'night' | 'golden'
  const [showVastu, setShowVastu] = useState(true);

  const stateRef = useRef({ activeModel, lighting, showVastu });
  stateRef.current = { activeModel, lighting, showVastu };

  const rebuildRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    let frameId;
    let controls;
    let resizeObserver;

    try {
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 440;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(8.5, 6.2, 9.5);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enableZoom = false; // keep page scroll smooth on mobile & desktop
      controls.enablePan = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.75;
      controls.maxPolarAngle = Math.PI / 2.15;
      controls.minPolarAngle = Math.PI / 6;

      // Lights
      const hemiLight = new THREE.HemisphereLight(0xf6eedf, 0x101b2a, 0.85);
      scene.add(hemiLight);

      const dirLight = new THREE.DirectionalLight(0xffe1b0, 1.8);
      dirLight.position.set(8, 12, 7);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      scene.add(dirLight);

      const fillLight = new THREE.DirectionalLight(0x7fa2c9, 0.55);
      fillLight.position.set(-7, 5, -6);
      scene.add(fillLight);

      // Root architectural group
      const archGroup = new THREE.Group();
      scene.add(archGroup);

      // Shared materials
      const plinthMat = new THREE.MeshStandardMaterial({ color: 0x222c38, roughness: 0.75, metalness: 0.15 });
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.55, metalness: 0.08 });
      const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x141d29, roughness: 0.4, metalness: 0.6 });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xc4a46b,
        roughness: 0.3,
        metalness: 0.8,
      });
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x1c2f45,
        roughness: 0.15,
        metalness: 0.85,
        emissive: 0xffc978,
        emissiveIntensity: 0.38,
      });
      const waterMat = new THREE.MeshStandardMaterial({
        color: 0x1c6b78,
        roughness: 0.1,
        metalness: 0.75,
        emissive: 0x0f3b44,
        emissiveIntensity: 0.4,
      });
      const lawnMat = new THREE.MeshStandardMaterial({ color: 0x274736, roughness: 0.85 });

      const compassGroup = new THREE.Group();
      scene.add(compassGroup);

      // Build subtle Vastu ring around podium
      const ringGeo = new THREE.RingGeometry(4.45, 4.55, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc4a46b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.5,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.02;
      compassGroup.add(ringMesh);

      // Cardinal ticks (N, E, S, W) — North-East tick highlighted in gold
      [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang, i) => {
        const tick = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.04, 0.42),
          i === 0 ? goldMat : darkTrimMat
        );
        tick.position.set(Math.sin(ang) * 4.7, 0.03, Math.cos(ang) * 4.7);
        tick.rotation.y = ang;
        compassGroup.add(tick);
      });

      const addBox = (parent, w, h, d, x, y, z, mat, cast = true) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        mesh.position.set(x, y, z);
        mesh.castShadow = cast;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
      };

      const buildSceneModel = (modelId, lightMode, vastuVisible) => {
        while (archGroup.children.length > 0) {
          const child = archGroup.children[0];
          archGroup.remove(child);
        }

        // Lighting mood
        if (lightMode === 'night') {
          hemiLight.intensity = 0.55;
          dirLight.color.setHex(0xffd79e);
          dirLight.intensity = 1.2;
          dirLight.position.set(6, 10, 7);
          glassMat.emissiveIntensity = 0.58;
          waterMat.emissiveIntensity = 0.55;
        } else {
          hemiLight.intensity = 1.05;
          dirLight.color.setHex(0xfff1d6);
          dirLight.intensity = 2.1;
          dirLight.position.set(10, 14, 5);
          glassMat.emissiveIntensity = 0.12;
          waterMat.emissiveIntensity = 0.18;
        }

        compassGroup.visible = vastuVisible;

        // Ground podium base
        addBox(archGroup, 7.2, 0.28, 7.2, 0, 0.14, 0, plinthMat, false);
        addBox(archGroup, 6.8, 0.06, 6.8, 0, 0.31, 0, stoneMat, false);

        if (modelId === 'ahmedabad') {
          // Twin high-rise Skydeck towers + landscaped podium + pool
          addBox(archGroup, 2.5, 0.05, 5.8, -1.9, 0.35, 0, lawnMat, false);
          addBox(archGroup, 1.5, 0.06, 2.6, -1.9, 0.36, 1.1, waterMat, false);

          // Main Tower A (11 stepped floor slabs + glowing core)
          addBox(archGroup, 2.0, 4.9, 2.0, 1.1, 2.8, -0.7, glassMat);
          for (let f = 0; f < 10; f++) {
            const y = 0.55 + f * 0.48;
            addBox(archGroup, 2.35, 0.09, 2.35, 1.1, y, -0.7, f === 9 ? goldMat : stoneMat);
          }
          // Skydeck pergola crown
          addBox(archGroup, 2.45, 0.12, 2.45, 1.1, 5.45, -0.7, darkTrimMat);

          // Tower B (slender secondary wing)
          addBox(archGroup, 1.6, 3.6, 1.6, -0.35, 2.15, 1.35, glassMat);
          for (let f = 0; f < 7; f++) {
            const y = 0.55 + f * 0.48;
            addBox(archGroup, 1.9, 0.08, 1.9, -0.35, y, 1.35, f === 6 ? goldMat : stoneMat);
          }
          // Skybridge linking both towers
          addBox(archGroup, 1.8, 0.35, 0.9, 0.4, 3.3, 0.3, goldMat);
        } else if (modelId === 'anand') {
          // Amaltas Courtyard Villa (horizontal cantilevered luxury residence)
          addBox(archGroup, 6.4, 0.05, 6.4, 0, 0.35, 0, lawnMat, false);
          // Plunge pool
          addBox(archGroup, 2.3, 0.07, 3.2, -1.55, 0.36, 1.0, waterMat, false);
          // Ground floor L-shaped pavilion
          addBox(archGroup, 3.4, 1.25, 2.0, 0.9, 0.95, -1.3, glassMat);
          addBox(archGroup, 1.9, 1.25, 3.0, 1.65, 0.95, 0.8, stoneMat);
          // Cantilevered mid slab
          addBox(archGroup, 4.6, 0.16, 4.8, 0.7, 1.65, -0.1, stoneMat);
          // Upper master suite
          addBox(archGroup, 2.8, 1.2, 2.4, 0.4, 2.32, -0.8, glassMat);
          addBox(archGroup, 3.6, 0.14, 3.2, 0.3, 2.98, -0.7, darkTrimMat);
          // Teak/gold vertical louvers
          for (let i = -3; i <= 3; i++) {
            addBox(archGroup, 0.07, 1.15, 0.16, 0.4 + i * 0.36, 2.32, 0.45, goldMat);
          }
        } else {
          // Gotri Emerald Hub (Vadodara sculptural stepped tower)
          addBox(archGroup, 5.4, 0.9, 4.6, 0, 0.78, 0, glassMat);
          addBox(archGroup, 5.8, 0.14, 5.0, 0, 1.28, 0, stoneMat);
          // Terraced green podium
          addBox(archGroup, 5.2, 0.06, 4.4, 0, 1.37, 0, lawnMat, false);
          // Stepped mid-rise wings
          addBox(archGroup, 3.6, 2.2, 2.6, -0.4, 2.48, -0.3, glassMat);
          addBox(archGroup, 2.2, 3.4, 2.2, 0.9, 3.08, 0.4, glassMat);
          for (let f = 0; f < 6; f++) {
            addBox(archGroup, 3.85, 0.08, 2.85, -0.4, 1.65 + f * 0.42, -0.3, stoneMat);
          }
          addBox(archGroup, 2.5, 0.14, 2.5, 0.9, 4.82, 0.4, goldMat);
        }
      };

      rebuildRef.current = buildSceneModel;
      buildSceneModel(stateRef.current.activeModel, stateRef.current.lighting, stateRef.current.showVastu);

      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = entry.contentRect.width;
          const h = entry.contentRect.height;
          if (!w || !h) continue;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      });
      resizeObserver.observe(container);

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        resizeObserver?.disconnect();
        controls?.dispose();
        if (renderer?.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  useEffect(() => {
    if (rebuildRef.current) {
      rebuildRef.current(activeModel, lighting, showVastu);
    }
  }, [activeModel, lighting, showVastu]);

  return (
    <section className="arch3dSection">
      <div className="arch3dInner">
        <div className="arch3dCopy">
          <div className="eyebrow gold">INTERACTIVE 3D ARCHITECTURAL VIEW</div>
          <h2>
            Inspect massing, light
            <br />
            <i>&amp; Vastu orientation.</i>
          </h2>
          <p>
            Drag to orbit our interactive 3D architectural models across Ahmedabad, Anand, and Vadodara. Switch between
            Golden Hour daylight and Evening illumination, or toggle the Vastu North-East compass ring.
          </p>

          <div className="arch3dTabs">
            {MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={activeModel === m.id ? 'active' : ''}
                onClick={() => setActiveModel(m.id)}
              >
                <Building2 size={14} />
                <span>
                  <b>{m.label}</b>
                  <small>{m.city}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="arch3dToggles">
            <button
              type="button"
              className={lighting === 'golden' ? 'active' : ''}
              onClick={() => setLighting(lighting === 'night' ? 'golden' : 'night')}
            >
              {lighting === 'night' ? <Moon size={14} /> : <Sun size={14} />}
              {lighting === 'night' ? 'Night Illumination' : 'Golden Hour Light'}
            </button>

            <button
              type="button"
              className={showVastu ? 'active' : ''}
              onClick={() => setShowVastu(!showVastu)}
            >
              <Compass size={14} /> Vastu Ring: {showVastu ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div className="arch3dViewportWrap">
          <div ref={mountRef} className="arch3dViewport" />
          <div className="arch3dHint">
            <Rotate3d size={14} /> Drag to rotate 360° · {MODELS.find((m) => m.id === activeModel)?.city}
          </div>
        </div>
      </div>
    </section>
  );
}
