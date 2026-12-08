import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { DEVELOPER_INFO, DOORS, DoorId } from '../data/portfolioData';
import {
  buildArchitecturalDoor,
  createMarbleFloorTexture,
  detectSoftwareWebGL,
  DoorMeshRig,
} from '../three/corridorBuilder';
import { soundEngine } from '../utils/soundEngine';

export type SceneMode = 'intro' | 'entering-hall' | 'hall' | 'entering-door' | 'room';

interface InfiniteScene3DProps {
  mode: SceneMode;
  activeDoorId: DoorId | null;
  hoveredDoorId: DoorId | null;
  onHoverDoor: (id: DoorId | null) => void;
  onSelectDoor: (id: DoorId) => void;
}

const _pointer = new THREE.Vector2();
const _raycaster = new THREE.Raycaster();
_raycaster.layers.set(1);
const _targetCamPos = new THREE.Vector3();
const _targetCamLook = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 2.2, 0);

export default function InfiniteScene3D({
  mode,
  activeDoorId,
  hoveredDoorId,
  onHoverDoor,
  onSelectDoor,
}: InfiniteScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const modeRef = useRef(mode);
  const activeDoorRef = useRef(activeDoorId);
  const hoveredDoorRef = useRef(hoveredDoorId);
  const onHoverDoorRef = useRef(onHoverDoor);
  const onSelectDoorRef = useRef(onSelectDoor);

  modeRef.current = mode;
  activeDoorRef.current = activeDoorId;
  hoveredDoorRef.current = hoveredDoorId;
  onHoverDoorRef.current = onHoverDoor;
  onSelectDoorRef.current = onSelectDoor;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setWebglFailed(true);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#08090D');
    scene.fog = new THREE.FogExp2('#08090D', 0.036);

    const camera = new THREE.PerspectiveCamera(
      48,
      (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
      0.1,
      90
    );
    camera.position.set(0, 2.25, 25.5);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point + architectural corridor lighting (max 1 shadow caster)
    const hemiLight = new THREE.HemisphereLight('#607DAB', '#0B0D14', 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFE7C2', 1.35);
    keyLight.position.set(4, 14, 14);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 45;
      keyLight.shadow.camera.left = -14;
      keyLight.shadow.camera.right = 14;
      keyLight.shadow.camera.top = 14;
      keyLight.shadow.camera.bottom = -14;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#607DAB', 0.75);
    rimLight.position.set(-6, 7, -18);
    scene.add(rimLight);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const floorTexture = createMarbleFloorTexture(maxAnisotropy);

    // Architectural Marble Floor
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTexture,
      roughness: 0.22,
      metalness: 0.35,
      color: new THREE.Color('#141722'),
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 64), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 5);
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle central golden runway inlay line
    const runwayMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#C9A76A'),
      transparent: true,
      opacity: 0.28,
    });
    const runwayLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 48), runwayMat);
    runwayLeft.rotation.x = -Math.PI / 2;
    runwayLeft.position.set(-1.35, 0.02, 5);
    scene.add(runwayLeft);

    const runwayRight = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 48), runwayMat);
    runwayRight.rotation.x = -Math.PI / 2;
    runwayRight.position.set(1.35, 0.02, 5);
    scene.add(runwayRight);

    // Architectural Corridor Columns & Ceiling Light Ribs
    const pillarGeo = new THREE.BoxGeometry(0.55, 7.2, 0.75);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0E1017'),
      roughness: 0.5,
      metalness: 0.3,
    });
    const beamMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#C9A76A'),
      transparent: true,
      opacity: 0.55,
    });

    const zRows = [9.5, 3.2, -3.1, -9.4, -15.7];
    zRows.forEach((zPos) => {
      const leftPillar = new THREE.Mesh(pillarGeo, pillarMat);
      leftPillar.position.set(-5.8, 3.6, zPos);
      scene.add(leftPillar);

      const rightPillar = new THREE.Mesh(pillarGeo, pillarMat);
      rightPillar.position.set(5.8, 3.6, zPos);
      scene.add(rightPillar);

      const ceilingRib = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.06, 0.08), beamMat);
      ceilingRib.position.set(0, 7.1, zPos);
      scene.add(ceilingRib);
    });

    // Distant infinite horizon portal silhouette at corridor end
    const horizonFrame = new THREE.Mesh(
      new THREE.RingGeometry(1.7, 1.82, 48),
      new THREE.MeshBasicMaterial({ color: '#C9A76A', transparent: true, opacity: 0.45 })
    );
    horizonFrame.position.set(0, 3.0, -18.5);
    scene.add(horizonFrame);

    // Build Hero Intro Door at z = 18.0
    const introDoorConfig = { ...DOORS[0], title: 'THE INFINITE DOOR', number: '00' };
    const introDoor = buildArchitecturalDoor(introDoorConfig, maxAnisotropy, true);
    introDoor.root.position.set(0, 0, 18.0);
    scene.add(introDoor.root);

    // Build the 6 Hall Doors in symmetrical perspective colonnade
    const hallDoors: DoorMeshRig[] = [];
    const doorPlacements = [
      { x: -3.9, z: 6.0, rotY: Math.PI * 0.25 }, // 01 Left Front
      { x: 3.9, z: 6.0, rotY: -Math.PI * 0.25 }, // 02 Right Front
      { x: -4.1, z: 0.2, rotY: Math.PI * 0.22 }, // 03 Left Mid
      { x: 4.1, z: 0.2, rotY: -Math.PI * 0.22 }, // 04 Right Mid
      { x: -4.2, z: -5.6, rotY: Math.PI * 0.19 }, // 05 Left Far
      { x: 4.2, z: -5.6, rotY: -Math.PI * 0.19 }, // 06 Right Far
    ];

    DOORS.forEach((doorCfg, idx) => {
      const rig = buildArchitecturalDoor(doorCfg, maxAnisotropy, false);
      const place = doorPlacements[idx];
      rig.root.position.set(place.x, 0, place.z);
      rig.root.rotation.y = place.rotY;
      rig.basePosition.copy(rig.root.position);
      rig.baseRotationY = place.rotY;

      // Calculate ideal camera focus position in front of this door
      const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        place.rotY
      );
      rig.focusPosition
        .copy(rig.root.position)
        .addScaledVector(forward, 3.3)
        .add(new THREE.Vector3(0, 2.2, 0));
      rig.focusLookAt.copy(rig.root.position).add(new THREE.Vector3(0, 2.15, 0));

      scene.add(rig.root);
      hallDoors.push(rig);
    });

    // Floating atmospheric dust particles (single Points draw call)
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 14;
      particlePositions[i * 3 + 1] = 0.4 + Math.random() * 6.2;
      particlePositions[i * 3 + 2] = -14 + Math.random() * 38;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#C9A76A',
      size: 0.055,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax & throttled raycasting
    let mouseNdcX = 0;
    let mouseNdcY = 0;
    let lastRaycastTime = 0;
    const hitBoxes = hallDoors.map((d) => d.hitBox);
    let currentRayHovered: DoorId | null = null;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseNdcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouseNdcY = -((clientY - rect.top) / rect.height) * 2 + 1;
      _pointer.set(mouseNdcX, mouseNdcY);
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (modeRef.current !== 'hall') return;

      const now = performance.now();
      if (now - lastRaycastTime < 48) return;
      lastRaycastTime = now;

      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(hitBoxes, false);
      const hitId = hits.length > 0 ? (hits[0].object.userData.doorId as DoorId) : null;

      if (hitId !== currentRayHovered) {
        currentRayHovered = hitId;
        if (hitId) {
          renderer.domElement.setAttribute('data-cursor-interactive', 'true');
        } else {
          renderer.domElement.removeAttribute('data-cursor-interactive');
        }
        onHoverDoorRef.current(hitId);
        if (hitId) {
          soundEngine.playHover();
        }
      }
    };

    const handleCanvasClick = (e: MouseEvent) => {
      if (modeRef.current !== 'hall') return;
      updatePointer(e.clientX, e.clientY);
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(hitBoxes, false);
      if (hits.length > 0) {
        const doorId = hits[0].object.userData.doorId as DoorId;
        onSelectDoorRef.current(doorId);
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handleCanvasClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const currentMode = modeRef.current;

      // Subtle atmospheric particle drift
      particles.position.y = Math.sin(elapsed * 0.35) * 0.18;
      horizonFrame.rotation.z = elapsed * 0.08;

      // Animate Intro Door
      const targetIntroOpen = currentMode === 'entering-hall' ? 1 : 0;
      introDoor.openAmount = THREE.MathUtils.damp(introDoor.openAmount, targetIntroOpen, 3.2, delta);
      introDoor.hingeGroup.rotation.y = -introDoor.openAmount * Math.PI * 0.62;
      introDoor.portalPointLight.intensity = 2.2 + introDoor.openAmount * 5.0;
      (introDoor.portalLightMesh.material as THREE.MeshBasicMaterial).opacity =
        0.35 + introDoor.openAmount * 0.55;
      introDoor.root.visible = currentMode === 'intro' || currentMode === 'entering-hall';

      // Animate Camera Targets per Mode
      if (currentMode === 'intro') {
        _targetCamPos.set(mouseNdcX * 0.38, 2.25 + mouseNdcY * 0.18, 25.3);
        _targetCamLook.set(0, 2.2, 18.0);
      } else if (currentMode === 'entering-hall') {
        _targetCamPos.set(0, 2.3, 12.2);
        _targetCamLook.set(0, 2.2, 0);
      } else if (currentMode === 'hall') {
        const hoveredRig = hallDoors.find((d) => d.id === hoveredDoorRef.current);
        if (hoveredRig) {
          _targetCamPos.set(
            hoveredRig.basePosition.x * 0.16 + mouseNdcX * 0.35,
            2.35 + mouseNdcY * 0.16,
            11.2
          );
          _targetCamLook.lerpVectors(
            new THREE.Vector3(0, 2.2, -1.5),
            hoveredRig.focusLookAt,
            0.22
          );
        } else {
          _targetCamPos.set(mouseNdcX * 0.5, 2.35 + mouseNdcY * 0.18, 12.0);
          _targetCamLook.set(mouseNdcX * 0.3, 2.2, -1.5);
        }
      } else if (currentMode === 'entering-door' || currentMode === 'room') {
        const targetRig = hallDoors.find((d) => d.id === activeDoorRef.current);
        if (targetRig) {
          _targetCamPos.copy(targetRig.focusPosition);
          _targetCamLook.copy(targetRig.focusLookAt);
        }
      }

      const camLambda = currentMode === 'entering-hall' ? 2.4 : currentMode === 'entering-door' ? 3.8 : 4.2;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, camLambda, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, camLambda, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, camLambda, delta);

      _currentLook.x = THREE.MathUtils.damp(_currentLook.x, _targetCamLook.x, camLambda, delta);
      _currentLook.y = THREE.MathUtils.damp(_currentLook.y, _targetCamLook.y, camLambda, delta);
      _currentLook.z = THREE.MathUtils.damp(_currentLook.z, _targetCamLook.z, camLambda, delta);
      camera.lookAt(_currentLook);

      // Animate Hall Doors (hover glow + opening swing)
      for (let i = 0; i < hallDoors.length; i++) {
        const rig = hallDoors[i];
        const isHovered = currentMode === 'hall' && rig.id === hoveredDoorRef.current;
        const isOpening =
          (currentMode === 'entering-door' || currentMode === 'room') &&
          rig.id === activeDoorRef.current;

        rig.hoverAmount = THREE.MathUtils.damp(rig.hoverAmount, isHovered ? 1 : 0, 6, delta);
        rig.openAmount = THREE.MathUtils.damp(rig.openAmount, isOpening ? 1 : 0, 4.2, delta);

        rig.hingeGroup.rotation.y =
          -rig.openAmount * Math.PI * 0.58 - rig.hoverAmount * 0.08;
        rig.trimMaterial.emissiveIntensity = 0.14 + rig.hoverAmount * 0.55 + rig.openAmount * 0.9;
        rig.portalPointLight.intensity = 0.65 + rig.hoverAmount * 1.4 + rig.openAmount * 4.2;
        (rig.portalLightMesh.material as THREE.MeshBasicMaterial).opacity =
          0.18 + rig.hoverAmount * 0.25 + rig.openAmount * 0.65;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleCanvasClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });

      floorTexture.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#08090D]" aria-hidden="true">
      {webglFailed ? (
        <div className="relative h-full w-full">
          <img
            src={DEVELOPER_INFO.corridorBackdropUrl}
            alt="The Infinite Door arxitektura zali"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/55 to-[#08090D]/80" />
        </div>
      ) : (
        <div ref={mountRef} className="h-full w-full" />
      )}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_42%,rgba(8,9,13,0.72)_100%)]" />
    </div>
  );
}
