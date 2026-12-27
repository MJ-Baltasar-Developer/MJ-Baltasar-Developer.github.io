import type { CSSProperties } from 'react';
import { logos, techStack } from '../content';
import { AmbientCanvas } from './AmbientCanvas';
import { Tech } from './shared';

const juggled = ['Rust', 'React', 'TypeScript', 'Python', 'Docker', 'Tauri'];

export function TechStack({ moving }: { moving: boolean }) {
  return (
    <section className="stack" id="stack">
      <AmbientCanvas scene="orbits" moving={moving} />
      <div className="juggle" aria-hidden="true">
        {juggled.map((name, index) => (
          <i key={name} style={{ '--i': index } as CSSProperties}>
            <b>
              <img src={`./logos/${logos[name]}`} alt="" width="30" height="30" />
            </b>
          </i>
        ))}
        <span className="stand" />
        <img className="juggler" src="./mj-juggle.webp" alt="" width="850" height="1170" loading="lazy" />
      </div>
      <div className="stack-text">
        <h2>Tech stack</h2>
        <div className="stack-groups">
          {techStack.map(({ group, items }) => (
            <div key={group}>
              <h3>{group}</h3>
              <ul className="tech-list" aria-label={group}>
                {items.map((name) => (
                  <Tech key={name} name={name} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
