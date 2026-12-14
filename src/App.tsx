import { useEffect, useRef, useState } from 'react';
import { content } from './content';
import { useViewportCapabilities } from './hooks/useViewportCapabilities';
import { BroadcastNav } from './components/BroadcastNav';
import { ExplodedHero } from './components/ExplodedHero';
import { ProgrammeSection } from './components/ProgrammeSection';
import { ToolboxSection } from './components/ToolboxSection';
import { AboutSection } from './components/AboutSection';
import { SignOffFooter } from './components/SignOffFooter';

export function App() {
  const capabilities = useViewportCapabilities();
  const [activeSlotId, setActiveSlotId] = useState<number | null>(null);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleSelectSlot = (slug: string) => {
    const target =
      document.getElementById(`project-${slug}`) ??
      document.getElementById('programme');
    target?.scrollIntoView({
      behavior: capabilities.prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });

    setHighlightedSlug(slug);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedSlug(null);
      highlightTimerRef.current = null;
    }, 1600);
  };

  return (
    <>
      <BroadcastNav name={content.name} />
      <main>
        <ExplodedHero
          content={content}
          capabilities={capabilities}
          activeSlotId={activeSlotId}
          onHoverSlot={setActiveSlotId}
          onSelectSlot={handleSelectSlot}
        />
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
