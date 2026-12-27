// The tablet tips back into a projector and DAGUI's 688 real packages rise out of it.
// Each step moves the same dots into a new shape. Drawing stops while the view is off screen.
import * as THREE from 'three';
import type { InsideScene } from '../inside/InsideProject';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { colours, count, edges, formations, needsRayon, rayon, rayonNeeds, shell, used } from './formations';
import { checks } from './steps';

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (v: number) => Math.min(1, Math.max(0, v)),
  part = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));

export async function createScene(
  canvas: HTMLCanvasElement,
  [tag]: HTMLElement[],
  _onPick: (i: number) => void,
  onLost: () => void,
): Promise<InsideScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const shot = await new THREE.TextureLoader().loadAsync('./screenshots/dagui.webp').catch((e) => {
    renderer.dispose();
    throw e;
  });
  shot.colorSpace = THREE.SRGBColorSpace;
  shot.anisotropy = 8;
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  scene.add(new THREE.HemisphereLight(0xbfe9ff, 0x0a2238, 3));
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(-3, 6, 6);
  scene.add(sun);

  const W = 3.3,
    H = 2,
    tablet = new THREE.Group();
  tablet.add(
    new THREE.Mesh(
      new RoundedBoxGeometry(W, H, 0.1, 4, 0.045),
      new THREE.MeshStandardMaterial({ color: 0x24435c, roughness: 0.5 }),
    ),
  );
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 0.12, H - 0.12),
    new THREE.MeshBasicMaterial({ map: shot, toneMapped: false }),
  );
  face.position.z = 0.054;
  tablet.add(face);
  scene.add(tablet);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.75, 0.75, 1.5, 48, 1, true),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { k: { value: 0 } },
      vertexShader:
        'varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying float h;uniform float k;void main(){gl_FragColor=vec4(.25,.75,1.,(1.-h)*(1.-h)*.2*k);}',
    }),
  );
  beam.position.y = -1.45;
  scene.add(beam);

  const cloud = new THREE.Group();
  scene.add(cloud);
  const dots = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 12, 10),
    new THREE.MeshBasicMaterial({ toneMapped: false }),
    count,
  );
  dots.frustumCulled = false;
  cloud.add(dots);
  const halo = document.createElement('canvas');
  halo.width = halo.height = 128;
  const hg = halo.getContext('2d')!,
    gr = hg.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,205,90,.95)');
  gr.addColorStop(0.3, 'rgba(255,190,50,.4)');
  gr.addColorStop(1, 'rgba(255,180,30,0)');
  hg.fillStyle = gr;
  hg.fillRect(0, 0, 128, 128);
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(halo),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  cloud.add(glow);
  const lineSet = (list: [number, number][], color: number) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(list.length * 6), 3));
    const o = new THREE.LineSegments(
      g,
      new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    o.frustumCulled = false;
    cloud.add(o);
    return { list, o, g, stale: true };
  };
  const inRayon = ([a, b]: [number, number]) => b === rayon || a === rayon || (rayonNeeds.has(a) && rayonNeeds.has(b));
  const lines = [
    lineSet(
      edges.filter((e) => !inRayon(e)),
      0x2f86b8,
    ),
    lineSet(
      edges.filter(([a, b]) => used[a] === 2 && used[b] === 1 && b !== rayon),
      0x3fbf7f,
    ),
    lineSet(
      edges.filter((e) => e[1] === rayon && needsRayon.has(e[0])),
      0xffc53d,
    ),
    lineSet(
      edges.filter((e) => inRayon(e) && e[1] !== rayon),
      0x35e0f5,
    ),
  ];
  const lineLook = [
    [0, 0, 0, 0],
    [0, 0.35, 1, 0],
    [0, 0, 0, 0],
    [0.1, 0, 1, 0.9],
    [0.13, 0, 0, 0],
  ];
  const scanColours = checks.map((x) => x.colour);
  const scans = scanColours.map((c) => {
    const m = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.014, 8, 96),
      new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, toneMapped: false }),
    );
    m.rotation.x = Math.PI / 2;
    cloud.add(m);
    return m;
  });

  const now = new Float32Array(count * 3),
    from = new Float32Array(count * 3),
    tint = new Float32Array(count * 3),
    c = new THREE.Color(),
    m4 = new THREE.Matrix4(),
    v = new THREE.Vector3(),
    source = new THREE.Vector3(),
    scanTint = scanColours.map((x) => new THREE.Color(x));
  formations[0].forEach((q, i) => {
    now.set(q, i * 3);
    from.set(q, i * 3);
    c.set(colours[0][i]).toArray(tint, i * 3);
  });
  const goals = colours.map((l) => l.map((x) => new THREE.Color(x)));
  let p = 0,
    target = 1,
    step = 0,
    move = 1,
    spinAuto = 0,
    turn = 0,
    yaw = 0,
    pitch = 0,
    time = 0,
    last = 0,
    id = 0,
    gone = false,
    seen = true,
    done: (() => void) | undefined,
    calm = 0,
    glowSize = 0;
  const rest = [
    [-0.42, 0.1],
    [-0.35, 0.08],
    [0.2, 0.26],
    [0.2, 0.22],
    [0.2, 0.22],
  ];

  const draw = (dt: number) => {
    const r = part(p, 0, 0.45),
      out = clamp((p - 0.35) / 0.65),
      aspect = canvas.clientWidth / canvas.clientHeight,
      half = Math.tan(THREE.MathUtils.degToRad(14));
    const near = Math.max(W / 0.86 / (2 * half * aspect), H / 0.86 / (2 * half)),
      far = Math.max(5.5 / (2 * half), 4.9 / (2 * half * aspect));
    camera.position.set(0, 0.15 * r, THREE.MathUtils.lerp(near, far, r));
    camera.updateProjectionMatrix();
    tablet.rotation.x = -1.22 * r;
    tablet.position.y = -2.12 * r;
    tablet.scale.setScalar(1 - 0.3 * r);
    (beam.material as THREE.ShaderMaterial).uniforms.k.value = r;
    const k = 1 - Math.exp(-dt * 5);
    turn += ((step >= 3 ? spinAuto : 0) + rest[step][0] - turn) * k;
    pitch += (rest[step][1] - pitch) * k;
    cloud.rotation.set(THREE.MathUtils.clamp(pitch + drag.y, -0.6, 1.1), turn + yaw + drag.x, 0);
    cloud.position.y = 0.38;
    const goal = formations[step],
      scanY = scans.map((_, j) => {
        const q = (time * 0.28 + j * 0.25) % 1;
        return 1.85 - q * 3.7;
      });
    // Dots and links are recalculated only while they change. A still globe only turns.
    const moving = move < 1 || p < 1;
    if (moving || dt === 0) {
      calm = 0;
      lines.forEach((l) => (l.stale = true));
    } else calm += dt;
    const dotsChange = calm < 1.5 || step === 4;
    for (let i = 0; dotsChange && i < count; i++) {
      const j = i * 3,
        t = ease(clamp(move * 1.5 - (i / count) * 0.5)),
        e = ease(clamp(out * 1.7 - (((i * 37) % count) / count) * 0.7)),
        arc = Math.sin(t * Math.PI) * 0.35 * (move < 1 ? 1 : 0);
      for (let a = 0; a < 3; a++) now[j + a] = from[j + a] + (goal[i][a] - from[j + a]) * t;
      now[j + 2] += arc;
      v.set(now[j], now[j + 1], now[j + 2]);
      if (e < 1) v.lerp(source.set(Math.cos(i * 2.4) * 0.5, -2.35, Math.sin(i * 2.4) * 0.3), 1 - e);
      const g = goals[step][i];
      tint[j] += (g.r - tint[j]) * k;
      tint[j + 1] += (g.g - tint[j + 1]) * k;
      tint[j + 2] += (g.b - tint[j + 2]) * k;
      c.fromArray(tint, j);
      let size =
        i === rayon ? 0.06 : used[i] === 2 ? 0.045 : step === 1 && used[i] === 1 ? 0.042 : 0.03 - shell[i] * 0.0015;
      if (step === 4)
        scanY.forEach((y, n) => {
          const near = 1 - Math.abs(now[j + 1] - y) / 0.14;
          if (near > 0) {
            c.lerp(scanTint[n], near);
            size *= 1 + near * 0.7;
          }
        });
      m4.makeScale(size * e, size * e, size * e).setPosition(v);
      dots.setMatrixAt(i, m4);
      dots.setColorAt(i, c);
      if (i === rayon) {
        glow.position.copy(v);
        glowSize = 0.42 * e;
      }
    }
    glow.scale.setScalar(glowSize * (1 + Math.sin(time * 2.4) * 0.1));
    if (dotsChange) {
      dots.instanceMatrix.needsUpdate = true;
      dots.instanceColor!.needsUpdate = true;
    }
    lines.forEach((l, n) => {
      const mat = l.o.material as THREE.LineBasicMaterial,
        want = lineLook[step][n] * (move > 0.75 ? 1 : 0) * (p > 0.95 ? 1 : 0);
      mat.opacity += (want - mat.opacity) * k * 1.2;
      l.o.visible = mat.opacity > 0.01;
      if (!l.o.visible || !l.stale) return;
      l.stale = moving;
      const a = l.g.attributes.position.array as Float32Array;
      l.list.forEach(([x, y], q) => {
        a.set(now.subarray(x * 3, x * 3 + 3), q * 6);
        a.set(now.subarray(y * 3, y * 3 + 3), q * 6 + 3);
      });
      l.g.attributes.position.needsUpdate = true;
    });
    scans.forEach((s, n) => {
      const y = scanY[n],
        mat = s.material as THREE.MeshBasicMaterial;
      s.position.y = y;
      s.scale.setScalar(Math.sqrt(Math.max(0.01, 1.92 ** 2 - y * y)));
      mat.opacity += ((step === 4 && move > 0.8 ? clamp((1.9 - Math.abs(y)) * 4) : 0) - mat.opacity) * k;
      s.visible = mat.opacity > 0.01;
    });
    renderer.render(scene, camera);
    v.copy(glow.position);
    cloud.localToWorld(v).project(camera);
    tag.style.transform = `translate(${((v.x + 1) / 2) * canvas.clientWidth + 14}px,${((1 - v.y) / 2) * canvas.clientHeight - 34}px)`;
    tag.style.opacity = String(part(p, 0.9, 1));
  };
  const frame = (n: number) => {
    id = 0;
    const dt = Math.min(0.05, last ? (n - last) / 1000 : 0.016);
    last = n;
    time += dt;
    spinAuto += dt * (down ? 0 : 0.16);
    p = target > p ? Math.min(1, p + dt / 2) : Math.max(target, p - dt / 1.2);
    if (p > 0.6 || target === 0) move = Math.min(1, move + dt / 1.5);
    draw(dt);
    if (p === 0 && target === 0) {
      done?.();
      return;
    }
    wake();
  };
  const wake = () => {
    if (!id && !gone && seen) id = requestAnimationFrame(frame);
  };
  const size = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    draw(0);
  };
  const drag = { x: 0, y: 0 };
  let down: { x: number; y: number; dx: number; dy: number } | undefined;
  canvas.style.cursor = 'grab';
  canvas.onpointerdown = (e) => {
    down = { x: e.clientX, y: e.clientY, dx: drag.x, dy: drag.y };
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  };
  canvas.onpointermove = (e) => {
    if (down) {
      drag.x = down.dx + (e.clientX - down.x) * 0.007;
      drag.y = THREE.MathUtils.clamp(down.dy + (e.clientY - down.y) * 0.005, -0.8, 0.8);
    }
  };
  canvas.onpointerup = canvas.onpointercancel = () => {
    down = undefined;
    canvas.style.cursor = 'grab';
  };
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    last = 0;
    if (seen) wake();
  });
  io.observe(canvas);
  const lost = (e: Event) => {
    e.preventDefault();
    onLost();
  };
  canvas.addEventListener('webglcontextlost', lost);
  size();
  wake();
  return {
    select(i) {
      if (i === step) return;
      from.set(now);
      if (!(step >= 3 && i >= 3)) move = 0;
      if (step < 3 && i >= 3) spinAuto = 0;
      step = i;
      calm = 0;
      wake();
    },
    close(cb) {
      target = 0;
      done = cb;
      seen = true;
      wake();
    },
    dispose() {
      gone = true;
      cancelAnimationFrame(id);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('webglcontextlost', lost);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments || o instanceof THREE.Sprite) {
          o.geometry.dispose();
          (o.material as THREE.MeshBasicMaterial).map?.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      dots.dispose();
      renderer.dispose();
    },
  };
}
