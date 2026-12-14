import { useState } from 'react';
import { content } from './content';
import { useViewportCapabilities } from './hooks/useViewportCapabilities';
import { BroadcastNav } from './components/BroadcastNav';
import { ExplodedHero } from './components/ExplodedHero';

export function App() {
  const capabilities = useViewportCapabilities();
  const [activeSlotId, setActiveSlotId] = useState<number | null>(null);

  const handleSelectSlot = (slug: string) => {
    const target =
      document.getElementById(`project-${slug}`) ??
      document.getElementById('programme');
    target?.scrollIntoView({
      behavior: capabilities.prefersReducedMotion ? 'auto' : 'smooth',
    });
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
      </main>
    </>
  );
}

export default App;
