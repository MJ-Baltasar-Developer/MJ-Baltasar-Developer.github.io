import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { layers } from '../src/components/pondo-inside/layers';
import { setReducedMotion } from './setup';

const scene = { select: vi.fn(), close: vi.fn((done: () => void) => done()), dispose: vi.fn() };
const createScene = vi.fn();
vi.mock('../src/components/pondo-inside/scene', () => ({ createScene: (...args: unknown[]) => createScene(...args) }));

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
      expect(scene.select).toHaveBeenLastCalledWith(i);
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
