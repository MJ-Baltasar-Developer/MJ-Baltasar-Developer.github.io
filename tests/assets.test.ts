import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { content } from '../src/content';

describe('local image assets', () => {
  it('has an existing non-empty screenshot file for every project slot', () => {
    for (const slot of content.slots) {
      const filePath = path.resolve(process.cwd(), 'public', slot.screenshotSrc.replace(/^\.?\//, ''));
      expect(fs.existsSync(filePath), `Missing ${filePath}`).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(1000);
    }
  });

  it('has both background-removed hologram cutouts', () => {
    for (const src of [content.holograms.leftSrc, content.holograms.rightSrc]) {
      const filePath = path.resolve(process.cwd(), 'public', src.replace(/^\.?\//, ''));
      expect(fs.existsSync(filePath), `Missing ${filePath}`).toBe(true);
      expect(fs.statSync(filePath).size).toBeGreaterThan(1000);
    }
  });
});
