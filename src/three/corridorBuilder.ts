import * as THREE from 'three';
import { DoorConfig, DoorId } from '../data/portfolioData';

export interface DoorMeshRig {
  id: DoorId;
  root: THREE.Group;
  hingeGroup: THREE.Group;
  portalLightMesh: THREE.Mesh;
  portalPointLight: THREE.PointLight;
  hitBox: THREE.Mesh;
  trimMaterial: THREE.MeshStandardMaterial;
  basePosition: THREE.Vector3;
  baseRotationY: number;
  hoverAmount: number;
  openAmount: number;
  focusPosition: THREE.Vector3;
  focusLookAt: THREE.Vector3;
}

export function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createMarbleFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090b10';
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural stone tiles
  ctx.strokeStyle = 'rgba(201, 167, 106, 0.08)';
  ctx.lineWidth = 1.5;
  const step = 128;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Subtle diagonal marble veining
  ctx.strokeStyle = 'rgba(245, 245, 245, 0.03)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    const startX = (i * 73) % size;
    ctx.moveTo(startX, 0);
    ctx.bezierCurveTo(
      (startX + 90) % size,
      size * 0.33,
      (startX + 40) % size,
      size * 0.66,
      (startX + 120) % size,
      size
    );
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 20);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createPlaqueTexture(
  number: string,
  title: string,
  accentHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0c0e14';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  ctx.fillStyle = accentHex;
  ctx.font = '600 44px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(number, canvas.width / 2, 64);

  ctx.fillStyle = '#F5F5F5';
  ctx.font = '500 28px Outfit, sans-serif';
  ctx.fillText(title, canvas.width / 2, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function buildArchitecturalDoor(
  config: DoorConfig,
  maxAnisotropy: number,
  isIntroHero = false
): DoorMeshRig {
  const root = new THREE.Group();
  const doorWidth = isIntroHero ? 2.4 : 2.1;
  const doorHeight = isIntroHero ? 4.3 : 3.9;
  const frameDepth = 0.38;

  const accentColor = new THREE.Color(config.accentColor);

  // 1. Stone / obsidian architectural outer frame material
  const frameMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#131620'),
    roughness: 0.45,
    metalness: 0.35,
  });

  // 2. Brushed gold / steel trim material
  const trimMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(config.trimColor),
    roughness: 0.24,
    metalness: 0.9,
    emissive: accentColor,
    emissiveIntensity: 0.14,
  });

  // 3. Door leaf material (distinct per door)
  const leafMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(config.doorColor),
    roughness: config.roughness,
    metalness: config.metalness,
    clearcoat: 0.55,
    clearcoatRoughness: 0.28,
  });

  // Bottom plinth / threshold (grounded at y = 0)
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth + 0.72, 0.14, frameDepth + 0.32),
    frameMat
  );
  plinth.position.set(0, 0.07, 0);
  plinth.receiveShadow = true;
  root.add(plinth);

  // Threshold glowing inlay strip
  const thresholdGlow = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth + 0.06, 0.02, 0.05),
    new THREE.MeshBasicMaterial({ color: accentColor })
  );
  thresholdGlow.position.set(0, 0.145, frameDepth * 0.42);
  root.add(thresholdGlow);

  // Left and Right architectural jambs
  const jambGeo = new THREE.BoxGeometry(0.24, doorHeight + 0.26, frameDepth);
  const leftJamb = new THREE.Mesh(jambGeo, frameMat);
  leftJamb.position.set(-doorWidth / 2 - 0.12, doorHeight / 2 + 0.14, 0);
  leftJamb.castShadow = true;
  leftJamb.receiveShadow = true;
  root.add(leftJamb);

  const rightJamb = new THREE.Mesh(jambGeo, frameMat);
  rightJamb.position.set(doorWidth / 2 + 0.12, doorHeight / 2 + 0.14, 0);
  rightJamb.castShadow = true;
  rightJamb.receiveShadow = true;
  root.add(rightJamb);

  // Top lintel header
  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth + 0.64, 0.34, frameDepth + 0.08),
    frameMat
  );
  lintel.position.set(0, doorHeight + 0.31, 0);
  lintel.castShadow = true;
  root.add(lintel);

  // Metallic inner portal trim strips
  const sideTrimGeo = new THREE.BoxGeometry(0.04, doorHeight + 0.04, frameDepth + 0.04);
  const leftTrim = new THREE.Mesh(sideTrimGeo, trimMaterial);
  leftTrim.position.set(-doorWidth / 2 - 0.01, doorHeight / 2 + 0.14, 0.01);
  root.add(leftTrim);

  const rightTrim = new THREE.Mesh(sideTrimGeo, trimMaterial);
  rightTrim.position.set(doorWidth / 2 + 0.01, doorHeight / 2 + 0.14, 0.01);
  root.add(rightTrim);

  const topTrim = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth + 0.06, 0.05, frameDepth + 0.04),
    trimMaterial
  );
  topTrim.position.set(0, doorHeight + 0.15, 0.01);
  root.add(topTrim);

  // Interior luminous portal plane revealed when the door opens
  const portalMat = new THREE.MeshBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: isIntroHero ? 0.35 : 0.2,
    side: THREE.DoubleSide,
  });
  const portalLightMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(doorWidth - 0.04, doorHeight - 0.02),
    portalMat
  );
  portalLightMesh.position.set(0, doorHeight / 2 + 0.14, -0.14);
  root.add(portalLightMesh);

  // Hinge group pivoted at left inner jamb edge so door swings inward cleanly
  const hingeGroup = new THREE.Group();
  hingeGroup.position.set(-doorWidth / 2, 0.14, 0);
  root.add(hingeGroup);

  // Main door leaf
  const leaf = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth - 0.04, doorHeight - 0.04, 0.12),
    leafMaterial
  );
  leaf.position.set(doorWidth / 2, doorHeight / 2, 0);
  leaf.castShadow = true;
  leaf.receiveShadow = true;
  hingeGroup.add(leaf);

  // Architectural recessed coffer inlays on door face
  const panelFrameGeo = new THREE.BoxGeometry(doorWidth * 0.72, doorHeight * 0.36, 0.03);
  const upperPanel = new THREE.Mesh(panelFrameGeo, trimMaterial);
  upperPanel.position.set(doorWidth / 2, doorHeight * 0.68, 0.065);
  hingeGroup.add(upperPanel);

  const upperInset = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth * 0.66, doorHeight * 0.33, 0.036),
    leafMaterial
  );
  upperInset.position.set(doorWidth / 2, doorHeight * 0.68, 0.068);
  hingeGroup.add(upperInset);

  const lowerPanel = new THREE.Mesh(panelFrameGeo, trimMaterial);
  lowerPanel.position.set(doorWidth / 2, doorHeight * 0.25, 0.065);
  hingeGroup.add(lowerPanel);

  const lowerInset = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth * 0.66, doorHeight * 0.33, 0.036),
    leafMaterial
  );
  lowerInset.position.set(doorWidth / 2, doorHeight * 0.25, 0.068);
  hingeGroup.add(lowerInset);

  // Vertical sculptural brushed-brass handle bar
  const handleBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.85, 14),
    trimMaterial
  );
  handleBar.position.set(doorWidth * 0.86, doorHeight * 0.46, 0.13);
  hingeGroup.add(handleBar);

  // Upper plaque above lintel (for corridor doors)
  if (!isIntroHero) {
    const plaqueTex = createPlaqueTexture(
      config.number,
      config.title,
      config.accentColor,
      maxAnisotropy
    );
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(1.75, 0.65),
      new THREE.MeshBasicMaterial({ map: plaqueTex })
    );
    plaque.position.set(0, doorHeight + 0.92, 0.06);
    root.add(plaque);
  }

  // Subtle interior point light (disabled castShadow to stay well within <= 3 shadow casters)
  const portalPointLight = new THREE.PointLight(accentColor, isIntroHero ? 2.4 : 0.7, 9, 2);
  portalPointLight.position.set(0, doorHeight * 0.55, 0.9);
  root.add(portalPointLight);

  // Invisible simplified raycast hit box on layer 1
  const hitBox = new THREE.Mesh(
    new THREE.BoxGeometry(doorWidth + 0.5, doorHeight + 1.1, 0.8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.set(0, doorHeight / 2 + 0.4, 0.1);
  hitBox.layers.set(1);
  hitBox.userData.doorId = config.id;
  root.add(hitBox);

  return {
    id: config.id,
    root,
    hingeGroup,
    portalLightMesh,
    portalPointLight,
    hitBox,
    trimMaterial,
    basePosition: new THREE.Vector3(),
    baseRotationY: 0,
    hoverAmount: 0,
    openAmount: 0,
    focusPosition: new THREE.Vector3(),
    focusLookAt: new THREE.Vector3(),
  };
}
