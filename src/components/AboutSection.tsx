import { useState, type PointerEvent } from 'react';
import './Sections.css';

export interface AboutSectionProps {
  aiLine: string;
  enable3D: boolean;
}

export function AboutSection({ aiLine, enable3D }: AboutSectionProps) {
  const [tilt, setTilt] = useState<{ rx: number; ry: number } | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enable3D) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ ry: x * 6, rx: -y * 5 });
  };

  const handlePointerLeave = () => {
    if (!enable3D) return;
    setTilt(null);
  };

  const boxStyle =
    enable3D && tilt
      ? {
          transform: `perspective(900px) rotateY(${tilt.ry.toFixed(2)}deg) rotateX(${tilt.rx.toFixed(2)}deg) translateZ(10px)`,
        }
      : undefined;

  return (
    <section
      className="broadcast-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="section-inner">
        <p className="sec-kicker">BEHIND THE BROADCAST</p>
        <h2 className="sec-title" id="about-heading">
          AI HONESTY &amp; CRAFT
        </h2>

        <div
          className={`ai-box${enable3D ? ' interactive' : ' is-static'}`}
          style={boxStyle}
          onPointerMove={enable3D ? handlePointerMove : undefined}
          onPointerLeave={enable3D ? handlePointerLeave : undefined}
        >
          <p className="ai-line">{aiLine}</p>
        </div>
      </div>
    </section>
  );
}
