import type { CSSProperties } from 'react';
import type { SiteContent, TvChannelMeta } from '../content';
import { CrtAmbientCanvas } from './CrtAmbientCanvas';
import './CrtTv.css';

export type PowerPhase = 'off' | 'powering-on' | 'on' | 'powering-off';

export interface CrtTvProps {
  content: SiteContent;
  isOn: boolean;
  powerPhase: PowerPhase;
  isSwitching: boolean;
  channelId: number;
  isStatic?: boolean;
  showTelltalePrompt?: boolean;
  onTogglePower: () => void;
  onJumpToSection: (sectionId: string) => void;
  style?: CSSProperties;
}

export function CrtTv({
  content,
  isOn,
  powerPhase,
  isSwitching,
  channelId,
  isStatic = false,
  showTelltalePrompt = false,
  onTogglePower,
  onJumpToSection,
  style,
}: CrtTvProps) {
  const channel: TvChannelMeta =
    content.channels[channelId] ?? content.channels[0];
  const projectSlot = channel.projectSlug
    ? content.slots.find((s) => s.slug === channel.projectSlug) ?? null
    : null;

  const isHomeChannel = channel.id === 0;
  const channelKnobDeg = isOn ? channel.id * 38 : 0;
  const fineKnobDeg = isOn ? channel.id * 24 : 0;

  const screenClasses = [
    'crt-screen',
    powerPhase === 'off' ? 'is-off' : '',
    powerPhase === 'powering-on' ? 'powering-on' : '',
    powerPhase === 'powering-off' ? 'powering-off' : '',
    isOn && isHomeChannel ? 'home-static' : '',
    isSwitching ? 'switching' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={`tv-stage-wrap${isStatic ? ' tv-static' : ''}`}
      style={style}
    >
      <div className="tv-antenna" aria-hidden="true" />
      <div className="tv-cabinet">
        <div className={screenClasses}>
          <div className="crt-scanlines" aria-hidden="true" />

          {/* OFF-STATE DARK GLASS */}
          <div className="crt-off-overlay" aria-hidden={isOn}>
            <div className="off-badge">SIGNAL STANDBY · SET POWERED OFF</div>
            <div className="off-title">{content.name} BROADCAST</div>
          </div>

          {/* TELLTALE ACTION PROMPT */}
          {!isOn && showTelltalePrompt && (
            <button
              type="button"
              className="telltale-prompt"
              onClick={onTogglePower}
              aria-label="Power on TV — press the remote or press P"
            >
              <span className="tt-key" aria-hidden="true">
                ⏻
              </span>
              <span className="tt-text">
                <strong>PRESS THE REMOTE</strong>
                <span>CLICK POWER OR PRESS [P] TO START BROADCAST</span>
              </span>
            </button>
          )}

          {/* Keep accessible h1 present even when TV is off or on non-home channels */}
          {(!isOn || !isHomeChannel) && (
            <h1 className="sr-only">{content.name}</h1>
          )}

          {/* ACTIVE CRT TUBE */}
          <div
            className="crt-tube"
            data-theme={channel.theme === 'broadcast' ? undefined : channel.theme}
            aria-live="polite"
          >
            <CrtAmbientCanvas
              isOn={isOn}
              isSwitching={isSwitching}
              ambientMode={channel.ambientMode}
              isStatic={isStatic}
            />
            <div className="crt-topbar">
              <span>{channel.code}</span>
              <span className="crt-bank-pill">{channel.bankLabel}</span>
            </div>

            <div className={`crt-body${isHomeChannel ? ' home-mode' : ''}`}>
              {channel.id === 0 && (
                <div className="crt-home-card">
                  <div className="crt-kicker">{content.kicker}</div>
                  {isOn && <h1 className="crt-name">{content.name}</h1>}
                  <div className="crt-role">{content.title}</div>
                  <p className="crt-home-pitch">{content.pitch}</p>
                  <div className="crt-home-guide">
                    <span className="crt-guide-pill">CH 01–04 · CV DOSSIER</span>
                    <span className="crt-guide-pill">CH 05–10 · FEATURED PROJECTS</span>
                  </div>
                </div>
              )}

              {channel.id === 1 && (
                <>
                  <h2 className="crt-ch-title">Work Experience</h2>
                  <div className="crt-cv-grid">
                    {content.cv.experience.map((item) => (
                      <article key={item.org} className="crt-cv-card">
                        <h3>
                          {item.org} — {item.role}
                        </h3>
                        <span className="crt-cv-meta">{item.meta}</span>
                        <p>{item.summary}</p>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {channel.id === 2 && (
                <>
                  <h2 className="crt-ch-title">Research &amp; Other Builds</h2>
                  <div className="crt-cv-grid two-up">
                    {content.cv.research.map((item) => (
                      <article key={item.name} className="crt-cv-card two-up-card">
                        <div>
                          <span className="crt-card-badge">{item.badge}</span>
                          <h3>{item.name}</h3>
                          <span className="crt-cv-meta">{item.subtitle}</span>
                        </div>
                        <ul className="crt-cv-bullets">
                          {item.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                        <div className="crt-chips">
                          {item.tags.map((tag) => (
                            <span key={tag} className="crt-chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {channel.id === 3 && (
                <>
                  <h2 className="crt-ch-title">Education &amp; Citations</h2>
                  <div className="crt-cv-grid two-up">
                    <article className="crt-cv-card two-up-card">
                      <div>
                        <span className="crt-card-badge">DEGREE &amp; HONORS</span>
                        <h3>{content.cv.education.school}</h3>
                        <span className="crt-cv-meta">
                          {content.cv.education.degree}
                        </span>
                      </div>
                      <div className="crt-sub-blocks">
                        <div className="crt-sub-block">
                          <strong>Academic Standing</strong>
                          <p>Dean&apos;s Lister — 1st &amp; 2nd Semester, SY 2025–2026</p>
                        </div>
                        <div className="crt-sub-block">
                          <strong>College Service</strong>
                          <p>Service Awardee — BU College of Science (2022–2024)</p>
                        </div>
                      </div>
                      <div className="crt-chips">
                        <span className="crt-chip">BS COMPUTER SCIENCE</span>
                        <span className="crt-chip">DEAN&apos;S LISTER</span>
                        <span className="crt-chip">{content.cv.location.toUpperCase()}</span>
                      </div>
                    </article>
                    <article className="crt-cv-card two-up-card">
                      <div>
                        <span className="crt-card-badge">6 HONORS &amp; CITATIONS</span>
                        <h3>Awards &amp; Competitions</h3>
                      </div>
                      <ul className="crt-cv-awards rich">
                        {content.cv.awards.map((award) => (
                          <li key={award}>{award}</li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </>
              )}

              {channel.id === 4 && (
                <>
                  <h2 className="crt-ch-title">Leadership &amp; Community</h2>
                  <div className="crt-cv-grid two-up">
                    {content.cv.leadership.map((item) => (
                      <article key={item.org} className="crt-cv-card two-up-card">
                        <div>
                          <span className="crt-card-badge">ORGANIZATION</span>
                          <h3>{item.org}</h3>
                        </div>
                        <div className="crt-sub-blocks">
                          {item.roleEntries.map((r) => (
                            <div key={r.title} className="crt-sub-block">
                              <strong>
                                {r.title} · {r.period}
                              </strong>
                              <p>{r.detail}</p>
                            </div>
                          ))}
                        </div>
                        <div className="crt-chips">
                          {item.tags.map((tag) => (
                            <span key={tag} className="crt-chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {projectSlot && (
                <div className="crt-project-grid">
                  <div className="crt-shot-frame">
                    <img
                      src={projectSlot.screenshotSrc}
                      alt={projectSlot.screenshotAlt}
                    />
                  </div>
                  <article className="crt-project-card">
                    <div>
                      <h2 className="crt-ch-title">{projectSlot.name}</h2>
                      <p className="crt-desc">{projectSlot.desc}</p>
                      {projectSlot.extras.map((extra) => (
                        <div key={extra.label} className="crt-extra-box">
                          <strong>{extra.label}</strong>
                          <span>{extra.text}</span>
                        </div>
                      ))}
                    </div>
                    <div className="crt-chips">
                      {projectSlot.chips.map((chip) => (
                        <span key={chip} className="crt-chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              )}
            </div>

            <div className="crt-footer">
              <span>{channel.footerHint}</span>
              <div className="crt-actions">
                {channel.bank === 'cv' && (
                  <button
                    type="button"
                    className="crt-action-btn"
                    onClick={() => onJumpToSection('dossier')}
                  >
                    SCROLL TO DOSSIER ↓
                  </button>
                )}
                {projectSlot?.play && (
                  <a
                    className="crt-action-btn"
                    href={projectSlot.play}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    PLAY LIVE ↗
                  </a>
                )}
                {projectSlot?.site && (
                  <a
                    className="crt-action-btn"
                    href={projectSlot.site}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    DOWNLOAD / SITE ↗
                  </a>
                )}
                {projectSlot && (
                  <>
                    <a
                      className={`crt-action-btn${projectSlot.play || projectSlot.site ? ' alt' : ''}`}
                      href={projectSlot.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      VIEW REPO ↗
                    </a>
                    <button
                      type="button"
                      className="crt-action-btn alt"
                      onClick={() => onJumpToSection(`project-${projectSlot.slug}`)}
                    >
                      FULL CARD ↓
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="tv-dials" aria-hidden="true">
          <div className="pilot-wrap">
            <div className={`pilot-led${isOn ? ' on' : ''}`} />
            <span className="pilot-label">{isOn ? 'ON' : 'OFF'}</span>
          </div>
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
