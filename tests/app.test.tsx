import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App';
import { experience, leadership, otherAwards, profile, projects, research, techStack } from '../src/content';
import { setReducedMotion } from './setup';

describe('App', () => {
  it('opens with the full name, role, contact links and the live projects', () => {
    render(<App />);
    const hero = screen.getByRole('banner');
    expect(within(hero).getByRole('heading', { level: 1 })).toHaveTextContent(
      'Manuel James Baltasar Software developer',
    );
    expect(within(hero).getByRole('link', { name: 'Email me' })).toHaveAttribute('href', profile.links.email);
    for (const p of projects.filter((x) => x.live)) {
      expect(within(hero).getByRole('link', { name: new RegExp(`(Open|Play) ${p.name}`) })).toHaveAttribute(
        'href',
        p.live!.href,
      );
    }
  });

  it('shows every project with its status, screenshot, stack and working links', () => {
    render(<App />);
    for (const p of projects) {
      const card = within(document.getElementById(`project-${p.slug}`)!);
      expect(card.getByRole('heading', { name: p.name })).toBeInTheDocument();
      expect(card.getByText([p.status, p.version].filter(Boolean).join(' '))).toBeInTheDocument();
      expect(card.getByAltText(p.image.alt)).toHaveAttribute('src', p.image.src);
      for (const tech of p.stack) expect(card.getByText(tech)).toBeInTheDocument();
      const hrefs = card.getAllByRole('link').map((a) => a.getAttribute('href'));
      expect(hrefs).toEqual([p.live?.href, p.download, p.video, p.source].filter(Boolean));
      for (const a of card.getAllByRole('link')) expect(a).toHaveAttribute('rel', 'noreferrer');
    }
  });

  it('shows the whole tech stack and CV', () => {
    render(<App />);
    const stack = within(document.getElementById('stack')!);
    for (const { group, items } of techStack) {
      const list = within(stack.getByRole('list', { name: group }));
      for (const item of items) expect(list.getByText(item)).toBeInTheDocument();
    }
    const cv = within(document.getElementById('experience')!);
    for (const e of [...experience, ...research, ...leadership]) expect(cv.getByText(e.summary)).toBeInTheDocument();
    for (const award of otherAwards) expect(cv.getByText(award)).toBeInTheDocument();
  });

  it('has a section for every menu link', () => {
    render(<App />);
    for (const a of within(screen.getByRole('navigation')).getAllByRole('link')) {
      expect(document.querySelector(a.getAttribute('href')!)).not.toBeNull();
    }
  });

  it('pauses and resumes motion', () => {
    const { container } = render(<App />);
    expect(container.firstChild).toHaveClass('moving');
    fireEvent.click(screen.getByRole('button', { name: 'Pause motion' }));
    expect(container.firstChild).toHaveClass('still');
    fireEvent.click(screen.getByRole('button', { name: 'Play motion' }));
    expect(container.firstChild).toHaveClass('moving');
  });

  it('starts still when the visitor prefers reduced motion', () => {
    setReducedMotion(true);
    const { container } = render(<App />);
    expect(container.firstChild).toHaveClass('still');
  });

  it('never prints the email address as text', () => {
    const { container } = render(<App />);
    expect(container.textContent).not.toContain('@');
  });
});
