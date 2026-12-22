import { useState, type FocusEvent, type PointerEvent } from 'react';
import type { ProjectSlot } from '../content';
import { ExternalLinkIcon, PlayIcon } from './Icons';
import './ProgrammeSection.css';

export interface ProgrammeSectionProps {
  slots: ProjectSlot[];
  enable3D: boolean;
  highlightedSlug?: string | null;
}

interface CardTilt {
  slug: string;
  rx: number;
  ry: number;
}

export function ProgrammeSection({
  slots,
  enable3D,
  highlightedSlug = null,
}: ProgrammeSectionProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [tilt, setTilt] = useState<CardTilt | null>(null);

  const handleCardPointerMove = (slug: string, event: PointerEvent<HTMLElement>) => {
    if (!enable3D) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ slug, ry: x * 12, rx: -y * 10 });
  };

  const handleCardLeave = (slug: string) => {
    if (!enable3D) return;
    setActiveSlug((curr) => (curr === slug ? null : curr));
    setTilt((curr) => (curr?.slug === slug ? null : curr));
  };

  const handleCardFocus = (slug: string) => {
    if (!enable3D) return;
    setActiveSlug(slug);
  };

  const handleCardBlur = (slug: string, event: FocusEvent<HTMLElement>) => {
    if (!enable3D) return;
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setActiveSlug((curr) => (curr === slug ? null : curr));
      setTilt((curr) => (curr?.slug === slug ? null : curr));
    }
  };

  const hasActiveCard = enable3D && activeSlug !== null;

  return (
    <section
      className="broadcast-section"
      id="programme"
      aria-labelledby="programme-heading"
    >
      <div className="section-inner">
        <p className="sec-kicker">ALL 6 SIGNALS TUNED IN</p>
        <h2 className="sec-title" id="programme-heading">
          TONIGHT&apos;S PROGRAMME
        </h2>

        <div
          className={`programme-grid${hasActiveCard ? ' dim-others' : ''}${enable3D ? '' : ' is-static'}`}
        >
          {slots.map((slot) => {
            const isHovered = enable3D && activeSlug === slot.slug;
            const isHighlighted = highlightedSlug === slot.slug;
            const cardTilt = enable3D && tilt?.slug === slot.slug ? tilt : null;

            const cardStyle = cardTilt
              ? {
                  transform: `perspective(900px) rotateY(${cardTilt.ry.toFixed(2)}deg) rotateX(${cardTilt.rx.toFixed(2)}deg) translateZ(14px)`,
                }
              : undefined;

            return (
              <article
                key={slot.slug}
                id={`project-${slot.slug}`}
                className={`prog-card${isHovered ? ' hovered' : ''}${isHighlighted ? ' selected-highlight' : ''}`}
                style={cardStyle}
                onMouseEnter={enable3D ? () => setActiveSlug(slot.slug) : undefined}
                onMouseLeave={enable3D ? () => handleCardLeave(slot.slug) : undefined}
                onPointerMove={
                  enable3D ? (e) => handleCardPointerMove(slot.slug, e) : undefined
                }
                onPointerLeave={enable3D ? () => handleCardLeave(slot.slug) : undefined}
                onFocusCapture={enable3D ? () => handleCardFocus(slot.slug) : undefined}
                onBlurCapture={enable3D ? (e) => handleCardBlur(slot.slug, e) : undefined}
              >
                <div className="shot-frame">
                  <span className="shot-time-pill">
                    {slot.time} · {slot.channel}
                  </span>
                  <img
                    src={slot.screenshotSrc}
                    alt={slot.screenshotAlt}
                    loading="lazy"
                  />
                </div>

                <div className="prog-body">
                  <div className="prog-head">
                    <h3>{slot.name}</h3>
                    <a
                      className="prog-link"
                      href={slot.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`VIEW REPO for ${slot.name}`}
                    >
                      <span>VIEW REPO</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  </div>

                  <p className="prog-desc">{slot.desc}</p>

                  {slot.extras.length > 0 && (
                    <div className="prog-extras">
                      {slot.extras.map((extra) => (
                        <div className="prog-extra" key={extra.label}>
                          <strong className="prog-extra-label">{extra.label}</strong>
                          <span>{extra.text}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {slot.play && (
                    <a
                      className="slot-play"
                      href={slot.play}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <PlayIcon size={14} />
                      <span>PLAY IT NOW</span>
                    </a>
                  )}

                  {slot.site && (
                    <a
                      className="slot-play"
                      href={slot.site}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLinkIcon size={14} />
                      <span>DOWNLOAD &amp; LIVE SITE</span>
                    </a>
                  )}

                  <ul className="chips" aria-label={`${slot.name} technologies`}>
                    {slot.chips.map((chip) => (
                      <li className="chip" key={chip}>
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
