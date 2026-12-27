import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { edges, formations, needsRayon, shell } from '../src/components/dagui-inside/formations';
import { checks, steps } from '../src/components/dagui-inside/steps';
import { layers } from '../src/components/pondo-inside/layers';
import { setReducedMotion } from './setup';

const scene = { select: vi.fn(), close: vi.fn((done: () => void) => done()), dispose: vi.fn() };
const createScene = vi.fn();
vi.mock('../src/components/pondo-inside/scene', () => ({ createScene: (...args: unknown[]) => createScene(...args) }));
vi.mock('../src/components/dagui-inside/scene', () => ({ createScene: (...args: unknown[]) => createScene(...args) }));

const pondo = () => within(document.getElementById('project-pondo')!);
const open = () => fireEvent.click(pondo().getByRole('button', { name: 'Look inside' }));

beforeEach(() => {
  vi.clearAllMocks();
  createScene.mockResolvedValue(scene);
});

describe('Look inside Pondo', () => {
  it('starts closed, with the normal project text and no 3D', () => {
    render(<App />);
    expect(pondo().getByRole('link', { name: 'Open the app: Pondo' })).toBeInTheDocument();
    expect(createScene).not.toHaveBeenCalled();
  });

  it('opens in 3D and walks through every layer', async () => {
    render(<App />);
    open();
    await screen.findByText('Drag to turn. Click a layer.');
    expect(pondo().getByRole('button', { name: 'Screens' })).toHaveFocus();
    for (const [i, layer] of layers.entries()) {
      expect(pondo().getByText(layer.text)).toBeInTheDocument();
      expect(pondo().getByRole('link', { name: `See the code: ${layer.file}` })).toHaveAttribute('href', layer.href);
      await waitFor(() => expect(scene.select).toHaveBeenLastCalledWith(i));
      if (i < layers.length - 1) fireEvent.click(pondo().getByRole('button', { name: 'Next layer' }));
    }
    fireEvent.click(pondo().getByRole('button', { name: 'Start again' }));
    expect(pondo().getByText(layers[0].text)).toBeInTheDocument();
  });

  it('shows the layer a visitor clicks in the 3D view', async () => {
    render(<App />);
    open();
    await screen.findByText('Drag to turn. Click a layer.');
    act(() => createScene.mock.calls[0][2](2));
    expect(pondo().getByText(layers[2].text)).toBeInTheDocument();
  });

  it.each([
    ['the close button', () => fireEvent.click(pondo().getByRole('button', { name: 'Close it up' }))],
    ['Escape', () => fireEvent.keyDown(document.activeElement!, { key: 'Escape' })],
  ])('closes with %s, frees the 3D view and returns focus', async (_name, close) => {
    render(<App />);
    open();
    await screen.findByText('Drag to turn. Click a layer.');
    close();
    await waitFor(() => expect(pondo().getByRole('button', { name: 'Look inside' })).toHaveFocus());
    expect(scene.dispose).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['reduced motion', true, false],
    ['a phone', false, true],
  ])('uses the still version with %s', (_name, reduce, phone) => {
    setReducedMotion(reduce, phone);
    render(<App />);
    open();
    expect(pondo().getByText(layers[0].text)).toBeInTheDocument();
    expect(document.querySelector('canvas.stage3d')).toBeNull();
    expect(createScene).not.toHaveBeenCalled();
  });

  it('falls back to the still version when 3D cannot start or crashes', async () => {
    createScene.mockRejectedValueOnce(new Error('no WebGL'));
    const { unmount } = render(<App />);
    open();
    await waitFor(() => expect(document.querySelector('.flat')).not.toBeNull());
    expect(pondo().getByText(layers[0].text)).toBeInTheDocument();
    unmount();

    render(<App />);
    open();
    await screen.findByText('Drag to turn. Click a layer.');
    act(() => createScene.mock.calls[1][3]());
    expect(document.querySelector('.flat')).not.toBeNull();
    expect(scene.dispose).toHaveBeenCalled();
  });
});

describe('Look inside DAGUI', () => {
  const dagui = () => within(document.getElementById('project-dagui')!);
  const openDagui = () => fireEvent.click(dagui().getByRole('button', { name: 'Look inside' }));

  it('walks through every step and names the four checks at the end', async () => {
    render(<App />);
    openDagui();
    await dagui().findByText('688 real packages. Drag to turn.');
    for (const [i, step] of steps.entries()) {
      expect(dagui().getByText(step.text)).toBeInTheDocument();
      expect(dagui().getByRole('link', { name: `See the code: ${step.file}` })).toHaveAttribute('href', step.href);
      await waitFor(() => expect(scene.select).toHaveBeenLastCalledWith(i));
      if (i < steps.length - 1) fireEvent.click(dagui().getByRole('button', { name: 'Next step' }));
    }
    for (const check of checks) expect(dagui().getByText(check.name)).toBeInTheDocument();
  });

  it('uses the still version on a phone', async () => {
    setReducedMotion(false, true);
    render(<App />);
    openDagui();
    await waitFor(() => expect(document.querySelector('#project-dagui .plate canvas.stage3d')).not.toBeNull());
    expect(createScene).not.toHaveBeenCalled();
  });

  it('can be open at the same time as Pondo without mixing them up', async () => {
    render(<App />);
    open();
    openDagui();
    await dagui().findByText('688 real packages. Drag to turn.');
    fireEvent.click(dagui().getByRole('button', { name: 'Next step' }));
    expect(dagui().getByText(steps[1].text)).toBeInTheDocument();
    expect(pondo().getByText(layers[0].text)).toBeInTheDocument();
  });

  it('is built from the real lockfile numbers the text mentions', () => {
    expect(edges).toHaveLength(2275);
    expect(needsRayon.size).toBe(3);
    expect(new Set(shell)).toEqual(new Set([0, 1, 2, 3, 4]));
    for (const formation of formations) {
      expect(formation).toHaveLength(688);
      expect(formation.flat().every(Number.isFinite)).toBe(true);
    }
  });
});
