import { describe, it, expect } from 'vitest';
import { content } from '../src/content';

describe('content integrity & anti-goals', () => {
  it('uses approved identity and 4 featured projects', () => {
    expect(content.name).toBe('MJ BALTASAR');
    expect(content.kicker).toBe('NOW PRESENTING');
    expect(content.title).toBe('Software Developer / Programmer');
    expect(content.title.toLowerCase()).not.toContain('rust');
    expect(content.slots).toHaveLength(4);
    expect(content.slots.map((s) => s.slug)).toEqual([
      'dagui',
      'agentcompgui',
      'moss-run',
      'kaioken-ag',
    ]);
    expect(content.slots.map((s) => s.channel)).toEqual([
      'CH 01',
      'CH 02',
      'CH 03',
      'CH 04',
    ]);
  });

  it('includes required links, screenshot metadata, toolbox groups, and hologram config', () => {
    expect(content.links.email).toBe('mailto:mjbaltasar0428@gmail.com');
    expect(content.links.github).toBe('https://github.com/MJ-Baltasar-Developer');
    expect(content.links.linkedin).toBe(
      'https://www.linkedin.com/in/manuel-james-baltasar-8b3575352/',
    );
    expect(content.toolbox).toHaveLength(5);

    for (const slot of content.slots) {
      expect(slot.shortSummary.length).toBeGreaterThan(10);
      expect(slot.screenshotSrc).toBe(`./screenshots/${slot.slug}.webp`);
      expect(slot.screenshotAlt.length).toBeGreaterThan(10);
    }

    expect(content.holograms).toEqual({
      enabled: true,
      leftSrc: './holograms/mj-portrait-cutout.png',
      leftAlt: expect.any(String),
      rightSrc: './holograms/mj-playful-cutout.png',
      rightAlt: expect.any(String),
    });
  });

  it('contains zero forbidden terms', () => {
    const serialized = JSON.stringify(content).toLowerCase();
    for (const bad of ['bitcoin', 'lightning', 'moreinlaw', 'bicol-u.edu.ph', 'payments']) {
      expect(serialized).not.toContain(bad);
    }
  });
});
