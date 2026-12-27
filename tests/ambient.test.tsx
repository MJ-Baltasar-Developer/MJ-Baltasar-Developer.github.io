import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AmbientCanvas, type Scene } from '../src/components/AmbientCanvas';

const scenes: Scene[] = ['rays', 'orbits', 'pondo', 'moss-run', 'kaioken-ag', 'brannygoose', 'dagui', 'agentcompgui'];
let clearRect: ReturnType<typeof vi.fn>;
let show: (visible: boolean) => void;
let frames: FrameRequestCallback[];

beforeEach(() => {
  clearRect = vi.fn();
  frames = [];
  const context = new Proxy({ clearRect } as Record<string, unknown>, {
    get: (target, key: string) =>
      key in target ? target[key] : key === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {},
    set: () => true,
  });
  HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(context);
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, value: 640 });
  Object.defineProperty(HTMLElement.prototype, 'clientHeight', { configurable: true, value: 400 });
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(private cb: () => void) {}
      observe() {
        this.cb();
      }
      disconnect() {}
    },
  );
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: (e: { isIntersecting: boolean }[]) => void) {
        show = (v) => cb([{ isIntersecting: v }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => frames.push(cb));
  vi.stubGlobal('cancelAnimationFrame', () => {
    frames = [];
  });
});

describe('AmbientCanvas', () => {
  it.each(scenes)('draws the %s background', (scene) => {
    render(<AmbientCanvas scene={scene} moving={false} />);
    expect(clearRect).toHaveBeenCalledTimes(1);
  });

  it('animates only while on screen', () => {
    render(<AmbientCanvas scene="rays" moving />);
    expect(frames).toHaveLength(0);
    act(() => show(true));
    expect(frames).toHaveLength(1);
    act(() => show(false));
    expect(frames).toHaveLength(0);
  });

  it('stays still when motion is off', () => {
    render(<AmbientCanvas scene="rays" moving={false} />);
    act(() => show(true));
    expect(frames).toHaveLength(0);
  });
});
