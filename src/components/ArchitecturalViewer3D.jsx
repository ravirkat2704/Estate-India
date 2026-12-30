import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Compass, Sun, Moon, Rotate3d, Building2, Camera, ArrowUpRight } from 'lucide-react';

const MODELS = [
  {
    id: 'ahmedabad',
    label: 'Aurelia Skydeck',
    city: 'Ahmedabad',
    photo: '/images/real/skyline-1.jpg',
    propertyId: 'ES-121',
  },
  {
    id: 'anand',
    label: 'Courtyard Villa',
    city: 'Anand',
    photo: '/images/real/villa-1.jpg',
    propertyId: 'ES-123',
  },
  {
    id: 'vadodara',
    label: 'Emerald Tower',
    city: 'Vadodara',
    photo: '/images/real/apt-1.jpg',
    propertyId: 'ES-122',
  },
];

function createWindowFacadeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#142233';
  ctx.fillRect(0, 0, 256, 512);

  const cols = 6;
  const rows = 16;
  const padX = 8;
  const padY = 6;
  const cellW = (256 - padX * (cols + 1)) / cols;
  const cellH = (512 - padY * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = (r * 7 + c * 13) % 5 !== 0;
      const warm = (r + c) % 3 === 0;
      ctx.fillStyle = lit
        ? warm
          ? 'rgba(255, 214, 146, 0.88)'
          : 'rgba(218, 232, 248, 0.52)'
        : 'rgba(22, 38, 58, 0.9)';
      ctx.fillRect(padX + c * (cellW + padX), padY + r * (cellH + padY), cellW, cellH);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function ArchitecturalViewer3D() {
  const mountRef = useRef(null);
  const [activeModel, setActiveModel] = useState('ahmedabad');
  const [lighting, setLighting] = useState('night');
  const [showVastu, setShowVastu] = useState(true);
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'photo'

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
    let facadeTex;

    try {
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 440;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(8.5, 6.0, 9.5);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.65;
      controls.maxPolarAngle = Math.PI / 2.15;
      controls.minPolarAngle = Math.PI / 6;

      const hemiLight = new THREE.HemisphereLight(0xf6eedf, 0x101b2a, 0.9);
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

      facadeTex = createWindowFacadeTexture();

      const archGroup = new THREE.Group();
      scene.add(archGroup);

      const plinthMat = new THREE.MeshStandardMaterial({ color: 0x222c38, roughness: 0.75, metalness: 0.15 });
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.55, metalness: 0.08 });
      const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x141d29, roughness: 0.4, metalness: 0.6 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xc4a46b, roughness: 0.28, metalness: 0.85 });
      const glassMat = new THREE.MeshStandardMaterial({
        map: facadeTex,
        emissiveMap: facadeTex,
        emissive: new THREE.Color(0xffcf87),
        emissiveIntensity: 0.85,
        roughness: 0.18,
        metalness: 0.7,
      });
      const waterMat = new THREE.MeshStandardMaterial({
        color: 0x1d7a8a,
        roughness: 0.08,
        metalness: 0.8,
        emissive: 0x104752,
        emissiveIntensity: 0.45,
      });
      const lawnMat = new THREE.MeshStandardMaterial({ color: 0x2c563f, roughness: 0.85 });
      const treeMat = new THREE.MeshStandardMaterial({ color: 0x3b6e4c, roughness: 0.8 });
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c422f, roughness: 0.9 });

      const compassGroup = new THREE.Group();
      scene.add(compassGroup);

      const ringGeo = new THREE.RingGeometry(4.5, 4.6, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc4a46b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.02;
      compassGroup.add(ringMesh);

      [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang, i) => {
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.44), i === 0 ? goldMat : darkTrimMat);
        tick.position.set(Math.sin(ang) * 4.75, 0.03, Math.cos(ang) * 4.75);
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

      const addTree = (parent, x, z, scale = 1) => {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * scale, 0.08 * scale, 0.35 * scale, 8), trunkMat);
        trunk.position.set(x, 0.52, z);
        const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.28 * scale, 12, 10), treeMat);
        canopy.position.set(x, 0.78 + 0.1 * scale, z);
        canopy.castShadow = true;
        parent.add(trunk, canopy);
      };

      let waterMesh = null;

      const buildSceneModel = (modelId, lightMode, vastuVisible) => {
        while (archGroup.children.length > 0) {
          archGroup.remove(archGroup.children[0]);
        }

        if (lightMode === 'night') {
          hemiLight.intensity = 0.6;
          dirLight.color.setHex(0xffd79e);
          dirLight.intensity = 1.2;
          dirLight.position.set(6, 10, 7);
          glassMat.emissiveIntensity = 0.9;
          waterMat.emissiveIntensity = 0.5;
        } else {
          hemiLight.intensity = 1.1;
          dirLight.color.setHex(0xfff1d6);
          dirLight.intensity = 2.1;
          dirLight.position.set(10, 14, 5);
          glassMat.emissiveIntensity = 0.25;
          waterMat.emissiveIntensity = 0.2;
        }

        compassGroup.visible = vastuVisible;

        addBox(archGroup, 7.2, 0.28, 7.2, 0, 0.14, 0, plinthMat, false);
        addBox(archGroup, 6.8, 0.06, 6.8, 0, 0.31, 0, stoneMat, false);

        if (modelId === 'ahmedabad') {
          addBox(archGroup, 2.5, 0.05, 5.8, -1.9, 0.35, 0, lawnMat, false);
          waterMesh = addBox(archGroup, 1.5, 0.06, 2.6, -1.9, 0.36, 1.1, waterMat, false);

          addBox(archGroup, 2.0, 4.9, 2.0, 1.1, 2.8, -0.7, glassMat);
          for (let f = 0; f < 10; f++) {
            const y = 0.55 + f * 0.48;
            addBox(archGroup, 2.35, 0.08, 2.35, 1.1, y, -0.7, f === 9 ? goldMat : stoneMat);
          }
          addBox(archGroup, 2.45, 0.12, 2.45, 1.1, 5.45, -0.7, darkTrimMat);

          addBox(archGroup, 1.6, 3.6, 1.6, -0.35, 2.15, 1.35, glassMat);
          for (let f = 0; f < 7; f++) {
            const y = 0.55 + f * 0.48;
            addBox(archGroup, 1.9, 0.08, 1.9, -0.35, y, 1.35, f === 6 ? goldMat : stoneMat);
          }
          addBox(archGroup, 1.8, 0.35, 0.9, 0.4, 3.3, 0.3, goldMat);

          addTree(archGroup, -2.5, -2.1, 1.1);
          addTree(archGroup, -1.5, -2.3, 0.9);
          addTree(archGroup, -2.6, -0.8, 1.0);
        } else if (modelId === 'anand') {
          addBox(archGroup, 6.4, 0.05, 6.4, 0, 0.35, 0, lawnMat, false);
          waterMesh = addBox(archGroup, 2.3, 0.07, 3.2, -1.55, 0.36, 1.0, waterMat, false);

          addBox(archGroup, 3.4, 1.25, 2.0, 0.9, 0.95, -1.3, glassMat);
          addBox(archGroup, 1.9, 1.25, 3.0, 1.65, 0.95, 0.8, stoneMat);
          addBox(archGroup, 4.6, 0.16, 4.8, 0.7, 1.65, -0.1, stoneMat);
          addBox(archGroup, 2.8, 1.2, 2.4, 0.4, 2.32, -0.8, glassMat);
          addBox(archGroup, 3.6, 0.14, 3.2, 0.3, 2.98, -0.7, darkTrimMat);
          for (let i = -3; i <= 3; i++) {
            addBox(archGroup, 0.07, 1.15, 0.16, 0.4 + i * 0.36, 2.32, 0.45, goldMat);
          }
          addTree(archGroup, -2.4, -2.2, 1.2);
          addTree(archGroup, -1.4, -2.4, 0.95);
          addTree(archGroup, 2.5, 2.5, 1.05);
        } else {
          addBox(archGroup, 5.4, 0.9, 4.6, 0, 0.78, 0, glassMat);
          addBox(archGroup, 5.8, 0.14, 5.0, 0, 1.28, 0, stoneMat);
          addBox(archGroup, 5.2, 0.06, 4.4, 0, 1.37, 0, lawnMat, false);
          waterMesh = addBox(archGroup, 1.4, 0.06, 2.0, -2.1, 0.36, 1.9, waterMat, false);

          addBox(archGroup, 3.6, 2.2, 2.6, -0.4, 2.48, -0.3, glassMat);
          addBox(archGroup, 2.2, 3.4, 2.2, 0.9, 3.08, 0.4, glassMat);
          for (let f = 0; f < 6; f++) {
            addBox(archGroup, 3.85, 0.08, 2.85, -0.4, 1.65 + f * 0.42, -0.3, stoneMat);
          }
          addBox(archGroup, 2.5, 0.14, 2.5, 0.9, 4.82, 0.4, goldMat);
          addTree(archGroup, 2.6, -2.4, 1.1);
          addTree(archGroup, -2.6, -2.4, 1.0);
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

      const clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        if (waterMesh) {
          waterMesh.material.emissiveIntensity = 0.35 + Math.sin(t * 2.1) * 0.12;
        }
        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        resizeObserver?.disconnect();
        controls?.dispose();
        facadeTex?.dispose();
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

  const current = MODELS.find((m) => m.id === activeModel) || MODELS[0];

  return (
    <section className="arch3dSection">
      <div className="arch3dInner">
        <div className="arch3dCopy">
          <div className="eyebrow gold">INTERACTIVE 3D &amp; LIVE PHOTO PREVIEW</div>
          <h2>
            Inspect massing, light
            <br />
            <i>&amp; Vastu orientation.</i>
          </h2>
          <p>
            Orbit our illuminated 3D architectural models across Ahmedabad, Anand, and Vadodara—or switch straight to
            real photography to preview the finished lifestyle experience.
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
              className={viewMode === 'photo' ? 'active' : ''}
              onClick={() => setViewMode(viewMode === '3d' ? 'photo' : '3d')}
            >
              <Camera size={14} /> {viewMode === '3d' ? 'View Real Photo' : 'Back to 3D Model'}
            </button>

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

          <Link to={`/property/${current.propertyId}`} className="arch3dLink">
            Open {current.label} listing <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="arch3dViewportWrap">
          <div
            ref={mountRef}
            className="arch3dViewport"
            style={{ opacity: viewMode === '3d' ? 1 : 0, pointerEvents: viewMode === '3d' ? 'auto' : 'none' }}
          />
          {viewMode === 'photo' && (
            <img
              src={current.photo}
              alt={`${current.label} in ${current.city}`}
              className="arch3dRealPhoto"
            />
          )}
          <div className="arch3dHint">
            {viewMode === '3d' ? (
              <>
                <Rotate3d size={14} /> Drag to rotate 360° · {current.city}
              </>
            ) : (
              <>
                <Camera size={14} /> Real Property View · {current.label}, {current.city}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
