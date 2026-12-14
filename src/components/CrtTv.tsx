import type { CSSProperties } from 'react';
import type { ProjectSlot } from '../content';

export interface CrtTvProps {
  kicker: string;
  name: string;
  title: string;
  activeSlot: ProjectSlot | null;
  activeSlotIndex: number | null;
  isStatic?: boolean;
  style?: CSSProperties;
}

const KNOB_DEGREES = [35, 115, 205, 295] as const;

export function CrtTv({
  kicker,
  name,
  title,
  activeSlot,
  activeSlotIndex,
  isStatic = false,
  style,
}: CrtTvProps) {
  const channelKnobDeg =
    activeSlotIndex !== null && activeSlotIndex >= 0 && activeSlotIndex < KNOB_DEGREES.length
      ? KNOB_DEGREES[activeSlotIndex]
      : 0;
  const fineKnobDeg = activeSlotIndex !== null ? (activeSlotIndex + 1) * 26 : 0;

  return (
    <div
      className={`tv-center${isStatic ? ' tv-static' : ''}`}
      style={style}
    >
      <div className="tv-antenna" aria-hidden="true" />
      <div className="tv-cabinet">
        <div className="crt-screen">
          <div className="crt-burst" aria-hidden="true" />
          <div className="crt-inner" aria-live="polite">
            {activeSlot ? (
              <>
                <h1 className="sr-only">
                  {name} — {title}
                </h1>
                <div className="crt-kicker">
                  {activeSlot.channel} · {activeSlot.time} TUNED IN
                </div>
                <div className="crt-preview-shot">
                  <img
                    src={activeSlot.screenshotSrc}
                    alt={activeSlot.screenshotAlt}
                  />
                </div>
                <div className="crt-role">
                  {activeSlot.name} · {activeSlot.chips[0]}
                </div>
              </>
            ) : (
              <>
                <div className="crt-kicker">{kicker}</div>
                <h1 className="crt-name">{name}</h1>
                <div className="crt-role">{title}</div>
              </>
            )}
          </div>
        </div>
        <div className="tv-dials" aria-hidden="true">
          <div
            className="knob"
            style={{ transform: `rotate(${channelKnobDeg}deg)` }}
          />
          <div
            className="knob"
            style={{ transform: `rotate(${fineKnobDeg}deg)` }}
          />
          <div className="speaker" />
        </div>
      </div>
    </div>
  );
}
