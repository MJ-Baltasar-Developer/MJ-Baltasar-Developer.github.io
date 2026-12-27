import type { PointerEvent } from 'react';
import { logos, profile, type Entry } from '../content';

export function Tech({ name }: { name: string }) {
  const logo = logos[name];
  return (
    <li className="tech">
      {logo && <img src={`./logos/${logo}`} alt="" width="24" height="24" loading="lazy" />}
      <span>{name}</span>
    </li>
  );
}

export function ContactLinks() {
  return (
    <div className="links">
      <a className="button" href={profile.links.email}>
        Email me
      </a>
      <a className="button quiet" href={profile.links.linkedin} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a className="button quiet" href={profile.links.github} target="_blank" rel="noreferrer">
        GitHub
      </a>
    </div>
  );
}

export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <div className="entries">
      {entries.map((entry) => (
        <article key={entry.title}>
          <div>
            <h3>{entry.title}</h3>
            <p className="muted">{entry.meta}</p>
          </div>
          <p>{entry.summary}</p>
        </article>
      ))}
    </div>
  );
}

/** Lets CSS follow the mouse through --x and --y, each from -0.5 to 0.5. Touch is ignored. */
export function pointerTilt(moving: boolean) {
  const set = (el: HTMLElement, x: number, y: number) => {
    el.style.setProperty('--x', x.toFixed(3));
    el.style.setProperty('--y', y.toFixed(3));
  };
  return {
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (!moving || event.pointerType !== 'mouse') return;
      const box = event.currentTarget.getBoundingClientRect();
      set(
        event.currentTarget,
        (event.clientX - box.left) / box.width - 0.5,
        (event.clientY - box.top) / box.height - 0.5,
      );
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => set(event.currentTarget, 0, 0),
  };
}
