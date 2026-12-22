import { useEffect, useRef } from 'react';
import type { ChannelAmbientMode } from '../content';

export interface CrtAmbientCanvasProps {
  isOn: boolean;
  isSwitching: boolean;
  ambientMode: ChannelAmbientMode;
  isStatic: boolean;
}

interface DaguiNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

interface MossParticle {
  x: number;
  y: number;
  speed: number;
  size: number;
}

interface KaiokenSpark {
  x: number;
  y: number;
  vy: number;
  size: number;
  alpha: number;
}

const AMBIENT_W = 640;
const AMBIENT_H = 380;
const STATIC_W = 240;
const STATIC_H = 150;

export function CrtAmbientCanvas({
  isOn,
  isSwitching,
  ambientMode,
  isStatic,
}: CrtAmbientCanvasProps) {
  const ambientRef = useRef<HTMLCanvasElement | null>(null);
  const staticRef = useRef<HTMLCanvasElement | null>(null);

  const stateRef = useRef({ isOn, isSwitching, ambientMode });
  useEffect(() => {
    stateRef.current = { isOn, isSwitching, ambientMode };
  }, [isOn, isSwitching, ambientMode]);

  useEffect(() => {
    if (isStatic || !isOn) return;

    const ambientCanvas = ambientRef.current;
    const staticCanvas = staticRef.current;
    if (!ambientCanvas || !staticCanvas) return;

    const aCtx = ambientCanvas.getContext('2d');
    const sCtx = staticCanvas.getContext('2d');
    if (
      !aCtx ||
      !sCtx ||
      typeof aCtx.clearRect !== 'function' ||
      typeof sCtx.createImageData !== 'function'
    ) {
      return;
    }

    ambientCanvas.width = AMBIENT_W;
    ambientCanvas.height = AMBIENT_H;
    staticCanvas.width = STATIC_W;
    staticCanvas.height = STATIC_H;

    const sImg = sCtx.createImageData(STATIC_W, STATIC_H);

    const daguiNodes: DaguiNode[] = Array.from({ length: 26 }, () => ({
      x: Math.random() * AMBIENT_W,
      y: Math.random() * AMBIENT_H,
      vx: (Math.random() - 0.5) * 0.72,
      vy: (Math.random() - 0.5) * 0.72,
      r: 2 + Math.random() * 2.5,
    }));

    const mossParticles: MossParticle[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * AMBIENT_W,
      y: Math.random() * AMBIENT_H,
      speed: 1.5 + Math.random() * 2.4,
      size: 3 + Math.random() * 5,
    }));

    const kaiokenSparks: KaiokenSpark[] = Array.from({ length: 44 }, () => ({
      x: Math.random() * AMBIENT_W,
      y: Math.random() * AMBIENT_H,
      vy: -(1.3 + Math.random() * 2.8),
      size: 2 + Math.random() * 4,
      alpha: 0.35 + Math.random() * 0.6,
    }));

    let rafId = 0;

    const draw = (ts: number) => {
      rafId = window.requestAnimationFrame(draw);
      const { isOn: onNow, isSwitching: switchingNow, ambientMode: mode } = stateRef.current;
      if (!onNow) return;

      const t = ts * 0.001;

      if (mode === 'home' || switchingNow) {
        const d = sImg.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          d[i] = v;
          d[i + 1] = Math.min(255, v + 12);
          d[i + 2] = Math.min(255, v + 22);
          d[i + 3] = 255;
        }
        sCtx.putImageData(sImg, 0, 0);
      }

      aCtx.clearRect(0, 0, AMBIENT_W, AMBIENT_H);

      if (mode === 'home') {
        aCtx.save();
        aCtx.translate(AMBIENT_W / 2, AMBIENT_H / 2);
        aCtx.rotate(t * 0.14);
        for (let i = 0; i < 16; i++) {
          aCtx.rotate((Math.PI * 2) / 16);
          aCtx.fillStyle = 'rgba(243, 231, 207, 0.06)';
          aCtx.beginPath();
          aCtx.moveTo(0, 0);
          aCtx.lineTo(-14, -360);
          aCtx.lineTo(14, -360);
          aCtx.closePath();
          aCtx.fill();
        }
        aCtx.restore();
      } else if (mode === 'cv') {
        aCtx.strokeStyle = 'rgba(159, 211, 224, 0.16)';
        aCtx.lineWidth = 1.5;
        for (let i = 0; i < 3; i++) {
          const r = ((t * 42 + i * 110) % 330) + 20;
          aCtx.beginPath();
          aCtx.arc(AMBIENT_W / 2, AMBIENT_H / 2, r, 0, Math.PI * 2);
          aCtx.stroke();
        }
        aCtx.strokeStyle = 'rgba(224, 178, 60, 0.22)';
        aCtx.beginPath();
        for (let x = 0; x <= AMBIENT_W; x += 8) {
          const y =
            AMBIENT_H / 2 +
            Math.sin(x * 0.025 + t * 2.8) * 24 +
            Math.cos(x * 0.01 - t) * 10;
          if (x === 0) aCtx.moveTo(x, y);
          else aCtx.lineTo(x, y);
        }
        aCtx.stroke();
      } else if (mode === 'dagui') {
        for (const n of daguiNodes) {
          n.x = (n.x + n.vx + AMBIENT_W) % AMBIENT_W;
          n.y = (n.y + n.vy + AMBIENT_H) % AMBIENT_H;
        }
        for (let i = 0; i < daguiNodes.length; i++) {
          for (let j = i + 1; j < daguiNodes.length; j++) {
            const dx = daguiNodes[i].x - daguiNodes[j].x;
            const dy = daguiNodes[i].y - daguiNodes[j].y;
            const dist = Math.hypot(dx, dy);
            if (dist < 118) {
              aCtx.strokeStyle = `rgba(75, 232, 255, ${(1 - dist / 118) * 0.36})`;
              aCtx.lineWidth = 1;
              aCtx.beginPath();
              aCtx.moveTo(daguiNodes[i].x, daguiNodes[i].y);
              aCtx.lineTo(daguiNodes[j].x, daguiNodes[j].y);
              aCtx.stroke();
            }
          }
          aCtx.fillStyle = 'rgba(75, 232, 255, 0.68)';
          aCtx.beginPath();
          aCtx.arc(daguiNodes[i].x, daguiNodes[i].y, daguiNodes[i].r, 0, Math.PI * 2);
          aCtx.fill();
        }
      } else if (mode === 'agentcompgui') {
        for (let i = 0; i < 16; i++) {
          const y = ((i * 26 + t * 22) % 416) - 20;
          const wA = 42 + (Math.sin(i * 2.1 + t * 1.4) + 1) * 74;
          const wB = 42 + (Math.cos(i * 1.7 + t * 1.8) + 1) * 74;
          aCtx.fillStyle = 'rgba(75, 230, 160, 0.14)';
          aCtx.fillRect(28, y, wA, 10);
          aCtx.fillStyle = 'rgba(242, 184, 75, 0.14)';
          aCtx.fillRect(340, y, wB, 10);
        }
      } else if (mode === 'moss-run') {
        for (const p of mossParticles) {
          p.x -= p.speed;
          if (p.x < -10) {
            p.x = AMBIENT_W + 10;
            p.y = Math.random() * AMBIENT_H;
          }
          aCtx.fillStyle =
            p.size > 6 ? 'rgba(244, 202, 82, 0.28)' : 'rgba(149, 235, 107, 0.34)';
          aCtx.fillRect(p.x, p.y, p.size, p.size);
        }
        aCtx.fillStyle = 'rgba(149, 235, 107, 0.24)';
        for (let i = 0; i < 12; i++) {
          const gx = (((i * 64 - t * 120) % 768) + 768) % 768 - 64;
          aCtx.fillRect(gx, 344, 34, 4);
        }
      } else if (mode === 'kaioken-ag') {
        for (const sp of kaiokenSparks) {
          sp.y += sp.vy;
          sp.x += Math.sin(t * 4 + sp.y * 0.04) * 0.65;
          if (sp.y < -12) {
            sp.y = AMBIENT_H + 12;
            sp.x = Math.random() * AMBIENT_W;
          }
          aCtx.fillStyle =
            sp.size > 4.2
              ? `rgba(255, 209, 102, ${sp.alpha * 0.58})`
              : `rgba(255, 92, 64, ${sp.alpha * 0.58})`;
          aCtx.beginPath();
          aCtx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          aCtx.fill();
        }
      } else if (mode === 'pondo') {
        for (let band = 0; band < 3; band++) {
          aCtx.strokeStyle =
            band === 1 ? 'rgba(251, 191, 36, 0.22)' : 'rgba(52, 211, 153, 0.24)';
          aCtx.lineWidth = 2.5;
          aCtx.beginPath();
          for (let x = 0; x <= AMBIENT_W; x += 10) {
            const y =
              90 +
              band * 95 +
              Math.sin(x * 0.014 + t * (1.2 + band * 0.3) + band) * 26;
            if (x === 0) aCtx.moveTo(x, y);
            else aCtx.lineTo(x, y);
          }
          aCtx.stroke();
        }
        for (let i = 0; i < 14; i++) {
          const cx = ((i * 54 + t * 34) % (AMBIENT_W + 40)) - 20;
          const cy = 90 + (i % 3) * 95 + Math.sin(cx * 0.014 + t * 1.5 + (i % 3)) * 26;
          aCtx.fillStyle =
            i % 2 === 0 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(52, 211, 153, 0.55)';
          aCtx.beginPath();
          aCtx.arc(cx, cy, 4, 0, Math.PI * 2);
          aCtx.fill();
        }
      } else if (mode === 'brannygoose') {
        aCtx.strokeStyle = 'rgba(86, 180, 245, 0.14)';
        aCtx.lineWidth = 1;
        for (let x = 0; x <= AMBIENT_W; x += 40) {
          aCtx.beginPath();
          aCtx.moveTo(x, 0);
          aCtx.lineTo(x, AMBIENT_H);
          aCtx.stroke();
        }
        for (let y = 0; y <= AMBIENT_H; y += 40) {
          aCtx.beginPath();
          aCtx.moveTo(0, y);
          aCtx.lineTo(AMBIENT_W, y);
          aCtx.stroke();
        }
        const sweepY = ((t * 58) % (AMBIENT_H + 60)) - 30;
        aCtx.fillStyle = 'rgba(255, 122, 89, 0.14)';
        aCtx.fillRect(0, sweepY, AMBIENT_W, 18);
        aCtx.fillStyle = 'rgba(245, 183, 0, 0.42)';
        for (let i = 0; i < 8; i++) {
          const px = 40 + ((i * 80) % (AMBIENT_W - 80));
          const py = 40 + ((i * 45 + Math.floor(t * 2) * 40) % (AMBIENT_H - 80));
          aCtx.fillRect(px - 2, py - 2, 5, 5);
        }
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isStatic, isOn]);

  if (isStatic) return null;

  return (
    <>
      <canvas ref={ambientRef} className="crt-ambient-canvas" aria-hidden="true" />
      <canvas ref={staticRef} className="crt-static-canvas" aria-hidden="true" />
    </>
  );
}
