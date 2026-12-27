import { useState } from 'react';
import { experience, leadership, otherAwards, profile, research } from './content';
import { AmbientCanvas } from './components/AmbientCanvas';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { ContactLinks, EntryList } from './components/shared';

export default function App() {
  const [moving, setMoving] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  return (
    <div className={moving ? 'site moving' : 'site still'}>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <Hero moving={moving} onToggleMotion={() => setMoving(!moving)} />
      <main>
        <Projects moving={moving} />
        <TechStack moving={moving} />
        <section className="section" id="experience">
          <h2>Experience</h2>
          <EntryList entries={experience} />
          <h2>Research and education</h2>
          <EntryList entries={research} />
          <h2>Leadership</h2>
          <EntryList entries={leadership} />
          <h2>Other awards</h2>
          <ul className="awards">
            {otherAwards.map((award) => (
              <li key={award}>{award}</li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="contact" id="contact">
        <AmbientCanvas scene="rays" moving={moving} />
        <h2>Let’s talk</h2>
        <p>{profile.aiLine}</p>
        <ContactLinks />
      </footer>
    </div>
  );
}
