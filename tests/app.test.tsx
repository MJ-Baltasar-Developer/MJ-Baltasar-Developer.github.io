import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import { content } from '../src/content';
import App from '../src/App';
import { ProgrammeSection } from '../src/components/ProgrammeSection';

function mockViewport({ isDesktop, reducedMotion = false }: { isDesktop: boolean; reducedMotion?: boolean }) {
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
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('App — Step 1 full Broadcast portfolio integration', () => {
  it('renders all 4 featured projects with 16:9 screenshots, approved copy, repo links, Moss-Run play link, toolbox, AI honesty, and sign-off footer', () => {
    mockViewport({ isDesktop: true });
    const { container } = render(<App />);

    // Tonight's Programme section
    const programmeSection = document.getElementById('programme');
    expect(programmeSection).toBeInTheDocument();
    expect(
      within(programmeSection!).getByRole('heading', { name: /tonight's programme/i }),
    ).toBeInTheDocument();

    for (const slot of content.slots) {
      const card = document.getElementById(`project-${slot.slug}`);
      expect(card, `Missing card #project-${slot.slug}`).toBeInTheDocument();

      // 16:9 CRT-framed screenshot image
      const img = within(card!).getByAltText(slot.screenshotAlt);
      expect(img).toHaveAttribute('src', slot.screenshotSrc);
      expect(img).toHaveAttribute('loading', 'lazy');

      // Time & channel badge
      expect(within(card!).getByText(`${slot.time} · ${slot.channel}`)).toBeInTheDocument();

      // Title & external repo link
      expect(within(card!).getByRole('heading', { name: slot.name })).toBeInTheDocument();
      const repoLink = within(card!).getByRole('link', { name: /view repo/i });
      expect(repoLink).toHaveAttribute('href', slot.repo);
      expect(repoLink).toHaveAttribute('target', '_blank');
      expect(repoLink.getAttribute('rel')).toContain('noreferrer');

      // Verbatim description & all extras
      expect(within(card!).getByText(slot.desc)).toBeInTheDocument();
      for (const extra of slot.extras) {
        expect(within(card!).getByText(extra.label)).toBeInTheDocument();
        expect(within(card!).getByText(extra.text)).toBeInTheDocument();
      }

      // Moss-Run PLAY IT NOW button
      if (slot.play) {
        const playLink = within(card!).getByRole('link', { name: /play it now/i });
        expect(playLink).toHaveAttribute('href', slot.play);
        expect(playLink).toHaveAttribute('target', '_blank');
        expect(playLink.getAttribute('rel')).toContain('noreferrer');
      } else {
        expect(within(card!).queryByRole('link', { name: /play it now/i })).not.toBeInTheDocument();
      }

      // Tech chips
      for (const chip of slot.chips) {
        expect(within(card!).getByText(chip)).toBeInTheDocument();
      }
    }

    // Toolbox section (all 5 Control Room panels)
    const toolboxSection = document.getElementById('toolbox');
    expect(toolboxSection).toBeInTheDocument();
    expect(
      within(toolboxSection!).getByRole('heading', { name: /the toolbox/i }),
    ).toBeInTheDocument();

    for (const group of content.toolbox) {
      expect(within(toolboxSection!).getByText(group.group)).toBeInTheDocument();
      for (const item of group.items) {
        expect(within(toolboxSection!).getByText(item)).toBeInTheDocument();
      }
    }

    // About / AI Honesty section
    const aboutSection = document.getElementById('about');
    expect(aboutSection).toBeInTheDocument();
    expect(
      within(aboutSection!).getByRole('heading', { name: /ai honesty & craft/i }),
    ).toBeInTheDocument();
    expect(within(aboutSection!).getByText(content.aiLine)).toBeInTheDocument();

    // Sign-Off Footer
    const footer = document.getElementById('contact');
    expect(footer).toBeInTheDocument();
    expect(within(footer!).getByText('OPEN TO POSITIONS')).toBeInTheDocument();
    expect(within(footer!).getByRole('link', { name: /email/i })).toHaveAttribute(
      'href',
      content.links.email,
    );
    expect(within(footer!).getByRole('link', { name: /linkedin/i })).toHaveAttribute(
      'href',
      content.links.linkedin,
    );
    expect(within(footer!).getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      content.links.github,
    );
    expect(within(footer!).getByText(content.signoff)).toBeInTheDocument();

    // Broadcast Dossier (CV) section
    const dossierSection = document.getElementById('dossier');
    expect(dossierSection).toBeInTheDocument();
    expect(
      within(dossierSection!).getByRole('heading', { name: /experience, research/i }),
    ).toBeInTheDocument();
    expect(within(dossierSection!).getByText(/Salenga Law Firm/i)).toBeInTheDocument();
    expect(within(dossierSection!).getByText(/Lamina Studios, LLC/i)).toBeInTheDocument();
    expect(within(dossierSection!).getAllByText(/Eatsplorer/i).length).toBeGreaterThanOrEqual(1);
    expect(within(dossierSection!).getAllByText(/Bicol University/i).length).toBeGreaterThanOrEqual(1);

    // Anti-goals: never print raw email address, phone number, or forbidden terms
    const renderedText = (container.textContent ?? '').toLowerCase();
    expect(renderedText).not.toContain('mjbaltasar0428@gmail.com');
    for (const forbidden of [
      'bitcoin',
      'lightning',
      'payments',
      'payment',
      'xbtpay',
      'paywall',
      'moreinlaw',
      'bicol-u.edu.ph',
      '+63 915',
      '624 6643',
    ]) {
      expect(renderedText).not.toContain(forbidden);
    }
  });

  it('smooth-scrolls to the matching dossier section when SCROLL TO DOSSIER is clicked on a CV channel', () => {
    mockViewport({ isDesktop: false });
    render(<App />);

    const dossierEl = document.getElementById('dossier')!;
    const scrollIntoView = vi.fn();
    dossierEl.scrollIntoView = scrollIntoView;

    fireEvent.click(screen.getByRole('button', { name: '⏻ POWER ON' }));
    fireEvent.click(screen.getByRole('button', { name: /CH 01/i }));
    fireEvent.click(screen.getByRole('button', { name: /scroll to dossier/i }));

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  });

  it('applies sibling dimming on desktop 3D hover/focus and stays static when enable3D is false', () => {
    const { container, rerender } = render(
      <ProgrammeSection slots={content.slots} enable3D={true} />,
    );

    const grid = container.querySelector('.programme-grid')!;
    const firstCard = document.getElementById('project-dagui')!;

    fireEvent.mouseEnter(firstCard);
    expect(grid).toHaveClass('dim-others');
    expect(firstCard).toHaveClass('hovered');

    fireEvent.mouseLeave(firstCard);
    expect(grid).not.toHaveClass('dim-others');
    expect(firstCard).not.toHaveClass('hovered');

    // Static phone / reduced-motion mode: no dimming or tilt
    rerender(<ProgrammeSection slots={content.slots} enable3D={false} />);
    const staticGrid = container.querySelector('.programme-grid')!;
    const staticCard = document.getElementById('project-dagui')!;
    fireEvent.mouseEnter(staticCard);
    expect(staticGrid).not.toHaveClass('dim-others');
    expect(staticCard).not.toHaveClass('hovered');
  });
});
