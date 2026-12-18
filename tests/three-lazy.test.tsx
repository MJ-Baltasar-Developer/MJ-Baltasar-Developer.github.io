import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { WebGLErrorBoundary } from '../src/components/WebGLErrorBoundary';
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

function Throwing3DChild(): never {
  throw new Error('WebGL context creation failed');
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('WebGLErrorBoundary', () => {
  it('catches a throwing child and renders its fallback cleanly without crashing', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <WebGLErrorBoundary fallback={<div data-testid="static-tv-fallback">Static TV</div>}>
        <Throwing3DChild />
      </WebGLErrorBoundary>,
    );

    expect(screen.getByTestId('static-tv-fallback')).toBeInTheDocument();
    consoleErrorSpy.mockRestore();
  });
});

describe('Responsive & reduced-motion gating in App', () => {
  it('uses static mode on phone (isDesktop: false) with accessible h1', () => {
    mockViewport({ isDesktop: false, reducedMotion: false });
    const { container } = render(<App />);

    expect(container.querySelector('.broadcast-hero')).toHaveClass('hero-static');
    expect(screen.getByRole('heading', { level: 1, name: 'MJ BALTASAR' })).toBeInTheDocument();
  });

  it('uses static mode when prefers-reduced-motion is enabled on desktop', () => {
    mockViewport({ isDesktop: true, reducedMotion: true });
    const { container } = render(<App />);

    expect(container.querySelector('.broadcast-hero')).toHaveClass('hero-static');
    expect(screen.getByRole('heading', { level: 1, name: 'MJ BALTASAR' })).toBeInTheDocument();
  });
});
