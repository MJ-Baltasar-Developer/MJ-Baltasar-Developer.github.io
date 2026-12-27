import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

export function setReducedMotion(reduce: boolean, phone = false) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('prefers-reduced-motion') ? reduce : query.includes('max-width') && phone,
    media: query,
  }));
}

beforeEach(() => {
  setReducedMotion(false);
  // jsdom cannot draw, so the canvas backgrounds stay blank unless a test supplies a context.
  HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(null);
});
afterEach(cleanup);
