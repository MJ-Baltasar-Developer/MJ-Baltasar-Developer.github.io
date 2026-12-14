import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { useState } from 'react';
import { content } from '../src/content';
import { BroadcastNav } from '../src/components/BroadcastNav';
import { ExplodedHero } from '../src/components/ExplodedHero';
import {
  useViewportCapabilities,
  type ViewportCapabilities,
} from '../src/hooks/useViewportCapabilities';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const desktopCapabilities: ViewportCapabilities = {
  isDesktop: true,
  prefersReducedMotion: false,
  supportsWebGL: true,
  enable3D: true,
};

const phoneCapabilities: ViewportCapabilities = {
  isDesktop: false,
  prefersReducedMotion: false,
  supportsWebGL: false,
  enable3D: false,
};

const reducedMotionCapabilities: ViewportCapabilities = {
  isDesktop: true,
  prefersReducedMotion: true,
  supportsWebGL: true,
  enable3D: false,
};

function StatefulHeroHarness({
  capabilities,
  onSelectSlot = vi.fn(),
  render3DCanvas,
}: {
  capabilities: ViewportCapabilities;
  onSelectSlot?: (slug: string) => void;
  render3DCanvas?: (state: {
    activeSlotId: number | null;
    convergeProgress: number;
    pointer: { x: number; y: number };
  }) => React.ReactNode;
}) {
  const [activeSlotId, setActiveSlotId] = useState<number | null>(null);
  return (
    <ExplodedHero
      content={content}
      capabilities={capabilities}
      activeSlotId={activeSlotId}
      onHoverSlot={setActiveSlotId}
      onSelectSlot={onSelectSlot}
      render3DCanvas={render3DCanvas}
    />
  );
}

describe('BroadcastNav', () => {
  it('renders brand mark, ON AIR tally, and section anchor links', () => {
    render(<BroadcastNav name={content.name} />);
    expect(screen.getByText('MJ BALTASAR')).toBeInTheDocument();
    expect(screen.getByText('ON AIR')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'PROGRAMME' })).toHaveAttribute('href', '#programme');
    expect(screen.getByRole('link', { name: 'TOOLBOX' })).toHaveAttribute('href', '#toolbox');
    expect(screen.getByRole('link', { name: 'ABOUT' })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('link', { name: 'CONTACT' })).toHaveAttribute('href', '#contact');
  });
});

describe('ExplodedHero — desktop with 3D motion enabled', () => {
  it('renders 4 floating channel buttons, background holograms, signal beams, and grid floor', () => {
    const render3DCanvas = vi.fn(() => <div data-testid="mock-3d-canvas" />);
    const { container } = render(
      <StatefulHeroHarness
        capabilities={desktopCapabilities}
        render3DCanvas={render3DCanvas}
      />,
    );

    // Default TV state
    expect(screen.getByText('NOW PRESENTING')).toBeInTheDocument();
    expect(screen.getByText('MJ BALTASAR')).toBeInTheDocument();
    expect(screen.getByText('Software Developer / Programmer')).toBeInTheDocument();

    // 4 floating channel buttons
    for (const slot of content.slots) {
      const btn = screen.getByRole('button', { name: new RegExp(slot.name, 'i') });
      expect(btn).toBeInTheDocument();
      expect(btn).toHaveTextContent(slot.channel);
    }

    // 3D desktop layers present
    expect(container.querySelector('.holo-layer')).toBeInTheDocument();
    expect(container.querySelector('.beams-svg')).toBeInTheDocument();
    expect(container.querySelector('.grid-floor')).toBeInTheDocument();
    expect(screen.getByTestId('mock-3d-canvas')).toBeInTheDocument();
    expect(render3DCanvas).toHaveBeenCalled();

    // Contact pills: mailto link without plain-text email
    const emailLink = screen.getByRole('link', { name: /email/i });
    expect(emailLink).toHaveAttribute('href', content.links.email);
    expect(container.textContent).not.toContain('mjbaltasar0428@gmail.com');
  });

  it('tunes the CRT TV live on channel hover and keyboard focus, and selects on click', () => {
    const onSelectSlot = vi.fn();
    render(
      <StatefulHeroHarness
        capabilities={desktopCapabilities}
        onSelectSlot={onSelectSlot}
      />,
    );

    const ch1Btn = screen.getByRole('button', { name: /DAGUI/i });
    fireEvent.mouseEnter(ch1Btn);

    expect(screen.getByText('CH 01 · 8:00 TUNED IN')).toBeInTheDocument();
    expect(screen.getByText('DAGUI · TAURI')).toBeInTheDocument();
    const previewImg = screen.getByAltText(content.slots[0].screenshotAlt);
    expect(previewImg).toHaveAttribute('src', content.slots[0].screenshotSrc);

    fireEvent.mouseLeave(ch1Btn);
    expect(screen.getByText('NOW PRESENTING')).toBeInTheDocument();

    // Keyboard focus tunes the CRT TV
    const ch2Btn = screen.getByRole('button', { name: /AgentCompGUI/i });
    fireEvent.focus(ch2Btn);
    expect(screen.getByText('CH 02 · 8:30 TUNED IN')).toBeInTheDocument();
    expect(screen.getByText('AgentCompGUI · EGUI')).toBeInTheDocument();

    fireEvent.blur(ch2Btn);
    expect(screen.getByText('NOW PRESENTING')).toBeInTheDocument();

    // Clicking calls onSelectSlot with slug
    const ch3Btn = screen.getByRole('button', { name: /Moss-Run/i });
    fireEvent.click(ch3Btn);
    expect(onSelectSlot).toHaveBeenCalledWith('moss-run');
  });
});

describe('ExplodedHero — static phone and reduced-motion fallbacks', () => {
  it('renders clean static CRT TV without 3D layers on phone (< 768px)', () => {
    const render3DCanvas = vi.fn(() => <div data-testid="mock-3d-canvas" />);
    const { container } = render(
      <StatefulHeroHarness
        capabilities={phoneCapabilities}
        render3DCanvas={render3DCanvas}
      />,
    );

    expect(screen.getByText('NOW PRESENTING')).toBeInTheDocument();
    expect(screen.getByText('MJ BALTASAR')).toBeInTheDocument();
    expect(screen.getByText('Software Developer / Programmer')).toBeInTheDocument();
    expect(screen.getByText(content.pitch)).toBeInTheDocument();
    expect(screen.getByText('OPEN TO POSITIONS')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute('href', content.links.email);
    expect(container.textContent).not.toContain('mjbaltasar0428@gmail.com');

    // No 3D layers or floating channel cards
    expect(container.querySelector('.holo-layer')).not.toBeInTheDocument();
    expect(container.querySelector('.beams-svg')).not.toBeInTheDocument();
    expect(container.querySelector('.grid-floor')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /DAGUI/i })).not.toBeInTheDocument();
    expect(render3DCanvas).not.toHaveBeenCalled();
  });

  it('renders clean static CRT TV without 3D layers when prefers-reduced-motion is enabled', () => {
    const render3DCanvas = vi.fn(() => <div data-testid="mock-3d-canvas" />);
    const { container } = render(
      <StatefulHeroHarness
        capabilities={reducedMotionCapabilities}
        render3DCanvas={render3DCanvas}
      />,
    );

    expect(screen.getByText('MJ BALTASAR')).toBeInTheDocument();
    expect(screen.getByText('Software Developer / Programmer')).toBeInTheDocument();
    expect(container.querySelector('.holo-layer')).not.toBeInTheDocument();
    expect(container.querySelector('.beams-svg')).not.toBeInTheDocument();
    expect(container.querySelector('.grid-floor')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /DAGUI/i })).not.toBeInTheDocument();
    expect(render3DCanvas).not.toHaveBeenCalled();
  });
});

describe('useViewportCapabilities', () => {
  it('computes enable3D from matchMedia queries safely in jsdom', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(min-width: 768px)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
      })),
    });

    function Probe() {
      const caps = useViewportCapabilities();
      return <pre data-testid="caps">{JSON.stringify(caps)}</pre>;
    }

    render(<Probe />);
    const parsed = JSON.parse(screen.getByTestId('caps').textContent || '{}');
    expect(parsed.isDesktop).toBe(true);
    expect(parsed.prefersReducedMotion).toBe(false);
    expect(parsed.enable3D).toBe(true);
    expect(typeof parsed.supportsWebGL).toBe('boolean');
  });
});
