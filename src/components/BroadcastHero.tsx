import { useCallback, useEffect, useRef, useState } from 'react';
import type { SiteContent } from '../content';
import type { ViewportCapabilities } from '../hooks/useViewportCapabilities';
import { CrtTv, type PowerPhase } from './CrtTv';
import { ExternalLinkIcon, GitHubIcon, MailIcon } from './Icons';
import './BroadcastHero.css';

export interface BroadcastHeroProps {
  content: SiteContent;
  capabilities: ViewportCapabilities;
  isOn: boolean;
  powerPhase: PowerPhase;
  isSwitching: boolean;
  activeChannelId: number;
  onTogglePower: () => void;
  onSelectChannel: (channelId: number) => void;
  onStepChannel: (delta: number) => void;
  onJumpToSection: (sectionId: string) => void;
}

type IntroStage = 0 | 1 | 2;
type HandState = 'hidden' | 'reaching' | 'pressing' | 'withdrawn';

export function BroadcastHero({
  content,
  capabilities,
  isOn,
  powerPhase,
  isSwitching,
  activeChannelId,
  onTogglePower,
  onSelectChannel,
  onStepChannel,
  onJumpToSection,
}: BroadcastHeroProps) {
  const { enable3D } = capabilities;

  const [introStage, setIntroStage] = useState<IntroStage>(() => (enable3D ? 0 : 2));
  const [handState, setHandState] = useState<HandState>('hidden');
  const [promptVisible, setPromptVisible] = useState(!enable3D);
  const [irFlashing, setIrFlashing] = useState(false);

  const timersRef = useRef<number[]>([]);
  const irTimerRef = useRef<number | null>(null);
  const hasPlayedIntroRef = useRef(false);

  const clearIntroTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const flashIr = useCallback(() => {
    setIrFlashing(true);
    if (irTimerRef.current !== null) {
      window.clearTimeout(irTimerRef.current);
    }
    irTimerRef.current = window.setTimeout(() => {
      setIrFlashing(false);
      irTimerRef.current = null;
    }, 160);
  }, []);

  const runStoryIntro = useCallback(() => {
    clearIntroTimers();
    if (!enable3D) {
      setIntroStage(2);
      setHandState('hidden');
      setPromptVisible(true);
      return;
    }

    setIntroStage(0);
    setHandState('hidden');
    setPromptVisible(false);

    // Beat 1: TV animates in
    const t1 = window.setTimeout(() => {
      setIntroStage(1);
    }, 100);

    // Beat 2: Remote slides in & stylized hand reaches toward it
    const t2 = window.setTimeout(() => {
      setIntroStage(2);
      setHandState('reaching');
    }, 780);

    // Beat 3: Telltale "PRESS THE REMOTE" prompt appears
    const t3 = window.setTimeout(() => {
      setPromptVisible(true);
    }, 1280);

    timersRef.current = [t1, t2, t3];
  }, [clearIntroTimers, enable3D]);

  useEffect(() => {
    if (!enable3D) {
      setIntroStage(2);
      setHandState('hidden');
      setPromptVisible(true);
      return;
    }
    if (hasPlayedIntroRef.current) return;
    hasPlayedIntroRef.current = true;
    runStoryIntro();
    return clearIntroTimers;
  }, [enable3D, runStoryIntro, clearIntroTimers]);

  useEffect(() => {
    return () => {
      if (irTimerRef.current !== null) {
        window.clearTimeout(irTimerRef.current);
      }
    };
  }, []);

  const handlePowerClick = useCallback(() => {
    flashIr();
    if (!isOn && enable3D && handState === 'reaching') {
      setHandState('pressing');
      const tWithdraw = window.setTimeout(() => {
        setHandState('withdrawn');
      }, 180);
      timersRef.current.push(tWithdraw);
    }
    onTogglePower();
  }, [flashIr, isOn, enable3D, handState, onTogglePower]);

  const handleChannelClick = useCallback(
    (id: number) => {
      if (!isOn) return;
      flashIr();
      onSelectChannel(id);
    },
    [isOn, flashIr, onSelectChannel],
  );

  const handleStepClick = useCallback(
    (delta: number) => {
      if (!isOn) return;
      flashIr();
      onStepChannel(delta);
    },
    [isOn, flashIr, onStepChannel],
  );

  const handleReplayIntro = useCallback(() => {
    if (isOn) {
      onTogglePower();
    }
    runStoryIntro();
  }, [isOn, onTogglePower, runStoryIntro]);

  // Keyboard remote controls: P = Power, 0–8 = Channels, ArrowUp/Down, Home
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key.toLowerCase() === 'p') {
        event.preventDefault();
        handlePowerClick();
        return;
      }

      if (!isOn) return;

      if (event.key >= '0' && event.key <= '9') {
        event.preventDefault();
        handleChannelClick(Number(event.key));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        handleStepClick(-1);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        handleStepClick(1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        handleChannelClick(0);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOn, handlePowerClick, handleChannelClick, handleStepClick]);

  const cvChannels = content.channels.filter((ch) => ch.bank === 'cv');
  const projectChannels = content.channels.filter((ch) => ch.bank === 'project');

  const heroClassName = [
    'broadcast-hero',
    enable3D ? `intro-stage-${introStage}` : 'hero-static',
  ].join(' ');

  return (
    <section
      className={heroClassName}
      aria-label="Interactive Broadcast TV and Remote"
    >
      {enable3D && <div className="grid-floor" aria-hidden="true" />}

      {enable3D && (
        <div className="pov-utility-bar">
          <button
            type="button"
            className="pov-util-btn"
            onClick={handleReplayIntro}
          >
            ↻ REPLAY INTRO
          </button>
        </div>
      )}

      <div className="broadcast-desk">
        <CrtTv
          content={content}
          isOn={isOn}
          powerPhase={powerPhase}
          isSwitching={isSwitching}
          channelId={activeChannelId}
          isStatic={!enable3D}
          showTelltalePrompt={!isOn && promptVisible}
          onTogglePower={handlePowerClick}
          onJumpToSection={onJumpToSection}
        />

        <div className="remote-stage">
          <div className="remote-3d-note">
            {isOn ? '3D REMOTE · CLICK TO TUNE' : '3D REMOTE · PRESS POWER'}
          </div>

          <div className="remote-chassis" role="group" aria-label="TV Remote Control">
            <div className="remote-emitter-row">
              <div className={`ir-led${irFlashing ? ' flash' : ''}`} aria-hidden="true" />
              <span className="remote-model-id">MJ-60 REMOTE</span>
            </div>

            <div className="remote-power-row">
              <button
                type="button"
                className={`r-btn pwr${!isOn ? ' pulse-invite' : ''}`}
                onClick={handlePowerClick}
                aria-pressed={isOn}
              >
                {isOn ? '⏻ POWER OFF' : '⏻ POWER ON'}
              </button>
              <button
                type="button"
                className={`r-btn nav-ch${isOn && activeChannelId === 0 ? ' active' : ''}`}
                disabled={!isOn}
                onClick={() => handleChannelClick(0)}
              >
                HOME
              </button>
            </div>

            <div className="remote-ch-row">
              <button
                type="button"
                className="r-btn nav-ch"
                disabled={!isOn}
                onClick={() => handleStepClick(-1)}
              >
                CH ▲
              </button>
              <button
                type="button"
                className="r-btn nav-ch"
                disabled={!isOn}
                onClick={() => handleStepClick(1)}
              >
                CH ▼
              </button>
            </div>

            <div className="bank-label">CV DOSSIER</div>
            <div className="remote-grid">
              {cvChannels.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`r-btn${isOn && activeChannelId === ch.id ? ' active' : ''}`}
                  disabled={!isOn}
                  onClick={() => handleChannelClick(ch.id)}
                >
                  <span className="num">CH 0{ch.id}</span>
                  {ch.shortLabel}
                </button>
              ))}
            </div>

            <div className="bank-label">PROJECTS</div>
            <div className="remote-grid">
              {projectChannels.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`r-btn${isOn && activeChannelId === ch.id ? ' active' : ''}`}
                  disabled={!isOn}
                  onClick={() => handleChannelClick(ch.id)}
                >
                  <span className="num">CH {String(ch.id).padStart(2, '0')}</span>
                  {ch.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="remote-kbd-hint">
            KEYS: [P] POWER · [0–9] CHANNELS · [↑ / ↓] STEP
          </div>

          {/* Stylized Atomic-Age Reaching Hand SVG */}
          {enable3D && (
            <svg
              className={`reaching-hand${handState !== 'hidden' ? ` ${handState}` : ''}`}
              viewBox="0 0 220 200"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M148 196 L216 146 L220 200 Z"
                fill="#1f7a8c"
                stroke="#0f1b2d"
                strokeWidth="4"
              />
              <path
                d="M138 192 L206 140 L214 150 L148 198 Z"
                fill="#f3e7cf"
                stroke="#0f1b2d"
                strokeWidth="3.5"
              />
              <path
                d="M72 86 C58 76, 36 52, 26 42 C18 34, 28 22, 38 30 L76 62 C78 52, 82 40, 92 38 C102 36, 108 46, 104 60 L114 48 C122 40, 134 48, 128 60 L136 58 C146 54, 154 64, 148 76 L154 96 C158 112, 168 128, 194 148 L148 186 C120 166, 98 152, 82 134 C68 118, 66 102, 72 86 Z"
                fill="#e7b48a"
                stroke="#0f1b2d"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <circle
                cx="32"
                cy="36"
                r="14"
                stroke="#e8712b"
                strokeWidth="3"
                strokeDasharray="5 4"
                opacity="0.9"
              />
            </svg>
          )}
        </div>
      </div>

      <div className="hero-footer">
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
