// Pondo as a tablet that tips back and separates into five boards.
// Three.js is large, so this file is imported only when a visitor opens the view.
// It draws only while something moves.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const W = 3.2,
  D = 2,
  GAP = 0.88,
  THICK = 0.09;
export interface PondoScene {
  select(i: number): void;
  close(done: () => void): void;
  dispose(): void;
}
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const part = (p: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (p - a) / (b - a))));

export async function createScene(
  canvas: HTMLCanvasElement,
  tags: HTMLElement[],
  onPick: (i: number) => void,
  onLost: () => void,
): Promise<PondoScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const load = (src: string) => new THREE.TextureLoader().loadAsync(src);
  const [shot, phoneShot] = await Promise.all([
    load('./screenshots/pondo.webp'),
    load('./screenshots/pondo-phone.webp'),
  ]).catch((error) => {
    renderer.dispose();
    throw error;
  });
  shot.colorSpace = THREE.SRGBColorSpace;
  shot.anisotropy = 8;
  await document.fonts.load('600 80px "Hanken Grotesk"');

  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  const tilt = new THREE.Group(),
    spin = new THREE.Group();
  tilt.add(spin);
  scene.add(tilt);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x7fa898, 2.1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.position.set(-3, 7, 6);
  sun.castShadow = true;
  sun.shadow.intensity = 0.42;
  const fill = new THREE.DirectionalLight(0xffffff, 0.9);
  fill.position.set(1, 1, 8);
  scene.add(fill);
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 9;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
  scene.add(sun);

  const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...extra });
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    return o;
  };
  const box = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, r = 0.03) =>
    mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, h / 2, w / 2, d / 2)), m, x, y, z);
  const print = (text: string, color: string, w: number, h: number) => {
    const c = document.createElement('canvas');
    c.width = w * 320;
    c.height = h * 320;
    const g = c.getContext('2d')!;
    g.fillStyle = color;
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    let s = c.height * 0.82;
    do {
      g.font = `600 ${s}px "Hanken Grotesk", sans-serif`;
      s -= 4;
    } while (g.measureText(text).width > c.width * 0.98 && s > 10);
    g.fillText(text, c.width / 2, c.height / 2);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const o = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }),
    );
    return o;
  };
  const flat = (o: THREE.Object3D, x: number, z: number, y = THICK / 2 + 0.006) => {
    o.rotation.x = -Math.PI / 2;
    o.position.set(x, y, z);
    return o;
  };
  const picture = (w: number, h: number) =>
    new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: shot, toneMapped: false }));

  const gold = mat(0xf2b632, { metalness: 0, roughness: 0.4, emissive: 0x7a4c00, emissiveIntensity: 0.55 }),
    white = mat(0xf7faf8),
    dark = mat(0x14231e),
    top = THICK / 2;
  const boards = [0x14231e, 0x1c8a5e, 0x2f78c4, 0xf0c14b, 0xe9f1ed].map((color, i) => {
    const g = new THREE.Group();
    g.add(box(W, THICK, D, mat(color), 0, 0, 0, 0.045));
    g.userData.i = i;
    spin.add(g);
    return g;
  });
  // 1 Screens
  boards[0].add(flat(picture(W - 0.12, D - 0.12), 0, 0));
  // 2 Money rules: coins become a whole number
  boards[1].add(flat(print('250.50 → 25050', '#ffffff', 2.7, 0.42), 0, 0.62));
  [
    [-1.05, 3],
    [-0.45, 5],
    [0.15, 7],
    [0.75, 4],
    [1.2, 2],
  ].forEach(([x, n]) => {
    for (let k = 0; k < n; k++)
      boards[1].add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 40), gold, x, top + 0.028 + k * 0.057, -0.35));
  });
  // 3 Storage: database drums
  boards[2].add(flat(print('IndexedDB', '#ffffff', 1.9, 0.42), 0, 0.62));
  [-0.95, 0, 0.95].forEach((x) => {
    for (let k = 0; k < 3; k++)
      boards[2].add(
        mesh(
          new THREE.CylinderGeometry(0.34, 0.34, 0.13, 48),
          k % 2 ? mat(0xbfdcf7) : white,
          x,
          top + 0.07 + k * 0.15,
          -0.3,
        ),
      );
  });
  // 4 Offline copy: the page and its saved copy
  boards[3].add(flat(print('Saved for offline', '#2b2003', 2.3, 0.4), 0, 0.64));
  for (let k = 0; k < 4; k++) {
    boards[3].add(box(1.3, 0.035, 0.84, white, -0.2 + k * 0.1, top + 0.03 + k * 0.085, -0.28 - k * 0.03));
  }
  boards[3].add(flat(picture(1.2, 0.75), 0.1, -0.37, top + 0.309));
  // 5 Three ways to run: browser window, Windows laptop, Android phone
  const standing = (w: number, h: number, x: number, z: number) => {
    const g = new THREE.Group();
    g.add(box(w, h, 0.05, dark, 0, h / 2, 0));
    const p = picture(w - 0.07, h - 0.07);
    p.position.set(0, h / 2, 0.028);
    g.add(p);
    g.position.set(x, top, z);
    g.rotation.x = -0.22;
    return g;
  };
  boards[4].add(
    standing(0.86, 0.56, -1, -0.35),
    standing(0.86, 0.56, 0.08, -0.45),
    box(0.86, 0.04, 0.42, mat(0xb8c4bf), 0.08, top + 0.02, -0.2),
  );
  const phone = new THREE.Group();
  phone.add(box(0.34, 0.64, 0.05, dark, 0, 0.32, 0));
  phoneShot.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.29, 0.59),
    new THREE.MeshBasicMaterial({ map: phoneShot, toneMapped: false }),
  );
  face.position.set(0, 0.32, 0.028);
  phone.add(face);
  phone.position.set(1.05, top, -0.35);
  phone.rotation.x = -0.22;
  boards[4].add(phone);
  [
    ['Web', -1],
    ['Windows', 0.08],
    ['Android', 1.05],
  ].forEach(([t, x]) => boards[4].add(flat(print(t as string, '#14231e', 0.86, 0.26), x as number, 0.58)));
  // The entry
  const coin = new THREE.Group();
  const disc = mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.07, 48), gold);
  disc.rotation.x = Math.PI / 2;
  coin.add(disc);
  const sign = print('₱', '#5a3c00', 0.36, 0.36);
  sign.position.z = 0.038;
  coin.add(sign);
  const back = sign.clone();
  back.rotation.y = Math.PI;
  back.position.z = -0.038;
  coin.add(back);
  spin.add(coin);

  let p = 0,
    target = 1,
    picked = 0,
    yaw = -0.5,
    pitch = 0.56,
    last = 0,
    id = 0,
    gone = false,
    whenClosed: (() => void) | undefined,
    coinT = 1,
    from = 0;
  const slide = boards.map(() => 0),
    shade = boards.map(() => 1),
    home = new THREE.Vector3(),
    a = new THREE.Vector3();
  const baseColours = boards.map((b) => {
    const list: { m: THREE.MeshStandardMaterial | THREE.MeshBasicMaterial; c: THREE.Color }[] = [];
    b.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.material = o.material.clone();
        list.push({ m: o.material, c: o.material.color.clone() });
      }
    });
    return list;
  });
  // Boards above the picked one lift, so its contents can be seen.
  const yOf = (i: number, s: number) => {
    let lift = 0;
    slide.forEach((v, j) => {
      if (j) lift += (j > i ? 0.33 : -0.27) * v;
    });
    return (2 - i) * (THICK * 1.02 + (GAP - THICK) * s) + lift * s;
  };

  const draw = () => {
    const s = part(p, 0.35, 1),
      r = part(p, 0, 0.65);
    tilt.position.set(0.32 * r, 0.1 * r, 0);
    tilt.rotation.x = THREE.MathUtils.lerp(Math.PI / 2, pitch, r);
    spin.rotation.y = yaw * r;
    boards.forEach((b, i) => {
      b.position.set(0, yOf(i, s), slide[i] * 0.6 * s);
      b.children.forEach((o, n) => {
        if (n && i) {
          o.visible = s > 0.02;
          o.scale.setScalar(Math.min(1, 0.02 + s * 1.6));
        }
      });
      const k = 1 - (1 - shade[i]) * s;
      baseColours[i].forEach(({ m, c }) => m.color.copy(c).multiplyScalar(k));
    });
    const aspect = canvas.clientWidth / canvas.clientHeight,
      half = Math.tan(THREE.MathUtils.degToRad(13));
    const far = Math.max(6 / (2 * half), 5.6 / (2 * half * aspect)),
      near = Math.max(W / 0.86 / (2 * half * aspect), D / 0.86 / (2 * half)) + THICK * 2.5;
    camera.position.set(0, 0, THREE.MathUtils.lerp(near, far, r));
    camera.updateProjectionMatrix();
    coin.visible = s > 0.6;
    const t = ease(coinT),
      y0 = yOf(from, s),
      y1 = yOf(picked, s);
    home.set(
      W / 2 + 0.36 + Math.sin(t * Math.PI) * 0.25,
      THREE.MathUtils.lerp(y0, y1, t) + 0.12,
      0.62 + THREE.MathUtils.lerp(from === picked ? 1 : 0.6, 1, t) * 0.5,
    );
    coin.position.copy(home);
    coin.rotation.y = -spin.rotation.y + (1 - t) * Math.PI * 2;
    coin.scale.setScalar(Math.min(1, Math.max(0.01, (s - 0.6) / 0.4)));
    renderer.render(scene, camera);
    tags.forEach((tag, i) => {
      a.set(-W / 2, THICK, D / 2 + slide[i] * 0.6 * s).setY(yOf(i, s));
      spin.localToWorld(a).project(camera);
      tag.style.transform = `translate(${Math.max(tag.offsetWidth + 22, ((a.x + 1) / 2) * canvas.clientWidth)}px,${((1 - a.y) / 2) * canvas.clientHeight}px) translate(-100%,-50%)`;
      tag.style.opacity = String(part(p, 0.8, 1));
    });
  };
  const frame = (now: number) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    let busy = false;
    if (p !== target) {
      p = target > p ? Math.min(target, p + dt / 1.5) : Math.max(target, p - dt / 1);
      busy = true;
    }
    if (coinT < 1) {
      coinT = Math.min(1, coinT + dt / 0.8);
      busy = true;
    }
    boards.forEach((_, i) => {
      const x = i === picked ? 1 : 0,
        y = i === picked ? 1 : 0.8,
        k = 1 - Math.exp(-dt * 8);
      if (Math.abs(slide[i] - x) + Math.abs(shade[i] - y) > 0.002) {
        slide[i] += (x - slide[i]) * k;
        shade[i] += (y - shade[i]) * k;
        busy = true;
      }
    });
    draw();
    id = 0;
    if (p === 0 && target === 0 && whenClosed) {
      whenClosed();
      return;
    }
    if (busy) wake();
    else last = 0;
  };
  const wake = () => {
    if (!id && !gone) id = requestAnimationFrame(frame);
  };
  const size = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    draw();
  };
  const ro = new ResizeObserver(size);
  ro.observe(canvas);

  let down: { x: number; y: number; yaw: number; pitch: number; moved: boolean } | undefined;
  const ray = new THREE.Raycaster();
  const hit = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2),
      camera,
    );
    let o: THREE.Object3D | null = ray.intersectObjects(boards)[0]?.object ?? null;
    while (o && o.userData.i === undefined) o = o.parent;
    return o?.userData.i as number | undefined;
  };
  canvas.onpointerdown = (e) => {
    down = { x: e.clientX, y: e.clientY, yaw, pitch, moved: false };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!down) {
      canvas.style.cursor = hit(e) === undefined ? 'grab' : 'pointer';
      return;
    }
    const x = e.clientX - down.x,
      y = e.clientY - down.y;
    if (Math.hypot(x, y) > 5) down.moved = true;
    if (!down.moved) return;
    canvas.style.cursor = 'grabbing';
    yaw = THREE.MathUtils.clamp(down.yaw + x * 0.006, -1.1, 0.7);
    pitch = THREE.MathUtils.clamp(down.pitch + y * 0.004, 0.3, 0.95);
    wake();
  };
  canvas.onpointerup = (e) => {
    if (down && !down.moved) {
      const i = hit(e);
      if (i !== undefined) onPick(i);
    }
    down = undefined;
  };
  canvas.onpointercancel = () => {
    down = undefined;
  };
  const lost = (e: Event) => {
    e.preventDefault();
    onLost();
  };
  canvas.addEventListener('webglcontextlost', lost);
  size();
  wake();
  return {
    select(i) {
      if (i === picked) return;
      from = picked;
      picked = i;
      coinT = 0;
      wake();
    },
    close(done) {
      target = 0;
      whenClosed = done;
      wake();
    },
    dispose() {
      gone = true;
      canvas.removeEventListener('webglcontextlost', lost);
      cancelAnimationFrame(id);
      ro.disconnect();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.MeshBasicMaterial).map?.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
    },
  };
}
