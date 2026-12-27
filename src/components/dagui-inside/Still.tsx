// The same real packages as one still picture per step, for phones and reduced motion.
import { useEffect, useRef } from 'react';
import { colours, edges, formations, needsRayon, rayon, rayonNeeds, used } from './formations';
import { checks } from './steps';
export default function Still({ step }: { step: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    if (!c.getContext('2d')) return;
    const paint = () => {
      const g = c.getContext('2d'),
        d = Math.min(devicePixelRatio, 2),
        w = c.clientWidth,
        h = c.clientHeight;
      if (!g || !w) return;
      c.width = w * d;
      c.height = h * d;
      g.scale(d, d);
      const s = Math.min(w / 4.5, h / 4.2),
        pitch = step === 2 ? 0.26 : step >= 3 ? 0.2 : 0,
        cs = Math.cos(pitch),
        sn = Math.sin(pitch);
      const P = formations[step].map(([x, y, z]) => ({
        x: w / 2 + x * s,
        y: h / 2 - (y * cs - z * sn) * s,
        z: y * sn + z * cs,
      }));
      const line = (a: number, b: number, colour: string, width: number) => {
        g.strokeStyle = colour;
        g.lineWidth = width;
        g.beginPath();
        g.moveTo(P[a].x, P[a].y);
        g.lineTo(P[b].x, P[b].y);
        g.stroke();
      };
      if (step >= 3) edges.forEach(([a, b]) => line(a, b, 'rgba(70,150,200,.13)', 0.7));
      if (step === 1)
        edges.forEach(([a, b]) => {
          if (used[a] === 2 && used[b] === 1) line(a, b, 'rgba(75,224,143,.4)', 1);
        });
      if (step === 1 || step === 3)
        edges.forEach(([a, b]) => {
          if (b === rayon && needsRayon.has(a)) line(a, b, '#ffc53d', 2);
          else if (step === 3 && (a === rayon || (rayonNeeds.has(a) && rayonNeeds.has(b)))) line(a, b, '#35e0f5', 1.6);
        });
      P.map((q, i) => ({ ...q, i }))
        .sort((a, b) => a.z - b.z)
        .forEach(({ x, y, i }) => {
          g.fillStyle = `#${colours[step][i].toString(16).padStart(6, '0')}`;
          g.beginPath();
          g.arc(x, y, i === rayon ? 5.5 : used[i] === 2 ? 4 : step === 1 && used[i] === 1 ? 3.5 : 2, 0, 7);
          g.fill();
        });
      if (step === 4)
        checks.forEach(({ colour }, n) => {
          const y = 1.2 - n * 0.8,
            rad = Math.sqrt(1.92 ** 2 - y * y) * s;
          g.strokeStyle = `#${colour.toString(16)}`;
          g.lineWidth = 3;
          g.beginPath();
          g.ellipse(w / 2, h / 2 - y * cs * s, rad, rad * sn, 0, 0, 7);
          g.stroke();
        });
      const q = P[rayon];
      g.strokeStyle = 'rgba(255,197,61,.6)';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(q.x, q.y, 10, 0, 7);
      g.stroke();
      g.font = '600 14px "Hanken Grotesk",sans-serif';
      const tw = g.measureText('rayon').width;
      const tx = Math.min(q.x + 14, w - tw - 20);
      g.fillStyle = '#ffc53d';
      g.fillRect(tx, q.y - 32, tw + 14, 23);
      g.fillStyle = '#14231e';
      g.fillText('rayon', tx + 7, q.y - 15.5);
    };
    const ro = new ResizeObserver(paint);
    ro.observe(c);
    return () => ro.disconnect();
  }, [step]);
  return <canvas ref={ref} className="stage3d" aria-hidden="true" />;
}
