import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import App from '../src/App';

function mockViewport({
  isDesktop,
  reducedMotion = false,
}: {
  isDesktop: boolean;
  reducedMotion?: boolean;
}) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches:
        query === '(min-width: 768px)'
          ? isDesktop
          : query === '(prefers-reduced-motion: reduce)'
            ? reducedMotion
            : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    })),
  });
}

afterEach(() => {
  vi.useRealTimers();
  cleanup();
  vi.restoreAllMocks();
});

describe('BroadcastHero — v3 TV + 3D-tilted Remote, Reaching Hand & Telltale Prompt', () => {
  it('starts powered OFF, ignores channel keys while OFF, and powers ON to CH 00 with live static', () => {
    vi.useFakeTimers();
    mockViewport({ isDesktop: true });
    const { container } = render(<App />);

    expect(container.querySelector('.crt-screen')).toHaveClass('is-off');
    expect(screen.getByText(/SIGNAL STANDBY/i)).toBeInTheDocument();

    // Channel keys ignored while OFF
    fireEvent.keyDown(window, { key: '5' });
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(container.querySelector('.crt-screen')).toHaveClass('is-off');

    // Press P to Power ON
    fireEvent.keyDown(window, { key: 'p' });
    act(() => {
      vi.advanceTimersByTime(550);
    });
    expect(container.querySelector('.crt-screen')).not.toHaveClass('is-off');
    expect(container.querySelector('.crt-screen')).toHaveClass('home-static');
    expect(screen.getByText('CH 00 · HOME BROADCAST')).toBeInTheDocument();
  });

  it('plays the 3-beat intro (TV -> remote & reaching hand -> Telltale prompt) and withdraws hand on Power ON', () => {
    vi.useFakeTimers();
    mockViewport({ isDesktop: true });
    const { container } = render(<App />);

    expect(container.querySelector('.broadcast-hero')).toHaveClass('intro-stage-0');

    act(() => {
      vi.advanceTimersByTime(1400);
    });
    expect(container.querySelector('.broadcast-hero')).toHaveClass('intro-stage-2');
    expect(container.querySelector('.reaching-hand')).toHaveClass('reaching');
    expect(screen.getByRole('button', { name: /power on tv/i })).toBeInTheDocument();

    // Click Telltale prompt -> hand presses then withdraws, TV turns ON
    fireEvent.click(screen.getByRole('button', { name: /power on tv/i }));
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(container.querySelector('.reaching-hand')).toHaveClass('withdrawn');
    expect(container.querySelector('.crt-screen')).not.toHaveClass('is-off');
  });

  it('switches between CV channels (01-04) and themed project channels (05-08)', () => {
    vi.useFakeTimers();
    mockViewport({ isDesktop: true });
    const { container } = render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '⏻ POWER ON' }));
    act(() => {
      vi.advanceTimersByTime(550);
    });

    fireEvent.keyDown(window, { key: '1' });
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(screen.getByText('CH 01 · EXPERIENCE')).toBeInTheDocument();
    expect(container.querySelector('.crt-tube')).not.toHaveAttribute('data-theme');

    fireEvent.keyDown(window, { key: '5' });
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(container.querySelector('.crt-tube')).toHaveAttribute('data-theme', 'dagui');

    fireEvent.keyDown(window, { key: 'ArrowDown' });
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(container.querySelector('.crt-tube')).toHaveAttribute('data-theme', 'agentcompgui');

    fireEvent.keyDown(window, { key: '7' });
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(container.querySelector('.crt-tube')).toHaveAttribute('data-theme', 'moss-run');

    fireEvent.keyDown(window, { key: '8' });
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(container.querySelector('.crt-tube')).toHaveAttribute('data-theme', 'kaioken-ag');

    fireEvent.keyDown(window, { key: '9' });
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(container.querySelector('.crt-tube')).toHaveAttribute('data-theme', 'pondo');

    fireEvent.keyDown(window, { key: 'ArrowDown' });
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(container.querySelector('.crt-tube')).toHaveAttribute('data-theme', 'brannygoose');
  });

  it('renders clean static remote on phone without reaching hand animation', () => {
    mockViewport({ isDesktop: false });
    const { container } = render(<App />);

    expect(container.querySelector('.broadcast-hero')).toHaveClass('hero-static');
    expect(container.querySelector('.reaching-hand')).not.toBeInTheDocument();
    expect(container.querySelector('.remote-chassis')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '⏻ POWER ON' }));
    expect(container.querySelector('.crt-screen')).not.toHaveClass('is-off');

    fireEvent.click(screen.getByRole('button', { name: /CH 05/i }));
    expect(container.querySelector('.crt-tube')).toHaveAttribute('data-theme', 'dagui');
  });
});
