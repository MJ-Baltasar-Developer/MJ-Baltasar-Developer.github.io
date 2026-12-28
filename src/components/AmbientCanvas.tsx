// Animated backgrounds. Each one runs only while it is on screen.
// When motion is off, it draws a single still frame.
import { useEffect, useRef } from 'react';
import type { Project } from '../content';

export type Scene = 'rays' | 'orbits' | Project['slug'];
const R = (i: number, k = 1) => {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const wrap = (v: number, m: number) => ((v % m) + m) % m;
type Draw = (g: CanvasRenderingContext2D, w: number, h: number, t: number) => void;
const dot = (g: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
};

const draws: Record<Scene, Draw> = {
  rays: (g, w, h, t) => {
    const x = w * 0.7,
      y = h * 0.56,
      L = Math.hypot(w, h);
    g.fillStyle = 'rgba(255,255,255,.2)';
    for (let i = 0; i < 14; i++) {
      const a = t * 0.03 + (i * Math.PI) / 7;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L);
      g.lineTo(x + Math.cos(a + 0.2) * L, y + Math.sin(a + 0.2) * L);
      g.fill();
    }
    g.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const r = wrap(t * 26 + i * 190, 760);
      g.strokeStyle = `rgba(255,255,255,${0.6 * (1 - r / 760)})`;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.stroke();
    }
  },
  orbits: (g, w, h, t) => {
    const wide = w > 1000,
      col = Math.min(w, 1240),
      x = wide ? (w - col) / 2 + (col - 56) / 6 : w / 2,
      y = wide ? h * 0.56 : h - 300,
      S = wide ? 1 : 0.8;
    // drifting atomic stars, darker than the ground so the text above stays clear
    for (let i = 0; i < 16; i++) {
      const r = 14 + R(i) * 30,
        sx = wrap(R(i, 2) * w + t * (5 + R(i, 4) * 7), w + 120) - 60,
        sy = R(i, 3) * h + Math.sin(t * 0.3 + i) * 14;
      g.strokeStyle = g.fillStyle = 'rgba(6,46,58,.3)';
      g.lineWidth = 2;
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4 + t * 0.12 * (i % 2 ? 1 : -1),
          L = k % 2 ? r * 0.6 : r;
        g.beginPath();
        g.moveTo(sx, sy);
        g.lineTo(sx + Math.cos(a) * L, sy + Math.sin(a) * L);
        g.stroke();
        dot(g, sx + Math.cos(a) * L, sy + Math.sin(a) * L, k % 2 ? 2 : 3.5);
      }
    }
    const glow = g.createRadialGradient(x, y, 0, x, y, 420 * S);
    glow.addColorStop(0, 'rgba(159,211,224,.5)');
    glow.addColorStop(1, 'rgba(159,211,224,0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4 + t * 0.05,
        rx = (212 + i * 15) * S,
        ry = rx * 0.42;
      g.strokeStyle = 'rgba(200,236,244,.5)';
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(x, y, rx, ry, a, 0, 7);
      g.stroke();
      for (let k = 0; k < 2; k++) {
        const p = t * (0.5 + i * 0.09) * (i % 2 ? 1 : -1) + i + k * Math.PI,
          ex = Math.cos(p) * rx,
          ey = Math.sin(p) * ry;
        g.fillStyle = k ? '#ff9a5c' : '#e6f7fb';
        dot(g, x + ex * Math.cos(a) - ey * Math.sin(a), y + ex * Math.sin(a) + ey * Math.cos(a), 6);
      }
    }
  },
  pondo: (g, w, h, t) => {
    for (let b = 0; b < 4; b++) {
      const Y = (x: number) => h * (0.14 + b * 0.25) + Math.sin(x * 0.011 + t * (0.7 + b * 0.15) + b) * 26,
        c = b % 2 ? '251,191,36' : '72,220,164';
      g.strokeStyle = `rgba(${c},.5)`;
      g.lineWidth = 3;
      g.beginPath();
      for (let x = 0; x <= w; x += 8) g.lineTo(x, Y(x));
      g.stroke();
      g.fillStyle = `rgb(${c})`;
      for (let i = 0; i < 5; i++) {
        const x = wrap(i * (w / 5) + t * (22 + b * 6), w + 20) - 10;
        dot(g, x, Y(x), 7);
      }
    }
  },
  'moss-run': (g, w, h, t) => {
    ['#2c5b3c', '#24492f'].forEach((c, k) => {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(0, h);
      for (let x = 0; x <= w; x += 8)
        g.lineTo(x, h * (0.55 + k * 0.2) + Math.sin(x * 0.009 + t * (0.15 + k * 0.2) + k * 2) * 34);
      g.lineTo(w, h);
      g.fill();
    });
    for (let i = 0; i < 38; i++) {
      const s = 4 + R(i) * 7;
      g.fillStyle = s > 8 ? '#f4ca52' : '#95eb6b';
      g.globalAlpha = 0.75;
      g.fillRect(wrap(R(i, 2) * w - t * (24 + s * 7), w + 20) - 10, R(i, 3) * h, s, s);
    }
    g.globalAlpha = 1;
  },
  'kaioken-ag': (g, w, h, t) => {
    for (let i = 0; i < 60; i++) {
      const s = 2 + R(i) * 6,
        y = wrap(R(i, 2) * h - t * (28 + s * 12), h + 24) - 12;
      g.fillStyle = s > 5 ? '#ffd166' : '#ff7a4d';
      g.globalAlpha = 0.25 + 0.7 * (y / h > 0 ? y / h : 0);
      dot(g, R(i, 3) * w + Math.sin(t * 1.6 + i) * 12, y, s);
    }
    g.globalAlpha = 1;
  },
  brannygoose: (g, w, h, t) => {
    g.strokeStyle = 'rgba(120,196,250,.22)';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = 0; x < w; x += 44) {
      g.moveTo(x, 0);
      g.lineTo(x, h);
    }
    for (let y = 0; y < h; y += 44) {
      g.moveTo(0, y);
      g.lineTo(w, y);
    }
    g.stroke();
    for (let i = 0; i < 12; i++) {
      const v = i % 2,
        n = Math.floor((R(i) * (v ? w : h)) / 44) * 44,
        p = wrap(R(i, 2) * 900 + t * (40 + R(i, 3) * 50), (v ? h : w) + 80) - 40;
      g.fillStyle = i % 3 ? '#78c4fa' : '#ff7a59';
      if (v) g.fillRect(n - 2, p, 4, 34);
      else g.fillRect(p, n - 2, 34, 4);
    }
  },
  dagui: (g, w, h, t) => {
    const r = Math.min(w, h) * 0.62,
      P = Array.from({ length: 90 }, (_, i) => {
        const y = 1 - (2 * (i + 0.5)) / 90,
          a = i * 2.39996 + t * 0.12,
          q = Math.sqrt(1 - y * y);
        return [w / 2 + Math.cos(a) * q * r, h / 2 + y * r, Math.sin(a) * q];
      });
    P.forEach((a, i) => {
      for (let j = i + 1; j < 90; j++) {
        const b = P[j],
          d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (d < r * 0.28 && a[2] * b[2] > 0) {
          g.strokeStyle = `rgba(75,232,255,${0.12 + (a[2] + 1) * 0.16})`;
          g.beginPath();
          g.moveTo(a[0], a[1]);
          g.lineTo(b[0], b[1]);
          g.stroke();
        }
      }
      g.fillStyle = `rgba(120,240,255,${0.35 + (a[2] + 1) * 0.32})`;
      dot(g, a[0], a[1], 2 + (a[2] + 1) * 1.6);
    });
  },
  roxas: (g, w, h, t) => {
    // sunset over the bay, with parol stars drifting up
    const sun = h * 0.5;
    g.fillStyle = 'rgba(255,226,140,.55)';
    dot(g, w * 0.72, sun, h * 0.3);
    g.fillStyle = '#2b4a63';
    g.fillRect(0, sun, w, h - sun);
    for (let i = 0; i < 26; i++) {
      const y = sun + 8 + R(i) * (h - sun),
        L = 30 + R(i, 2) * 80;
      g.fillStyle = 'rgba(255,196,110,.5)';
      g.fillRect(wrap(R(i, 3) * w + t * (6 + R(i, 4) * 10), w + L) - L, y, L, 3);
    }
    for (let i = 0; i < 12; i++) {
      const r = 8 + R(i, 5) * 12,
        x = R(i, 6) * w + Math.sin(t * 0.6 + i) * 14,
        y = wrap(R(i, 7) * h - t * (10 + r), h + 60) - 30;
      g.fillStyle = ['#ffd35c', '#ff7566', '#62d9a8'][i % 3];
      g.beginPath();
      for (let k = 0; k < 10; k++) {
        const q = (k * Math.PI) / 5 - Math.PI / 2,
          d = k % 2 ? r * 0.42 : r;
        g.lineTo(x + Math.cos(q) * d, y + Math.sin(q) * d);
      }
      g.fill();
    }
  },
};

export function AmbientCanvas({ scene, moving }: { scene: Scene; moving: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const clock = useRef(6);
  useEffect(() => {
    const c = ref.current!,
      g = c.getContext('2d');
    if (!g) return;
    let id = 0,
      last = 0,
      seen = false;
    const paint = () => {
      const d = Math.min(devicePixelRatio, 1.5),
        w = c.clientWidth,
        h = c.clientHeight;
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, w, h);
      draws[scene](g, w, h, clock.current);
    };
    const size = () => {
      const d = Math.min(devicePixelRatio, 1.5);
      c.width = c.clientWidth * d;
      c.height = c.clientHeight * d;
      paint();
    };
    const loop = (n: number) => {
      if (last) clock.current += Math.min(n - last, 50) / 1000;
      last = n;
      paint();
      id = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(size);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting;
      cancelAnimationFrame(id);
      last = 0;
      if (seen && moving) id = requestAnimationFrame(loop);
    });
    io.observe(c);
    return () => {
      cancelAnimationFrame(id);
      ro.disconnect();
      io.disconnect();
    };
  }, [scene, moving]);
  return <canvas ref={ref} className="ambient" aria-hidden="true" />;
}
