import { describe, it, expect } from 'vitest';
import { content } from '../src/content';

describe('content integrity & anti-goals', () => {
  it('uses approved identity and 6 featured projects', () => {
    expect(content.name).toBe('MJ BALTASAR');
    expect(content.kicker).toBe('NOW PRESENTING');
    expect(content.title).toBe('Software Developer / Programmer');
    expect(content.title.toLowerCase()).not.toContain('rust');
    expect(content.slots).toHaveLength(6);
    expect(content.slots.map((s) => s.slug)).toEqual([
      'dagui',
      'agentcompgui',
      'moss-run',
      'kaioken-ag',
      'pondo',
      'brannygoose',
    ]);
    expect(content.slots.map((s) => s.channel)).toEqual([
      'CH 01',
      'CH 02',
      'CH 03',
      'CH 04',
      'CH 05',
      'CH 06',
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

  it('includes verified CV dossier data and 11 TV channels with distinct project themes', () => {
    expect(content.channels).toHaveLength(11);
    expect(content.channels.map((ch) => ch.id)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(content.channels.slice(5).map((ch) => ch.theme)).toEqual([
      'dagui',
      'agentcompgui',
      'moss-run',
      'kaioken-ag',
      'pondo',
      'brannygoose',
    ]);
    expect(content.channels.slice(5).map((ch) => ch.ambientMode)).toEqual([
      'dagui',
      'agentcompgui',
      'moss-run',
      'kaioken-ag',
      'pondo',
      'brannygoose',
    ]);

    expect(content.cv.experience).toHaveLength(4);
    expect(content.cv.experience.map((e) => e.org)).toEqual([
      'Salenga Law Firm',
      'Lamina Studios, LLC',
      'TJB Achacon Store',
      'BG Communication Services',
    ]);
    expect(content.cv.research.map((r) => r.name)).toEqual(['Eatsplorer', 'MayonMergeTD']);
    expect(content.cv.education.school).toContain('Bicol University');
    expect(content.cv.leadership.map((l) => l.org)).toEqual([
      'Google Developer Groups on Campus (GDGoC)',
      'ACCESS Student Consortium',
    ]);
  });

  it('contains zero forbidden terms or personal phone number', () => {
    const serialized = JSON.stringify(content).toLowerCase();
    for (const bad of [
      'bitcoin',
      'lightning',
      'moreinlaw',
      'bicol-u.edu.ph',
      'payments',
      'payment',
      'xbtpay',
      'paywall',
      '+63 915',
      '624 6643',
    ]) {
      expect(serialized).not.toContain(bad);
    }
  });
});
