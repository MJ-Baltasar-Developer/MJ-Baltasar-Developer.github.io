import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { SiteContent } from '../content';
import type { ViewportCapabilities } from '../hooks/useViewportCapabilities';
import { CrtTv } from './CrtTv';
import { ExternalLinkIcon, GitHubIcon, MailIcon } from './Icons';
import './ExplodedHero.css';

export interface Hero3DCanvasState {
  activeSlotId: number | null;
  convergeProgress: number;
  pointer: { x: number; y: number };
}

export interface ExplodedHeroProps {
  content: SiteContent;
  capabilities: ViewportCapabilities;
  activeSlotId: number | null;
  onHoverSlot: (id: number | null) => void;
  onSelectSlot: (slug: string) => void;
  render3DCanvas?: (state: Hero3DCanvasState) => ReactNode;
}

interface ChannelPosition {
  leftPct: number;
  topPct: number;
  rotY: number;
  rotX: number;
  beamPath: string;
}

const CHANNEL_POSITIONS: readonly ChannelPosition[] = [
  {
    leftPct: 1.2,
    topPct: 5.5,
    rotY: 14,
    rotX: -6,
    beamPath: 'M 245 105 C 360 105, 420 190, 560 225',
  },
  {
    leftPct: 76.2,
    topPct: 5.5,
    rotY: -14,
    rotX: -6,
    beamPath: 'M 875 105 C 760 105, 700 190, 560 225',
  },
  {
    leftPct: 1.2,
    topPct: 63.5,
    rotY: 14,
    rotX: 6,
    beamPath: 'M 245 385 C 360 385, 420 295, 560 265',
  },
  {
    leftPct: 76.2,
    topPct: 63.5,
    rotY: -14,
    rotX: 6,
    beamPath: 'M 875 385 C 760 385, 700 295, 560 265',
  },
];

const CENTER_LEFT_PCT = 39;
const CENTER_TOP_PCT = 38;

export function ExplodedHero({
  content,
  capabilities,
  activeSlotId,
  onHoverSlot,
  onSelectSlot,
  render3DCanvas,
}: ExplodedHeroProps) {
  const { enable3D } = capabilities;
  const heroRef = useRef<HTMLElement | null>(null);

  const [convergeProgress, setConvergeProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isLoadingIn, setIsLoadingIn] = useState(enable3D);

  // 3D load-in entrance animation on initial mount (desktop + motion only)
  useEffect(() => {
    if (!enable3D) {
      setIsLoadingIn(false);
      return;
    }
    setIsLoadingIn(true);
    const timer = window.setTimeout(() => {
      setIsLoadingIn(false);
    }, 110);
    return () => window.clearTimeout(timer);
  }, [enable3D]);

  // Scroll-driven convergence of floating channels into the CRT TV
  useEffect(() => {
    if (!enable3D) {
      setConvergeProgress(0);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = Math.max(260, rect.height * 0.62);
      const next = Math.min(1, Math.max(0, -rect.top / travel));
      setConvergeProgress(next);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enable3D]);

  const activeSlot =
    enable3D && activeSlotId !== null ? (content.slots[activeSlotId] ?? null) : null;

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!enable3D) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  };

  const handlePointerLeave = () => {
    if (!enable3D) return;
    setPointer({ x: 0, y: 0 });
  };

  const tvStyle =
    enable3D && !isLoadingIn
      ? {
          transform: `translate(-50%, -50%) translateZ(40px) rotateY(${pointer.x * 14}deg) rotateX(${-pointer.y * 10}deg)`,
        }
      : undefined;

  const holoLeftStyle = {
    transform: `perspective(900px) translate(${pointer.x * -24}px, ${pointer.y * -16}px) rotateY(${14 + pointer.x * 8}deg) translateZ(-60px)`,
  };

  const holoRightStyle = {
    transform: `perspective(900px) translate(${pointer.x * -24}px, ${pointer.y * -16}px) rotateY(${-14 + pointer.x * 8}deg) translateZ(-60px)`,
  };

  return (
    <section
      ref={heroRef}
      className={`hero-stage${enable3D ? '' : ' hero-static'}`}
      aria-label="Broadcast introduction"
      onPointerMove={enable3D ? handlePointerMove : undefined}
      onPointerLeave={enable3D ? handlePointerLeave : undefined}
    >
      {enable3D && <div className="grid-floor" aria-hidden="true" />}

      {enable3D && content.holograms.enabled && (
        <div className="holo-layer" aria-hidden="true">
          <div className="holo-card holo-left" style={holoLeftStyle}>
            <img src={content.holograms.leftSrc} alt="" />
          </div>
          <div className="holo-card holo-right" style={holoRightStyle}>
            <img src={content.holograms.rightSrc} alt="" />
          </div>
        </div>
      )}

      <div
        className={`arena${enable3D && activeSlotId !== null ? ' has-hover' : ''}${enable3D && isLoadingIn ? ' loading-in' : ''}`}
      >
        {enable3D && (
          <svg
            className="beams-svg"
            viewBox="0 0 1120 490"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {CHANNEL_POSITIONS.map((pos, idx) => (
              <path
                key={idx}
                className={`beam-line${activeSlotId === idx ? ' lit' : ''}`}
                d={pos.beamPath}
                style={convergeProgress > 0.85 ? { opacity: 0 } : undefined}
              />
            ))}
          </svg>
        )}

        {enable3D && render3DCanvas && (
          <div className="hero-3d-canvas-layer" aria-hidden="true">
            {render3DCanvas({ activeSlotId, convergeProgress, pointer })}
          </div>
        )}

        <CrtTv
          kicker={content.kicker}
          name={content.name}
          title={content.title}
          activeSlot={activeSlot}
          activeSlotIndex={enable3D ? activeSlotId : null}
          isStatic={!enable3D}
          style={tvStyle}
        />

        {enable3D &&
          content.slots.map((slot, index) => {
            const pos = CHANNEL_POSITIONS[index] ?? CHANNEL_POSITIONS[0];
            const t = convergeProgress;
            const leftPct = pos.leftPct + (CENTER_LEFT_PCT - pos.leftPct) * t;
            const topPct = pos.topPct + (CENTER_TOP_PCT - pos.topPct) * t;
            const scale = 1 - t * 0.68;
            const opacity = t > 0.88 ? 0 : Math.max(0, 1 - t * 1.15);
            const isLit = activeSlotId === index;
            const isDimmed = activeSlotId !== null && !isLit;
            const effectiveOpacity = isDimmed ? opacity * 0.48 : opacity;
            const extraZ = isLit ? 65 : 22;
            const rotY = pos.rotY * (1 - t);
            const rotX = pos.rotX * (1 - t);

            return (
              <button
                key={slot.slug}
                type="button"
                className={`ch-node${isLit ? ' active-ch' : ''}`}
                aria-label={`${slot.channel} ${slot.time} — ${slot.name}: ${slot.shortSummary}`}
                aria-pressed={isLit}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  opacity: isLoadingIn ? undefined : effectiveOpacity,
                  pointerEvents: t > 0.7 ? 'none' : 'auto',
                  transform: isLoadingIn
                    ? undefined
                    : `translateZ(${extraZ}px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${isLit ? scale * 1.05 : scale})`,
                }}
                onMouseEnter={() => onHoverSlot(index)}
                onMouseLeave={() => onHoverSlot(null)}
                onFocus={() => onHoverSlot(index)}
                onBlur={() => onHoverSlot(null)}
                onClick={() => onSelectSlot(slot.slug)}
              >
                <span className="ch-top">
                  <span className="ch-badge">
                    {slot.channel} · {slot.time}
                  </span>
                  <span className="ch-sig">SIGNAL LIVE</span>
                </span>
                <span className="ch-title">{slot.name}</span>
                <span className="ch-summary">{slot.shortSummary}</span>
              </button>
            );
          })}
      </div>

      <div className="hero-footer">
        <p className="hero-pitch">{content.pitch}</p>
        <div className="pill-row">
          <span className="pill status">
            <span className="live-dot" aria-hidden="true" />
            OPEN TO POSITIONS
          </span>
          <a className="pill" href={content.links.email}>
            <MailIcon size={16} />
            <span>Email</span>
          </a>
          <a
            className="pill"
            href={content.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLinkIcon size={15} />
            <span>LinkedIn</span>
          </a>
          <a
            className="pill"
            href={content.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
