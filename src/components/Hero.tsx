import { profile, projects } from '../content';
import { AmbientCanvas } from './AmbientCanvas';
import { ContactLinks, pointerTilt } from './shared';

export function Hero({ moving, onToggleMotion }: { moving: boolean; onToggleMotion: () => void }) {
  const live = projects.filter((project) => project.live);
  return (
    <header className="hero" {...pointerTilt(moving)}>
      <AmbientCanvas scene="rays" moving={moving} />
      <div className="topbar">
        <b>{profile.name}</b>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <button type="button" className="motion" onClick={onToggleMotion}>
            {moving ? 'Pause motion' : 'Play motion'}
          </button>
        </nav>
      </div>
      <div className="hero-grid">
        <div className="intro">
          <h1>
            {profile.name} <span>{profile.role}</span>
          </h1>
          <p className="lead">{profile.pitch}</p>
          <ContactLinks />
          <p>{profile.location}. Open to positions.</p>
        </div>
        <div className="hero-scene">
          {live.map((project, index) => (
            <a
              key={project.slug}
              className={`float float-${index}`}
              href={project.live!.href}
              target="_blank"
              rel="noreferrer"
            >
              <img src={project.image.src} alt="" width={project.image.width} height={project.image.height} />
              <span>
                {project.live!.label === 'Play it' ? 'Play' : 'Open'} {project.name}
              </span>
            </a>
          ))}
          <img
            className="portrait"
            src="./mj-portrait.webp"
            alt={`Portrait of ${profile.name}`}
            width="1080"
            height="2196"
          />
        </div>
      </div>
    </header>
  );
}
