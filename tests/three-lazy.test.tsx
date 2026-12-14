import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { WebGLErrorBoundary } from '../src/components/WebGLErrorBoundary';
import App from '../src/App';

function mockViewport({
  isDesktop,
  reducedMotion = false,
  supportsWebGL = false,
}: {
  isDesktop: boolean;
  reducedMotion?: boolean;
  supportsWebGL?: boolean;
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

  if (supportsWebGL) {
    Object.defineProperty(window, 'WebGLRenderingContext', {
      writable: true,
      configurable: true,
      value: function WebGLRenderingContext() {},
    });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({} as WebGLRenderingContext);
  } else {
    Object.defineProperty(window, 'WebGLRenderingContext', {
      writable: true,
      configurable: true,
      value: undefined,
    });
    Object.defineProperty(window, 'WebGL2RenderingContext', {
      writable: true,
      configurable: true,
      value: undefined,
    });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  }
}

function Throwing3DChild(): never {
  throw new Error('WebGL context creation failed');
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('WebGLErrorBoundary', () => {
  it('catches a throwing 3D child and renders its fallback cleanly without crashing', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <WebGLErrorBoundary fallback={<div data-testid="static-tv-fallback">Static TV</div>}>
        <Throwing3DChild />
      </WebGLErrorBoundary>,
    );

    expect(screen.getByTestId('static-tv-fallback')).toBeInTheDocument();
    expect(screen.getByText('Static TV')).toBeInTheDocument();

    consoleErrorSpy.mockRestore();
  });

  it('defaults to rendering null when a child throws and no fallback is passed', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { container } = render(
      <WebGLErrorBoundary>
        <Throwing3DChild />
      </WebGLErrorBoundary>,
    );

    expect(container.firstChild).toBeNull();
    consoleErrorSpy.mockRestore();
  });

  it('renders children normally when no error is thrown', () => {
    render(
      <WebGLErrorBoundary fallback={<div>Fallback</div>}>
        <div data-testid="healthy-3d">3D Scene</div>
      </WebGLErrorBoundary>,
    );

    expect(screen.getByTestId('healthy-3d')).toBeInTheDocument();
  });
});

describe('Lazy Three.js 3D layer gating in App / ExplodedHero', () => {
  it('does NOT mount .hero-3d-canvas-layer on phone (isDesktop: false)', () => {
    mockViewport({ isDesktop: false, reducedMotion: false, supportsWebGL: true });
    const { container } = render(<App />);

    expect(container.querySelector('.hero-3d-canvas-layer')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'MJ BALTASAR' })).toBeInTheDocument();
  });

  it('does NOT mount .hero-3d-canvas-layer when prefers-reduced-motion is enabled', () => {
    mockViewport({ isDesktop: true, reducedMotion: true, supportsWebGL: true });
    const { container } = render(<App />);

    expect(container.querySelector('.hero-3d-canvas-layer')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'MJ BALTASAR' })).toBeInTheDocument();
  });

  it('does NOT mount .hero-3d-canvas-layer when supportsWebGL is false on desktop', () => {
    mockViewport({ isDesktop: true, reducedMotion: false, supportsWebGL: false });
    const { container } = render(<App />);

    expect(container.querySelector('.hero-3d-canvas-layer')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'MJ BALTASAR' })).toBeInTheDocument();
  });

  it('mounts .hero-3d-canvas-layer on desktop when motion and WebGL are both supported', () => {
    mockViewport({ isDesktop: true, reducedMotion: false, supportsWebGL: true });
    const { container } = render(<App />);

    expect(container.querySelector('.hero-3d-canvas-layer')).toBeInTheDocument();
  });
});
