import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export interface Broadcast3DCanvasProps {
  activeSlotId: number | null;
  convergeProgress: number;
  pointer: { x: number; y: number };
}

interface ArcChannelRig {
  group: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  coreMaterial: THREE.MeshBasicMaterial;
  glowMaterial: THREE.MeshBasicMaterial;
  pulses: Array<{
    mesh: THREE.Mesh;
    halo: THREE.Mesh;
    coreMat: THREE.MeshBasicMaterial;
    haloMat: THREE.MeshBasicMaterial;
    phase: number;
  }>;
}

const COLOR_SKY = new THREE.Color('#9fd3e0');
const COLOR_TEAL_GLOW = new THREE.Color('#38c6df');
const COLOR_ORANGE = new THREE.Color('#e8712b');
const COLOR_MUSTARD = new THREE.Color('#e0b23c');
const COLOR_CREAM = new THREE.Color('#f3e7cf');

const ARC_CONTROL_POINTS: ReadonlyArray<ReadonlyArray<[number, number, number]>> = [
  // CH 01 — top-left
  [
    [-6.1, 2.25, 0.75],
    [-3.35, 1.9, 1.2],
    [-1.45, 0.7, 0.55],
    [0, 0.16, 0],
  ],
  // CH 02 — top-right
  [
    [6.1, 2.25, 0.75],
    [3.35, 1.9, 1.2],
    [1.45, 0.7, 0.55],
    [0, 0.16, 0],
  ],
  // CH 03 — bottom-left
  [
    [-6.1, -2.15, 0.75],
    [-3.35, -1.8, 1.2],
    [-1.45, -0.62, 0.55],
    [0, -0.16, 0],
  ],
  // CH 04 — bottom-right
  [
    [6.1, -2.15, 0.75],
    [3.35, -1.8, 1.2],
    [1.45, -0.62, 0.55],
    [0, -0.16, 0],
  ],
];

export function Broadcast3DCanvas({
  activeSlotId,
  convergeProgress,
  pointer,
}: Broadcast3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  const stateRef = useRef<Broadcast3DCanvasProps>({
    activeSlotId,
    convergeProgress,
    pointer,
  });

  useEffect(() => {
    stateRef.current = { activeSlotId, convergeProgress, pointer };
  }, [activeSlotId, convergeProgress, pointer]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const initialWidth = Math.max(container.clientWidth, 1);
    const initialHeight = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(40, initialWidth / initialHeight, 0.1, 100);
    camera.position.set(0, 0, 11);
    renderer.setSize(initialWidth, initialHeight, false);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometries.push(geo);
      return geo;
    };
    const trackMat = <T extends THREE.Material>(mat: T): T => {
      materials.push(mat);
      return mat;
    };

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // ── Orbital 1960s Atomic-Age Broadcast Rings ──────────────
    const ringsGroup = new THREE.Group();
    ringsGroup.position.set(0, 0, -0.55);
    stageGroup.add(ringsGroup);

    const brassRingGeo = trackGeo(new THREE.TorusGeometry(2.68, 0.022, 16, 128));
    const brassRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: COLOR_MUSTARD,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const brassRing = new THREE.Mesh(brassRingGeo, brassRingMat);
    brassRing.rotation.set(0.58, -0.28, 0.15);
    ringsGroup.add(brassRing);

    const skyRingGeo = trackGeo(new THREE.TorusGeometry(3.26, 0.016, 16, 128));
    const skyRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: COLOR_SKY,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const skyRing = new THREE.Mesh(skyRingGeo, skyRingMat);
    skyRing.rotation.set(-0.52, 0.34, -0.22);
    ringsGroup.add(skyRing);

    const outerRingGeo = trackGeo(new THREE.TorusGeometry(3.88, 0.012, 12, 128));
    const outerRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: COLOR_TEAL_GLOW,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.set(0.24, 0.42, 0.05);
    ringsGroup.add(outerRing);

    // Atomic orbital nodes riding along the rings
    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.065, 12, 12));
    const brassNodeMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: COLOR_MUSTARD,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    const skyNodeMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: COLOR_CREAM,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );

    const brassNodeA = new THREE.Mesh(nodeGeo, brassNodeMat);
    brassNodeA.position.set(2.68, 0, 0);
    brassRing.add(brassNodeA);

    const brassNodeB = new THREE.Mesh(nodeGeo, brassNodeMat);
    brassNodeB.position.set(-2.68, 0, 0);
    brassRing.add(brassNodeB);

    const skyNodeA = new THREE.Mesh(nodeGeo, skyNodeMat);
    skyNodeA.position.set(0, 3.26, 0);
    skyRing.add(skyNodeA);

    const skyNodeB = new THREE.Mesh(nodeGeo, skyNodeMat);
    skyNodeB.position.set(0, -3.26, 0);
    skyRing.add(skyNodeB);

    // ── Four 3D Glowing Signal Arcs + Traveling Signal Pulses ─
    const pulseCoreGeo = trackGeo(new THREE.SphereGeometry(0.078, 14, 14));
    const pulseHaloGeo = trackGeo(new THREE.SphereGeometry(0.165, 12, 12));

    const arcRigs: ArcChannelRig[] = ARC_CONTROL_POINTS.map((pts, idx) => {
      const group = new THREE.Group();
      stageGroup.add(group);

      const curve = new THREE.CatmullRomCurve3(
        pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      );

      const coreGeo = trackGeo(new THREE.TubeGeometry(curve, 48, 0.024, 10, false));
      const coreMaterial = trackMat(
        new THREE.MeshBasicMaterial({
          color: COLOR_SKY.clone(),
          transparent: true,
          opacity: 0.44,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      const coreMesh = new THREE.Mesh(coreGeo, coreMaterial);
      group.add(coreMesh);

      const glowGeo = trackGeo(new THREE.TubeGeometry(curve, 48, 0.072, 10, false));
      const glowMaterial = trackMat(
        new THREE.MeshBasicMaterial({
          color: COLOR_TEAL_GLOW.clone(),
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      const glowMesh = new THREE.Mesh(glowGeo, glowMaterial);
      group.add(glowMesh);

      const pulses = [0, 0.5].map((offset) => {
        const coreMat = trackMat(
          new THREE.MeshBasicMaterial({
            color: COLOR_CREAM.clone(),
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        );
        const haloMat = trackMat(
          new THREE.MeshBasicMaterial({
            color: COLOR_SKY.clone(),
            transparent: true,
            opacity: 0.38,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        );
        const mesh = new THREE.Mesh(pulseCoreGeo, coreMat);
        const halo = new THREE.Mesh(pulseHaloGeo, haloMat);
        group.add(mesh);
        group.add(halo);

        return {
          mesh,
          halo,
          coreMat,
          haloMat,
          phase: (offset + idx * 0.19) % 1,
        };
      });

      return {
        group,
        curve,
        coreMaterial,
        glowMaterial,
        pulses,
      };
    });

    const handleResize = () => {
      if (!renderer || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
    }
    window.addEventListener('resize', handleResize, { passive: true });

    // Animation loop state
    let rafId = 0;
    let disposed = false;
    let lastTime = performance.now();
    const smoothPointer = { x: 0, y: 0 };
    const tempVec = new THREE.Vector3();

    const cleanup = () => {
      if (disposed) return;
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost, false);

      for (const geo of geometries) {
        geo.dispose();
      }
      for (const mat of materials) {
        mat.dispose();
      }
      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      cleanup();
      setFailed(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    const animate = (now: number) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const { activeSlotId: active, convergeProgress: converge, pointer: ptr } = stateRef.current;

      // Smoothly damp pointer parallax
      const damp = 1 - Math.exp(-8 * dt);
      smoothPointer.x += (ptr.x - smoothPointer.x) * damp;
      smoothPointer.y += (ptr.y - smoothPointer.y) * damp;

      stageGroup.rotation.y = smoothPointer.x * 0.34;
      stageGroup.rotation.x = -smoothPointer.y * 0.22;

      // Orbital studio rings rotation + convergence tightening
      const ringScale = Math.max(0.55, 1 - converge * 0.34);
      const ringFade = Math.max(0.12, 1 - converge * 0.72);
      ringsGroup.scale.setScalar(ringScale);

      brassRing.rotation.z += dt * 0.18;
      skyRing.rotation.z -= dt * 0.13;
      outerRing.rotation.z += dt * 0.07;

      const targetBrassOpacity = (active !== null ? 0.56 : 0.42) * ringFade;
      const targetSkyOpacity = (active !== null ? 0.26 : 0.34) * ringFade;
      brassRingMat.opacity += (targetBrassOpacity - brassRingMat.opacity) * damp;
      skyRingMat.opacity += (targetSkyOpacity - skyRingMat.opacity) * damp;
      outerRingMat.opacity += (0.22 * ringFade - outerRingMat.opacity) * damp;
      brassNodeMat.opacity = Math.min(1, brassRingMat.opacity * 1.9);
      skyNodeMat.opacity = Math.min(1, skyRingMat.opacity * 2.1);

      // Update 4 signal arcs + traveling pulses
      const arcFade = Math.max(0, 1 - converge * 1.18);
      const arcScale = Math.max(0.24, 1 - converge * 0.74);

      arcRigs.forEach((rig, idx) => {
        const isLit = active === idx;
        const isDimmed = active !== null && !isLit;

        rig.group.scale.setScalar(arcScale);
        rig.group.visible = arcFade > 0.02;

        const targetCoreColor = isLit ? COLOR_ORANGE : COLOR_SKY;
        const targetGlowColor = isLit ? COLOR_ORANGE : COLOR_TEAL_GLOW;
        rig.coreMaterial.color.lerp(targetCoreColor, damp);
        rig.glowMaterial.color.lerp(targetGlowColor, damp);

        const targetCoreOpacity = (isLit ? 0.92 : isDimmed ? 0.12 : 0.42) * arcFade;
        const targetGlowOpacity = (isLit ? 0.42 : isDimmed ? 0.04 : 0.15) * arcFade;
        rig.coreMaterial.opacity += (targetCoreOpacity - rig.coreMaterial.opacity) * damp;
        rig.glowMaterial.opacity += (targetGlowOpacity - rig.glowMaterial.opacity) * damp;

        const speed = isLit ? 0.68 : isDimmed ? 0.22 : 0.36;
        const pulseScale = isLit ? 1.32 : isDimmed ? 0.72 : 1.0;

        for (const pulse of rig.pulses) {
          pulse.phase = (pulse.phase + dt * speed) % 1;
          rig.curve.getPointAt(pulse.phase, tempVec);
          pulse.mesh.position.copy(tempVec);
          pulse.halo.position.copy(tempVec);

          // Softly fade pulses in at the channel end and out at the TV center
          const edgeFade = Math.sin(pulse.phase * Math.PI);
          pulse.mesh.scale.setScalar(pulseScale);
          pulse.halo.scale.setScalar(pulseScale * (1 + 0.2 * edgeFade));

          pulse.coreMat.color.lerp(isLit ? COLOR_CREAM : COLOR_SKY, damp);
          pulse.haloMat.color.lerp(isLit ? COLOR_ORANGE : COLOR_TEAL_GLOW, damp);
          pulse.coreMat.opacity = (isLit ? 1 : isDimmed ? 0.22 : 0.78) * edgeFade * arcFade;
          pulse.haloMat.opacity = (isLit ? 0.62 : isDimmed ? 0.08 : 0.34) * edgeFade * arcFade;
        }
      });

      renderer!.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return cleanup;
  }, []);

  if (failed) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="broadcast-3d-canvas"
      style={{ width: '100%', height: '100%' }}
    />
  );
}

export default Broadcast3DCanvas;
