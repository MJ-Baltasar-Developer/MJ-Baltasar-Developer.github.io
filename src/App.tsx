import { useCallback, useEffect, useRef, useState } from 'react';
import { content } from './content';
import { useViewportCapabilities } from './hooks/useViewportCapabilities';
import { BroadcastNav } from './components/BroadcastNav';
import { BroadcastHero } from './components/BroadcastHero';
import type { PowerPhase } from './components/CrtTv';
import { DossierSection } from './components/DossierSection';
import { ProgrammeSection } from './components/ProgrammeSection';
import { ToolboxSection } from './components/ToolboxSection';
import { AboutSection } from './components/AboutSection';
import { SignOffFooter } from './components/SignOffFooter';

export function App() {
  const capabilities = useViewportCapabilities();
  const [isOn, setIsOn] = useState(false);
  const [powerPhase, setPowerPhase] = useState<PowerPhase>('off');
  const [activeChannelId, setActiveChannelId] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  const powerTimerRef = useRef<number | null>(null);
  const switchTimersRef = useRef<number[]>([]);
  const highlightTimerRef = useRef<number | null>(null);

  const clearSwitchTimers = useCallback(() => {
    for (const id of switchTimersRef.current) {
      window.clearTimeout(id);
    }
    switchTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      if (powerTimerRef.current !== null) {
        window.clearTimeout(powerTimerRef.current);
      }
      clearSwitchTimers();
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, [clearSwitchTimers]);

  const handleTogglePower = useCallback(() => {
    if (powerTimerRef.current !== null) {
      window.clearTimeout(powerTimerRef.current);
      powerTimerRef.current = null;
    }
    clearSwitchTimers();

    setIsOn((prevOn) => {
      const nextOn = !prevOn;
      if (nextOn) {
        if (!capabilities.enable3D) {
          setPowerPhase('on');
          setIsSwitching(false);
          return true;
        }
        setPowerPhase('powering-on');
        setIsSwitching(true);
        powerTimerRef.current = window.setTimeout(() => {
          setPowerPhase('on');
          setIsSwitching(false);
          powerTimerRef.current = null;
        }, 500);
        return true;
      }

      if (!capabilities.enable3D) {
        setPowerPhase('off');
        setIsSwitching(false);
        return false;
      }
      setPowerPhase('powering-off');
      setIsSwitching(false);
      powerTimerRef.current = window.setTimeout(() => {
        setPowerPhase('off');
        powerTimerRef.current = null;
      }, 400);
      return false;
    });
  }, [capabilities.enable3D, clearSwitchTimers]);

  const handleSelectChannel = useCallback(
    (nextId: number) => {
      if (!isOn) return;
      const total = content.channels.length;
      const wrapped = ((nextId % total) + total) % total;

      clearSwitchTimers();

      if (!capabilities.enable3D) {
        setActiveChannelId(wrapped);
        setIsSwitching(false);
        return;
      }

      setIsSwitching(true);
      const tSwap = window.setTimeout(() => {
        setActiveChannelId(wrapped);
      }, 90);
      const tEnd = window.setTimeout(() => {
        setIsSwitching(false);
      }, 230);
      switchTimersRef.current = [tSwap, tEnd];
    },
    [isOn, capabilities.enable3D, clearSwitchTimers],
  );

  const handleStepChannel = useCallback(
    (delta: number) => {
      if (!isOn) return;
      handleSelectChannel(activeChannelId + delta);
    },
    [isOn, activeChannelId, handleSelectChannel],
  );

  const handleJumpToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      target?.scrollIntoView({
        behavior: capabilities.prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });

      if (sectionId.startsWith('project-')) {
        const slug = sectionId.replace('project-', '');
        setHighlightedSlug(slug);
        if (highlightTimerRef.current !== null) {
          window.clearTimeout(highlightTimerRef.current);
        }
        highlightTimerRef.current = window.setTimeout(() => {
          setHighlightedSlug(null);
          highlightTimerRef.current = null;
        }, 1600);
      }
    },
    [capabilities.prefersReducedMotion],
  );

  return (
    <>
      <BroadcastNav name={content.name} isOn={isOn} />
      <main>
        <BroadcastHero
          content={content}
          capabilities={capabilities}
          isOn={isOn}
          powerPhase={powerPhase}
          isSwitching={isSwitching}
          activeChannelId={activeChannelId}
          onTogglePower={handleTogglePower}
          onSelectChannel={handleSelectChannel}
          onStepChannel={handleStepChannel}
          onJumpToSection={handleJumpToSection}
        />
        <DossierSection cv={content.cv} enable3D={capabilities.enable3D} />
        <ProgrammeSection
          slots={content.slots}
          enable3D={capabilities.enable3D}
          highlightedSlug={highlightedSlug}
        />
        <ToolboxSection
          groups={content.toolbox}
          enable3D={capabilities.enable3D}
        />
        <AboutSection
          aiLine={content.aiLine}
          enable3D={capabilities.enable3D}
        />
      </main>
      <SignOffFooter
        links={content.links}
        signoff={content.signoff}
        enable3D={capabilities.enable3D}
      />
    </>
  );
}

export default App;
