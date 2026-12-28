import { DaguiInside } from './dagui-inside/DaguiInside';
import { PondoInside } from './pondo-inside/PondoInside';
import { projects, type Project } from '../content';
import { AmbientCanvas } from './AmbientCanvas';
import { Tech, pointerTilt } from './shared';

function ProjectLinks({ project }: { project: Project }) {
  const { name, live, download, video, source } = project;
  return (
    <div className="links">
      {live && (
        <a className="button" href={live.href} target="_blank" rel="noreferrer" aria-label={`${live.label}: ${name}`}>
          {live.label}
        </a>
      )}
      {download && (
        <a
          className={live ? 'button quiet' : 'button'}
          href={download}
          target="_blank"
          rel="noreferrer"
          aria-label={`Download ${name}`}
        >
          Download
        </a>
      )}
      {video && (
        <a className="button" href={video} target="_blank" rel="noreferrer" aria-label={`Watch the ${name} video`}>
          Watch the video
        </a>
      )}
      {source && (
        <a
          className="button quiet"
          href={source}
          target="_blank"
          rel="noreferrer"
          aria-label={`Source code for ${name}`}
        >
          Source code
        </a>
      )}
    </div>
  );
}

export function Projects({ moving }: { moving: boolean }) {
  return (
    <section className="section" id="work">
      <h2>Shipped projects</h2>
      {projects.map((project) => {
        const text = (
          <div className="project-text">
            <span className={`badge badge-${project.status.toLowerCase()}`}>
              {project.status}
              {project.version && ` ${project.version}`}
            </span>
            <h3>{project.name}</h3>
            <p className="summary">{project.summary}</p>
            <p>{project.detail}</p>
            <p className="muted">{project.platforms}</p>
            <ul className="tech-list" aria-label={`${project.name} tech stack`}>
              {project.stack.map((name) => (
                <Tech key={name} name={name} />
              ))}
            </ul>
            <ProjectLinks project={project} />
          </div>
        );
        if (project.slug === 'dagui')
          return (
            <DaguiInside key="dagui" project={project} moving={moving}>
              {text}
            </DaguiInside>
          );
        if (project.slug === 'pondo')
          return (
            <PondoInside key="pondo" project={project} moving={moving}>
              {text}
            </PondoInside>
          );
        return (
          <article className="project" id={`project-${project.slug}`} key={project.slug}>
            <div className={`plate plate-${project.slug}`} {...pointerTilt(moving)}>
              <AmbientCanvas scene={project.slug} moving={moving} />
              <img {...project.image} loading="lazy" />
            </div>
            {text}
          </article>
        );
      })}
    </section>
  );
}
