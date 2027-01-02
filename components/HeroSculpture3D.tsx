'use client';

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const CAMERA_FOV = 34;
const CAMERA_Z = 6.85;
const CAMERA_Y = 0.14;
const BASE_HERO_SCALE = 0.84;

const REPULSION_RADIUS = 2.05;
const SPRING_STIFFNESS = 115;
const SPRING_DAMPING = 13.5;
const ROT_STIFFNESS = 95;
const ROT_DAMPING = 12.0;

// Pre-allocated module-level math scratch objects (zero GC per frame)
const _raycaster = new THREE.Raycaster();
const _cursorWorld = new THREE.Vector3();
const _cursorPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const _planeNormal = new THREE.Vector3();
const _objWorld = new THREE.Vector3();
const _deltaVec = new THREE.Vector3();
const _blendedDir = new THREE.Vector3();
const _localPush = new THREE.Vector3();
const _targetPos = new THREE.Vector3();
const _targetRot = new THREE.Vector3();
const _invQuat = new THREE.Quaternion();
const _tempVecA = new THREE.Vector3();
const _tempVecB = new THREE.Vector3();
const _tempNormal = new THREE.Vector3();
const _tempUp = new THREE.Vector3(0, 1, 0);
const _tempSide = new THREE.Vector3();

let cachedSoftwareGl: boolean | null = null;

function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return true;
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererString = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isLowCore =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;
    cachedSoftwareGl =
      isLowCore ||
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
        rendererString
      );
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

/**
 * Generates a delicate radial cool-toned contact shadow texture fading cleanly
 * to full alpha 0 well before texture edges so no plane border is ever visible.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.02,
      size * 0.5,
      size * 0.5,
      size * 0.42
    );
    grad.addColorStop(0, 'rgba(30, 58, 138, 0.16)');
    grad.addColorStop(0.38, 'rgba(59, 96, 168, 0.08)');
    grad.addColorStop(0.74, 'rgba(100, 116, 139, 0.02)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a smooth swept 3D frosted-glass ribbon BufferGeometry with real
 * thickness, tapered ends, and consistent camera-friendly surface normals.
 */
function createFrostedRibbonGeometry(
  points: THREE.Vector3[],
  widthFn: (t: number) => number,
  thickness: number,
  segments = 56,
  radialUp = new THREE.Vector3(0, 1, 0)
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
  const crossSteps = 8;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const profile: Array<[number, number]> = [
    [-0.5, -0.34],
    [-0.46, -0.5],
    [0.46, -0.5],
    [0.5, -0.34],
    [0.5, 0.34],
    [0.46, 0.5],
    [-0.46, 0.5],
    [-0.5, 0.34],
  ];

  const prevUp = radialUp.clone().normalize();

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const center = curve.getPointAt(t, _tempVecA);
    const tangent = curve.getTangentAt(t, _tempVecB).normalize();

    const dot = prevUp.dot(tangent);
    _tempNormal.copy(prevUp).addScaledVector(tangent, -dot);
    if (_tempNormal.lengthSq() < 1e-5) {
      _tempNormal.copy(_tempUp).cross(tangent);
    }
    _tempNormal.normalize();
    prevUp.copy(_tempNormal);

    _tempSide.crossVectors(tangent, _tempNormal).normalize();

    const w = widthFn(t);
    const th =
      thickness * (0.45 + 0.55 * Math.sin(Math.min(1, Math.max(0, t)) * Math.PI));

    for (let j = 0; j < crossSteps; j++) {
      const [pu, pv] = profile[j];
      positions.push(
        center.x + _tempNormal.x * (pu * w) + _tempSide.x * (pv * th),
        center.y + _tempNormal.y * (pu * w) + _tempSide.y * (pv * th),
        center.z + _tempNormal.z * (pu * w) + _tempSide.z * (pv * th)
      );
      uvs.push(t, j / crossSteps);
    }
  }

  for (let i = 0; i < segments; i++) {
    const rowA = i * crossSteps;
    const rowB = (i + 1) * crossSteps;
    for (let j = 0; j < crossSteps; j++) {
      const nextJ = (j + 1) % crossSteps;
      indices.push(rowA + j, rowB + j, rowB + nextJ);
      indices.push(rowA + j, rowB + nextJ, rowA + nextJ);
    }
  }

  const startCenterIdx = positions.length / 3;
  const p0 = curve.getPointAt(0);
  positions.push(p0.x, p0.y, p0.z);
  uvs.push(0, 0.5);
  for (let j = 0; j < crossSteps; j++) {
    const nextJ = (j + 1) % crossSteps;
    indices.push(startCenterIdx, nextJ, j);
  }

  const endCenterIdx = positions.length / 3;
  const p1 = curve.getPointAt(1);
  positions.push(p1.x, p1.y, p1.z);
  uvs.push(1, 0.5);
  const lastRow = segments * crossSteps;
  for (let j = 0; j < crossSteps; j++) {
    const nextJ = (j + 1) % crossSteps;
    indices.push(endCenterIdx, lastRow + j, lastRow + nextJ);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

type CubeSpec = {
  id: string;
  pos: [number, number, number];
  size: [number, number, number];
  scatter: [number, number, number];
  phase: number;
  maxPush: number;
};

type SlabSpec = {
  id: string;
  pos: [number, number, number];
  size: [number, number, number];
  color: number;
  attenuationColor: number;
  opacity: number;
  edgeColor: number;
  edgeOpacity: number;
  scatter: [number, number, number];
  phase: number;
  maxPush: number;
};

type PhysicsState = {
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  scatterDir: THREE.Vector3;
  offset: THREE.Vector3;
  velocity: THREE.Vector3;
  rotOffset: THREE.Vector3;
  rotVelocity: THREE.Vector3;
  scaleOffset: number;
  scaleVelocity: number;
  maxPush: number;
  floatAmp: number;
  floatFreq: number;
  rotAmp: number;
  phase: number;
  spinSeed: number;
  restWorldPos: THREE.Vector3;
};

// Matte porcelain cube cluster faithfully matching the reference Hero sculpture
const CUBE_SPECS: CubeSpec[] = [
  {
    id: 'cube-top',
    pos: [-0.22, 0.56, 0.08],
    size: [0.76, 0.72, 0.76],
    scatter: [-0.28, 0.82, 0.35],
    phase: 0.2,
    maxPush: 0.82,
  },
  {
    id: 'cube-mid-left',
    pos: [-0.56, -0.02, 0.34],
    size: [0.64, 0.62, 0.64],
    scatter: [-0.85, 0.14, 0.48],
    phase: 1.4,
    maxPush: 0.88,
  },
  {
    id: 'cube-far-left',
    pos: [-0.94, -0.26, 0.14],
    size: [0.46, 0.64, 0.52],
    scatter: [-0.92, -0.22, -0.24],
    phase: 2.3,
    maxPush: 0.94,
  },
  {
    id: 'cube-base-left',
    pos: [-0.56, -0.60, 0.20],
    size: [0.60, 0.58, 0.58],
    scatter: [-0.55, -0.78, 0.26],
    phase: 3.1,
    maxPush: 0.86,
  },
  {
    id: 'cube-center-low',
    pos: [0.06, -0.44, -0.04],
    size: [0.50, 0.54, 0.50],
    scatter: [0.22, -0.52, -0.72],
    phase: 4.0,
    maxPush: 0.78,
  },
  {
    id: 'cube-mid-right',
    pos: [0.36, -0.14, -0.34],
    size: [0.64, 0.58, 0.54],
    scatter: [0.76, 0.24, -0.58],
    phase: 5.1,
    maxPush: 0.82,
  },
];

// Translucent cobalt & ice-blue glass prisms matching reference arrangement
const SLAB_SPECS: SlabSpec[] = [
  {
    id: 'slab-top-cobalt',
    pos: [0.38, 0.96, -0.06],
    size: [0.15, 1.04, 0.58],
    color: 0x3b82f6,
    attenuationColor: 0x1e3a8a,
    opacity: 0.74,
    edgeColor: 0x1d4ed8,
    edgeOpacity: 0.72,
    scatter: [0.62, 0.72, 0.18],
    phase: 0.7,
    maxPush: 0.96,
  },
  {
    id: 'slab-royal-deep',
    pos: [0.22, -0.58, 0.34],
    size: [0.14, 0.92, 0.68],
    color: 0x1d4ed8,
    attenuationColor: 0x0f2563,
    opacity: 0.84,
    edgeColor: 0x1e3a8a,
    edgeOpacity: 0.8,
    scatter: [0.36, -0.44, 0.78],
    phase: 2.1,
    maxPush: 0.92,
  },
  {
    id: 'slab-right-ice',
    pos: [0.66, -0.56, 0.44],
    size: [0.32, 0.90, 0.58],
    color: 0x93c5fd,
    attenuationColor: 0x2563eb,
    opacity: 0.64,
    edgeColor: 0x2563eb,
    edgeOpacity: 0.58,
    scatter: [0.88, -0.18, 0.42],
    phase: 3.4,
    maxPush: 1.02,
  },
  {
    id: 'slab-bottom-sky',
    pos: [-0.14, -1.04, 0.32],
    size: [0.46, 0.84, 0.13],
    color: 0x60a5fa,
    attenuationColor: 0x1d4ed8,
    opacity: 0.68,
    edgeColor: 0x1d4ed8,
    edgeOpacity: 0.62,
    scatter: [-0.16, -0.92, 0.38],
    phase: 4.6,
    maxPush: 0.98,
  },
];

function createPhysicsState(
  basePos: [number, number, number],
  scatter: [number, number, number],
  phase: number,
  maxPush: number,
  floatAmp: number,
  floatFreq: number,
  rotAmp: number,
  spinSeed: number
): PhysicsState {
  return {
    basePos: new THREE.Vector3(...basePos),
    baseRot: new THREE.Euler(0, 0, 0),
    scatterDir: new THREE.Vector3(...scatter).normalize(),
    offset: new THREE.Vector3(0, 0, 0),
    velocity: new THREE.Vector3(0, 0, 0),
    rotOffset: new THREE.Vector3(0, 0, 0),
    rotVelocity: new THREE.Vector3(0, 0, 0),
    scaleOffset: 0,
    scaleVelocity: 0,
    maxPush,
    floatAmp,
    floatFreq,
    rotAmp,
    phase,
    spinSeed,
    restWorldPos: new THREE.Vector3(...basePos),
  };
}

function buildPhysicsStates(): {
  cubes: PhysicsState[];
  slabs: PhysicsState[];
  ribbons: PhysicsState[];
} {
  const cubes = CUBE_SPECS.map((spec, idx) =>
    createPhysicsState(
      spec.pos,
      spec.scatter,
      spec.phase,
      spec.maxPush,
      0.022,
      0.78,
      0.012,
      idx % 2 === 0 ? 1 : -1
    )
  );
  const slabs = SLAB_SPECS.map((spec, idx) =>
    createPhysicsState(
      spec.pos,
      spec.scatter,
      spec.phase,
      spec.maxPush,
      0.036,
      0.92,
      0.018,
      idx % 2 === 0 ? -1 : 1
    )
  );
  const ribbons = [
    createPhysicsState(
      [0, 0, 0],
      [-0.92, 0.28, 0.25],
      1.0,
      0.64,
      0.03,
      0.72,
      0.018,
      -1
    ),
    createPhysicsState(
      [0, 0, 0],
      [0.92, 0.32, 0.16],
      2.5,
      0.66,
      0.036,
      0.84,
      0.022,
      1
    ),
    createPhysicsState(
      [0, 0, 0],
      [0.14, -0.78, 0.62],
      4.1,
      0.62,
      0.028,
      0.68,
      0.016,
      -1
    ),
  ];

  // Exact visual anchor centers for the 3 swept ribbons in world space
  ribbons[0].restWorldPos.set(-1.12, 0.16, 0.38);
  ribbons[1].restWorldPos.set(0.95, 0.26, 0.22);
  ribbons[2].restWorldPos.set(-0.08, -0.62, 0.68);

  return { cubes, slabs, ribbons };
}

/**
 * Software-WebGL loop pacer that waits for GPU command sync + 80ms pause
 * between frames so CPU/headless browsers never stall main-thread rendering.
 */
function SoftwareWebGLPacer({ active }: { active: boolean }) {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    if (!active) return;
    let disposed = false;
    let timerId = 0;

    const scheduleNext = () => {
      if (disposed) return;
      const context = gl.getContext() as WebGL2RenderingContext;
      if (!context || context.isContextLost()) return;
      const sync =
        typeof context.fenceSync === 'function'
          ? context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0)
          : null;
      if (sync) {
        context.flush();
        const poll = () => {
          if (disposed || context.isContextLost()) {
            try {
              if (!context.isContextLost()) context.deleteSync(sync);
            } catch {
              // Ignore sync cleanup errors after context loss
            }
            return;
          }
          const state = context.getSyncParameter(sync, context.SYNC_STATUS);
          if (state === context.UNSIGNALED) {
            timerId = window.setTimeout(poll, 5);
          } else {
            try {
              context.deleteSync(sync);
            } catch {
              // Ignore sync cleanup errors after context loss
            }
            timerId = window.setTimeout(() => {
              if (!disposed) {
                invalidate();
                scheduleNext();
              }
            }, 80);
          }
        };
        timerId = window.setTimeout(poll, 5);
      } else {
        timerId = window.setTimeout(() => {
          if (!disposed) {
            invalidate();
            scheduleNext();
          }
        }, 80);
      }
    };

    invalidate();
    scheduleNext();

    return () => {
      disposed = true;
      if (timerId) window.clearTimeout(timerId);
    };
  }, [active, gl, invalidate]);

  return null;
}

type PointerBridge = {
  inside: boolean;
  ndc: THREE.Vector2;
};

type SculptureSceneProps = {
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<PointerBridge>;
};

function SculptureScene({
  isSoftwareGl,
  reducedMotion,
  pointerRef,
}: SculptureSceneProps) {
  const { camera, invalidate } = useThree();
  const heroGroupRef = useRef<THREE.Group>(null);
  const rigGroupRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);

  const cubeRefs = useRef<Array<THREE.Mesh | null>>([]);
  const slabRefs = useRef<Array<THREE.Group | null>>([]);
  const ribbonRefs = useRef<Array<THREE.Mesh | null>>([]);

  // GSAP-driven smooth engagement & return spring controller
  const gsapStateRef = useRef({
    engage: 0,
    speed: 1,
  });
  const wasInsideRef = useRef(false);
  const phaseRef = useRef(0);
  const dampedPointerRef = useRef({ x: 0, y: 0 });

  // Build reusable procedural geometries & materials once
  const assets = useMemo(() => {
    const cubeGeos = CUBE_SPECS.map(
      (spec) =>
        new RoundedBoxGeometry(
          spec.size[0],
          spec.size[1],
          spec.size[2],
          4,
          0.028
        )
    );

    const slabGeos = SLAB_SPECS.map(
      (spec) =>
        new RoundedBoxGeometry(
          spec.size[0],
          spec.size[1],
          spec.size[2],
          3,
          0.016
        )
    );

    const slabEdgeGeos = slabGeos.map(
      (geo) => new THREE.EdgesGeometry(geo, 28)
    );

    const leftArchGeo = createFrostedRibbonGeometry(
      [
        new THREE.Vector3(-0.62, 0.78, -0.08),
        new THREE.Vector3(-1.26, 0.66, 0.22),
        new THREE.Vector3(-1.46, 0.08, 0.46),
        new THREE.Vector3(-1.18, -0.44, 0.56),
        new THREE.Vector3(-0.92, -0.60, 0.48),
      ],
      (t) => 0.28 + 0.18 * Math.sin(t * Math.PI),
      0.044,
      56,
      new THREE.Vector3(0.45, 0.88, 0.18)
    );

    const rightWaveGeo = createFrostedRibbonGeometry(
      [
        new THREE.Vector3(-0.08, 0.16, 0.42),
        new THREE.Vector3(0.46, -0.04, 0.34),
        new THREE.Vector3(1.06, 0.44, 0.24),
        new THREE.Vector3(1.48, 0.58, 0.02),
        new THREE.Vector3(1.66, 0.16, -0.18),
      ],
      (t) => 0.24 + 0.18 * Math.sin(t * Math.PI),
      0.042,
      60,
      new THREE.Vector3(-0.15, 0.96, 0.22)
    );

    const lowerRibbonGeo = createFrostedRibbonGeometry(
      [
        new THREE.Vector3(-1.18, -0.88, 0.66),
        new THREE.Vector3(-0.56, -0.96, 0.82),
        new THREE.Vector3(0.08, -0.58, 0.80),
        new THREE.Vector3(0.56, -0.22, 0.66),
        new THREE.Vector3(0.86, -0.18, 0.48),
      ],
      (t) => 0.14 + 0.16 * Math.sin(t * Math.PI),
      0.038,
      54,
      new THREE.Vector3(-0.22, 0.92, 0.32)
    );

    const ribbonGeos = [leftArchGeo, rightWaveGeo, lowerRibbonGeo];
    const ribbonEdgeGeos = ribbonGeos.map(
      (geo) => new THREE.EdgesGeometry(geo, 38)
    );

    // Slightly cool porcelain matte cubes so they read crisply on pure white Hero bg
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6ecf3,
      roughness: 0.6,
      metalness: 0.02,
      clearcoat: 0.1,
      clearcoatRoughness: 0.42,
      envMapIntensity: 0.78,
    });

    const slabMats = SLAB_SPECS.map(
      (spec) =>
        new THREE.MeshPhysicalMaterial({
          color: spec.color,
          roughness: isSoftwareGl ? 0.11 : 0.06,
          metalness: 0.04,
          ior: 1.54,
          thickness: 0.65,
          attenuationColor: new THREE.Color(spec.attenuationColor),
          attenuationDistance: 0.82,
          transmission: isSoftwareGl ? 0 : 0.68,
          transparent: true,
          opacity: isSoftwareGl
            ? spec.opacity
            : Math.min(1, spec.opacity + 0.18),
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          envMapIntensity: 1.48,
          depthWrite: false,
        })
    );

    const slabEdgeMats = SLAB_SPECS.map(
      (spec) =>
        new THREE.LineBasicMaterial({
          color: spec.edgeColor,
          transparent: true,
          opacity: spec.edgeOpacity,
          depthWrite: false,
        })
    );

    const frostedRibbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbe8f7,
      roughness: 0.28,
      metalness: 0.0,
      ior: 1.48,
      thickness: 0.18,
      attenuationColor: new THREE.Color(0x93c5fd),
      attenuationDistance: 1.15,
      transmission: isSoftwareGl ? 0 : 0.42,
      transparent: true,
      opacity: isSoftwareGl ? 0.72 : 0.84,
      clearcoat: 0.88,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const ribbonEdgeMat = new THREE.LineBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });

    const shadowTexture = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.2, 1.1);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    });

    return {
      cubeGeos,
      slabGeos,
      slabEdgeGeos,
      ribbonGeos,
      ribbonEdgeGeos,
      porcelainMat,
      slabMats,
      slabEdgeMats,
      frostedRibbonMat,
      ribbonEdgeMat,
      shadowTexture,
      shadowGeo,
      shadowMat,
    };
  }, [isSoftwareGl]);

  // Dispose every GPU resource cleanly on unmount
  useEffect(() => {
    return () => {
      assets.cubeGeos.forEach((g) => g.dispose());
      assets.slabGeos.forEach((g) => g.dispose());
      assets.slabEdgeGeos.forEach((g) => g.dispose());
      assets.ribbonGeos.forEach((g) => g.dispose());
      assets.ribbonEdgeGeos.forEach((g) => g.dispose());
      assets.porcelainMat.dispose();
      assets.slabMats.forEach((m) => m.dispose());
      assets.slabEdgeMats.forEach((m) => m.dispose());
      assets.frostedRibbonMat.dispose();
      assets.ribbonEdgeMat.dispose();
      assets.shadowTexture.dispose();
      assets.shadowGeo.dispose();
      assets.shadowMat.dispose();
    };
  }, [assets]);

  // Per-object vector-based spring repulsion states stored in a mutable ref
  const physicsStatesRef = useRef<ReturnType<typeof buildPhysicsStates> | null>(
    null
  );
  useEffect(() => {
    if (!physicsStatesRef.current) {
      physicsStatesRef.current = buildPhysicsStates();
    }
  }, []);

  // Ensure GSAP tweens are killed cleanly on unmount
  useEffect(() => {
    const state = gsapStateRef.current;
    return () => {
      gsap.killTweensOf(state);
    };
  }, []);

  // Render crisp initial frame immediately (especially for reduced motion)
  useEffect(() => {
    invalidate();
  }, [invalidate]);

  useFrame((_, rawDelta) => {
    const heroGroup = heroGroupRef.current;
    const rigGroup = rigGroupRef.current;
    if (!heroGroup || !rigGroup) return;

    if (reducedMotion) return;

    const dt = Math.min(rawDelta, 0.045);
    const pointer = pointerRef.current;
    const gs = gsapStateRef.current;

    // Trigger smooth GSAP transition on pointer enter / leave
    if (pointer.inside !== wasInsideRef.current) {
      wasInsideRef.current = pointer.inside;
      gsap.killTweensOf(gs);
      if (pointer.inside) {
        gsap.to(gs, {
          engage: 1,
          speed: 1.55,
          duration: 0.42,
          ease: 'power3.out',
        });
      } else {
        gsap.to(gs, {
          engage: 0,
          speed: 1.0,
          duration: 0.95,
          ease: 'elastic.out(1, 0.6)',
        });
      }
    }

    phaseRef.current += dt * gs.speed;
    const phase = phaseRef.current;

    // Smooth pointer damping for global subtle parallax
    const targetPx = pointer.inside ? pointer.ndc.x : 0;
    const targetPy = pointer.inside ? pointer.ndc.y : 0;
    dampedPointerRef.current.x = THREE.MathUtils.damp(
      dampedPointerRef.current.x,
      targetPx,
      5.5,
      dt
    );
    dampedPointerRef.current.y = THREE.MathUtils.damp(
      dampedPointerRef.current.y,
      targetPy,
      5.5,
      dt
    );

    const dpx = dampedPointerRef.current.x;
    const dpy = dampedPointerRef.current.y;

    // Project cursor onto a view-aligned 3D plane passing through hero origin
    if (pointer.inside) {
      _raycaster.setFromCamera(pointer.ndc, camera);
      camera.getWorldDirection(_planeNormal).negate();
      _cursorPlane.setFromNormalAndCoplanarPoint(
        _planeNormal,
        heroGroup.position
      );
      _raycaster.ray.intersectPlane(_cursorPlane, _cursorWorld);
    }

    // Continuous serene idle rotation + subtle floating motion
    const idleRotY = Math.sin(phase * 0.36) * 0.16;
    const idleRotX = Math.cos(phase * 0.31) * 0.048;
    const idleRotZ = Math.sin(phase * 0.27 + 0.5) * 0.022;

    heroGroup.rotation.y = idleRotY + dpx * 0.14 * gs.engage;
    heroGroup.rotation.x = idleRotX - dpy * 0.09 * gs.engage;
    heroGroup.rotation.z = idleRotZ;

    const floatY = Math.sin(phase * 0.68) * 0.075;
    const floatX = Math.cos(phase * 0.44) * 0.028;
    const floatZ = Math.sin(phase * 0.38) * 0.05;

    heroGroup.position.set(
      floatX + dpx * 0.05 * gs.engage,
      0.02 + floatY + dpy * 0.04 * gs.engage,
      floatZ + 0.08 * gs.engage
    );
    heroGroup.scale.setScalar(
      BASE_HERO_SCALE + Math.sin(phase * 0.52) * 0.01
    );
    heroGroup.updateMatrixWorld();

    // Update contact shadow softly beneath floating sculpture
    if (shadowRef.current) {
      shadowRef.current.position.x = 0.04 + heroGroup.position.x * 0.55;
      const shScale = THREE.MathUtils.clamp(1 - floatY * 0.85, 0.86, 1.12);
      shadowRef.current.scale.set(shScale, shScale, 1);
      const shadowMaterial = shadowRef.current.material;
      if (shadowMaterial instanceof THREE.MeshBasicMaterial) {
        shadowMaterial.opacity = THREE.MathUtils.clamp(
          0.7 - floatY * 1.4 - gs.engage * 0.18,
          0.32,
          0.8
        );
      }
    }

    // Helper: step vector-based spring repulsion & return physics for any 3D element
    const stepElementPhysics = (
      obj: THREE.Object3D,
      state: PhysicsState,
      parentObj: THREE.Object3D,
      useCustomRestWorld: boolean
    ) => {
      _targetPos.set(0, 0, 0);
      _targetRot.set(0, 0, 0);
      let targetScale = 0;

      if (pointer.inside) {
        if (useCustomRestWorld) {
          _objWorld.copy(state.restWorldPos).applyMatrix4(parentObj.matrixWorld);
        } else {
          _objWorld.copy(state.basePos).applyMatrix4(parentObj.matrixWorld);
        }

        _deltaVec.subVectors(_objWorld, _cursorWorld);
        // Weight Z subtly so cursor proximity on the 2D view plane triggers cleanly
        const distXY = Math.hypot(_deltaVec.x, _deltaVec.y);
        const dist = distXY + Math.abs(_deltaVec.z) * 0.25;

        if (dist < REPULSION_RADIUS) {
          const normalizedDist = dist / REPULSION_RADIUS;
          const strength = Math.pow(1 - normalizedDist, 1.5);

          if (_deltaVec.lengthSq() > 1e-4) {
            _deltaVec.normalize();
          } else {
            _deltaVec.copy(state.scatterDir);
          }

          // Blend radial away-from-cursor push with organic per-object scatter direction
          _blendedDir
            .copy(_deltaVec)
            .multiplyScalar(0.68)
            .addScaledVector(state.scatterDir, 0.42)
            .normalize();

          // Convert world-space push vector into parent's local coordinate frame
          parentObj.getWorldQuaternion(_invQuat).invert();
          _localPush.copy(_blendedDir).applyQuaternion(_invQuat);

          const pushMag = strength * state.maxPush;
          _targetPos.copy(_localPush).multiplyScalar(pushMag);

          // Natural tumble & tilt away from cursor
          _targetRot.set(
            _localPush.y * 0.46 * strength,
            -_localPush.x * 0.48 * strength,
            state.spinSeed * 0.28 * strength
          );
          targetScale = strength * 0.055;
        }
      }

      // Hooke's law spring physics with smooth viscous damping
      const ax =
        (_targetPos.x - state.offset.x) * SPRING_STIFFNESS -
        state.velocity.x * SPRING_DAMPING;
      const ay =
        (_targetPos.y - state.offset.y) * SPRING_STIFFNESS -
        state.velocity.y * SPRING_DAMPING;
      const az =
        (_targetPos.z - state.offset.z) * SPRING_STIFFNESS -
        state.velocity.z * SPRING_DAMPING;

      state.velocity.x += ax * dt;
      state.velocity.y += ay * dt;
      state.velocity.z += az * dt;

      state.offset.x += state.velocity.x * dt;
      state.offset.y += state.velocity.y * dt;
      state.offset.z += state.velocity.z * dt;

      const rax =
        (_targetRot.x - state.rotOffset.x) * ROT_STIFFNESS -
        state.rotVelocity.x * ROT_DAMPING;
      const ray =
        (_targetRot.y - state.rotOffset.y) * ROT_STIFFNESS -
        state.rotVelocity.y * ROT_DAMPING;
      const raz =
        (_targetRot.z - state.rotOffset.z) * ROT_STIFFNESS -
        state.rotVelocity.z * ROT_DAMPING;

      state.rotVelocity.x += rax * dt;
      state.rotVelocity.y += ray * dt;
      state.rotVelocity.z += raz * dt;

      state.rotOffset.x += state.rotVelocity.x * dt;
      state.rotOffset.y += state.rotVelocity.y * dt;
      state.rotOffset.z += state.rotVelocity.z * dt;

      const sa =
        (targetScale - state.scaleOffset) * 105 - state.scaleVelocity * 12;
      state.scaleVelocity += sa * dt;
      state.scaleOffset += state.scaleVelocity * dt;

      // Subtle continuous independent idle float layered cleanly with spring offset
      const idleFloatY =
        Math.sin(phase * state.floatFreq + state.phase) * state.floatAmp;
      const idleDriftX =
        Math.cos(phase * 0.54 + state.phase) * (state.floatAmp * 0.32);
      const idleRotOsc =
        Math.sin(phase * 0.58 + state.phase) * state.rotAmp;

      obj.position.set(
        state.basePos.x + idleDriftX + state.offset.x,
        state.basePos.y + idleFloatY + state.offset.y,
        state.basePos.z + state.offset.z
      );

      obj.rotation.set(
        state.baseRot.x + idleRotOsc * 0.65 + state.rotOffset.x,
        state.baseRot.y + idleRotOsc + state.rotOffset.y,
        state.baseRot.z + idleRotOsc * 0.4 + state.rotOffset.z
      );

      const finalScale = 1 + state.scaleOffset;
      obj.scale.set(finalScale, finalScale, finalScale);
    };

    const physicsStates = physicsStatesRef.current;
    if (!physicsStates) return;

    // Apply physics to all 6 white matte porcelain cubes
    for (let i = 0; i < CUBE_SPECS.length; i++) {
      const mesh = cubeRefs.current[i];
      if (mesh) {
        stepElementPhysics(mesh, physicsStates.cubes[i], rigGroup, false);
      }
    }

    // Apply physics to all 4 cobalt & ice-blue translucent glass prisms
    for (let i = 0; i < SLAB_SPECS.length; i++) {
      const group = slabRefs.current[i];
      if (group) {
        stepElementPhysics(group, physicsStates.slabs[i], rigGroup, false);
      }
    }

    // Apply physics to all 3 frosted curved glass ribbons
    for (let i = 0; i < assets.ribbonGeos.length; i++) {
      const mesh = ribbonRefs.current[i];
      if (mesh) {
        stepElementPhysics(mesh, physicsStates.ribbons[i], heroGroup, true);
      }
    }
  });

  return (
    <>

      {/* Balanced 3-Point Studio Lighting Rig */}
      <hemisphereLight args={[0xf8fafc, 0xcbd5e1, 1.22]} />
      <directionalLight
        position={[-3.8, 5.4, 4.4]}
        intensity={2.05}
        color={0xfffdf8}
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-3.2}
        shadow-camera-right={3.2}
        shadow-camera-top={3.2}
        shadow-camera-bottom={-3.2}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight
        position={[4.6, 1.4, 2.8]}
        intensity={0.98}
        color={0xdbeafe}
      />
      <directionalLight
        position={[1.8, 3.6, -4.6]}
        intensity={1.35}
        color={0xeff6ff}
      />

      {/* Whisper-soft floating contact shadow with full alpha fade (no edges) */}
      <mesh
        ref={shadowRef}
        geometry={assets.shadowGeo}
        material={assets.shadowMat}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0.04, -1.62, 0.04]}
      />

      {/* Main 3D Sculpture Composition */}
      <group
        ref={heroGroupRef}
        position={[0, 0.02, 0]}
        scale={BASE_HERO_SCALE}
      >
        <group ref={rigGroupRef} rotation={[0.14, 0.54, 0]}>
          {/* 6 Matte Porcelain White Cubes */}
          {CUBE_SPECS.map((spec, idx) => (
            <mesh
              key={spec.id}
              ref={(el) => {
                cubeRefs.current[idx] = el;
              }}
              geometry={assets.cubeGeos[idx]}
              material={assets.porcelainMat}
              position={spec.pos}
              castShadow={!isSoftwareGl}
              receiveShadow={!isSoftwareGl}
            />
          ))}

          {/* 4 Translucent Cobalt & Ice-Blue Glass Prisms */}
          {SLAB_SPECS.map((spec, idx) => (
            <group
              key={spec.id}
              ref={(el) => {
                slabRefs.current[idx] = el;
              }}
              position={spec.pos}
            >
              <mesh
                geometry={assets.slabGeos[idx]}
                material={assets.slabMats[idx]}
                castShadow={!isSoftwareGl}
                renderOrder={2}
              />
              <lineSegments
                geometry={assets.slabEdgeGeos[idx]}
                material={assets.slabEdgeMats[idx]}
                renderOrder={3}
              />
            </group>
          ))}
        </group>

        {/* 3 Swept Frosted Glass Ribbons */}
        {assets.ribbonGeos.map((geo, idx) => (
          <mesh
            key={`ribbon-${idx}`}
            ref={(el) => {
              ribbonRefs.current[idx] = el;
            }}
            geometry={geo}
            material={assets.frostedRibbonMat}
            renderOrder={4 + idx}
          >
            <lineSegments
              geometry={assets.ribbonEdgeGeos[idx]}
              material={assets.ribbonEdgeMat}
              renderOrder={7 + idx}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function TransparentFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center p-10"
    >
      <div className="relative h-56 w-56 sm:h-64 sm:w-64">
        <div className="absolute top-2 left-10 h-28 w-28 rotate-12 rounded-2xl bg-[#EEF2F6]/95 shadow-[0_24px_48px_-16px_rgba(17,24,39,0.14)] ring-1 ring-black/5" />
        <div className="absolute top-0 right-10 h-28 w-14 -rotate-6 rounded-xl bg-gradient-to-b from-[#60A5FA]/80 to-[#1D4ED8]/85 shadow-[0_20px_40px_-14px_rgba(29,78,216,0.4)]" />
        <div className="absolute bottom-6 left-6 h-24 w-24 -rotate-6 rounded-2xl bg-[#E6ECF3] shadow-[0_20px_40px_-16px_rgba(17,24,39,0.12)] ring-1 ring-black/5" />
        <div className="absolute right-8 bottom-4 h-28 w-20 rotate-6 rounded-xl bg-gradient-to-tr from-[#2563EB]/70 via-[#60A5FA]/65 to-[#DBEAFE]/80 shadow-[0_24px_48px_-14px_rgba(37,99,235,0.35)]" />
      </div>
    </div>
  );
}

export default function HeroSculpture3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerBridge>({
    inside: false,
    ndc: new THREE.Vector2(0, 0),
  });

  const [mounted, setMounted] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [isSoftwareGl, setIsSoftwareGl] = useState(false);

  const envDisposeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(motionQuery.matches);
      setIsSoftwareGl(detectSoftwareWebGL());
      setMounted(true);
    });

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    const onVisibilityChange = () => setTabVisible(!document.hidden);

    motionQuery.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(raf);
      motionQuery.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (envDisposeRef.current) {
        envDisposeRef.current();
        envDisposeRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerRef.current.ndc.set(
      THREE.MathUtils.clamp(((clientX - rect.left) / rect.width) * 2 - 1, -1, 1),
      THREE.MathUtils.clamp(-((clientY - rect.top) / rect.height) * 2 + 1, -1, 1)
    );
    pointerRef.current.inside = true;
  };

  const isLoopActive = mounted && inViewport && tabVisible && !reducedMotion && !contextLost;

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive transparent 3D glass and matte porcelain geometric sculpture responding to mouse repulsion"
      onPointerEnter={(e) => updatePointer(e.clientX, e.clientY)}
      onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
      onPointerLeave={() => {
        pointerRef.current.inside = false;
      }}
      onTouchMove={(e) => {
        if (e.touches.length === 1) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={() => {
        pointerRef.current.inside = false;
      }}
      onTouchCancel={() => {
        pointerRef.current.inside = false;
      }}
      className="relative h-full w-full select-none bg-transparent"
    >
      {mounted && !contextLost ? (
        <CanvasErrorBoundary fallback={<TransparentFallback />}>
          <Canvas
            dpr={isSoftwareGl ? 1 : [1, 1.5]}
            shadows={!isSoftwareGl}
            frameloop={
              isSoftwareGl ? 'demand' : isLoopActive ? 'always' : 'demand'
            }
            camera={{
              fov: CAMERA_FOV,
              near: 0.1,
              far: 40,
              position: [0, CAMERA_Y, CAMERA_Z],
            }}
            gl={{
              alpha: true,
              antialias: !isSoftwareGl,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
              premultipliedAlpha: true,
            }}
            style={{ background: 'transparent' }}
            onCreated={({ gl, scene, camera }) => {
              gl.outputColorSpace = THREE.SRGBColorSpace;
              gl.setClearColor(0x000000, 0);
              camera.lookAt(0, -0.04, 0);

              if (envDisposeRef.current) {
                envDisposeRef.current();
                envDisposeRef.current = null;
              }
              const pmremGenerator = new THREE.PMREMGenerator(gl);
              const envTarget = pmremGenerator.fromScene(
                new RoomEnvironment(),
                0.04
              );
              scene.environment = envTarget.texture;
              pmremGenerator.dispose();
              envDisposeRef.current = () => {
                if (scene.environment === envTarget.texture) {
                  scene.environment = null;
                }
                envTarget.dispose();
              };

              const canvas = gl.domElement;
              const onLost = (event: Event) => {
                event.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => {
                setContextLost(false);
              };
              canvas.addEventListener('webglcontextlost', onLost, { once: false });
              canvas.addEventListener('webglcontextrestored', onRestored, {
                once: false,
              });
            }}
          >
            {isSoftwareGl && <SoftwareWebGLPacer active={isLoopActive} />}
            <SculptureScene
              isSoftwareGl={isSoftwareGl}
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
            />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <TransparentFallback />
      )}
    </div>
  );
}
