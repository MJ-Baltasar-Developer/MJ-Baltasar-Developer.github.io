import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import * as content from '../src/content';

const { profile, projects, techStack, logos, experience, research, leadership } = content;
const file = (src: string) => path.resolve('public', src.replace(/^\.\//, ''));

describe('content', () => {
  it('uses the full name and the approved contact links', () => {
    expect(profile.name).toBe('Manuel James Baltasar');
    expect(profile.links).toEqual({
      email: 'mailto:mjbaltasar0428@gmail.com',
      linkedin: 'https://www.linkedin.com/in/manuel-james-baltasar-8b3575352/',
      github: 'https://github.com/MJ-Baltasar-Developer',
    });
  });

  it('puts the strongest projects first and gives every project somewhere to go', () => {
    expect(projects.map((p) => p.slug)).toEqual([
      'pondo',
      'roxas',
      'dagui',
      'moss-run',
      'kaioken-ag',
      'brannygoose',
    ]);
    for (const p of projects) {
      expect(Boolean(p.live), p.name).toBe(p.status === 'Live');
      for (const url of [p.live?.href, p.download, p.video, p.source].filter(Boolean)) expect(url).toMatch(/^https:\/\//);
      expect(p.live ?? p.download ?? p.video, p.name).toBeTruthy();
    }
  });

  it('keeps all jobs, research and leadership', () => {
    expect(experience.map((e) => e.meta.split(',')[0])).toEqual([
      'Salenga Law Firm',
      'Lamina Studios',
      'TJB Achacon Store',
      'BG Communication Services',
    ]);
    expect(research).toHaveLength(3);
    expect(leadership).toHaveLength(2);
  });

  it('has a file for every screenshot, photo and logo', () => {
    const files = [
      ...projects.map((p) => p.image.src),
      './mj-portrait.webp',
      './mj-juggle.webp',
      './preview.jpg',
      './favicon.svg',
      ...Object.values(logos).map((l) => `./logos/${l}`),
    ];
    for (const src of files) expect(fs.existsSync(file(src)), src).toBe(true);
  });

  it('shows text only for technologies known to have no logo', () => {
    const names = new Set([...techStack.flatMap((g) => g.items), ...projects.flatMap((p) => p.stack)]);
    expect([...names].filter((n) => !logos[n]).sort()).toEqual(['SQL', 'Yjs', 'egui', 'llama.cpp']);
  });

  it('contains none of the terms MJ wants kept off the site', () => {
    const text = JSON.stringify(content).toLowerCase();
    for (const bad of [
      'bitcoin',
      'lightning',
      'moreinlaw',
      'bicol-u.edu.ph',
      'payment',
      'xbtpay',
      'paywall',
      '+63 915',
      '624 6643',
    ]) {
      expect(text).not.toContain(bad);
    }
  });
});
