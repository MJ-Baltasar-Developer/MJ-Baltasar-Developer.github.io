// "Look inside" a project: a 3D view on larger screens, and a still picture with the same
// text on phones, with reduced motion, or when 3D cannot run. The scene loads only on click.
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { AmbientCanvas } from '../AmbientCanvas';
import { Tech, pointerTilt } from '../shared';
import type { Project } from '../../content';
import './inside.css';

export interface InsideStep {
  name: string;
  tech: string[];
  text: string;
  file: string;
  href: string;
}

export interface InsideScene {
  select(step: number): void;
  close(done: () => void): void;
  dispose(): void;
}

export type CreateScene = (
  canvas: HTMLCanvasElement,
  tags: HTMLElement[],
  onPick: (step: number) => void,
  onLost: () => void,
) => Promise<InsideScene>;

export interface InsideProps {
  project: Project;
  moving: boolean;
  /** The normal project text, shown while the view is closed. */
  children: ReactNode;
}

interface Props extends InsideProps {
  intro: string;
  hint: string;
  nextLabel: string;
  steps: InsideStep[];
  /** Labels that the scene moves around. One label per step lights up with its step. */
  tags: string[];
  loadScene: () => Promise<{ createScene: CreateScene }>;
  still: (step: number) => ReactNode;
  extra?: (step: number) => ReactNode;
}

const wants3D = (moving: boolean) => moving && !matchMedia('(max-width: 760px)').matches;

export function InsideProject({
  project,
  moving,
  children,
  intro,
  hint,
  nextLabel,
  steps,
  tags: labels,
  loadScene,
  still,
  extra,
}: Props) {
  const [mode, setMode] = useState<'closed' | 'loading' | '3d' | 'flat'>('closed');
  const [picked, setPicked] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null),
    tags = useRef<HTMLSpanElement[]>([]),
    scene = useRef<InsideScene>(null);
  const article = useRef<HTMLElement>(null),
    opener = useRef<HTMLButtonElement>(null),
    first = useRef<HTMLButtonElement>(null),
    touched = useRef(false);
  const open = mode !== 'closed',
    solid = mode === 'loading' || mode === '3d';

  useEffect(() => {
    if (!solid) return;
    let off = false;
    loadScene()
      .then((m) => (off ? undefined : m.createScene(canvas.current!, tags.current, setPicked, () => setMode('flat'))))
      .then((s) => {
        if (!s) return;
        if (off) return s.dispose();
        scene.current = s;
        setMode('3d');
      })
      .catch(() => {
        if (!off) setMode('flat');
      });
    return () => {
      off = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [solid]);
  useEffect(() => {
    if (mode === '3d') scene.current?.select(picked);
  }, [picked, mode]);
  useEffect(() => {
    if (open) {
      touched.current = true;
      first.current?.focus({ preventScroll: true });
      article.current?.scrollIntoView?.({ block: 'start', behavior: moving ? 'smooth' : 'auto' });
    } else if (touched.current) opener.current?.focus({ preventScroll: true });
  }, [open]); // Only opening and closing may move focus.
  useEffect(() => {
    if (!moving && solid) setMode('flat');
  }, [moving, solid]);

  const close = () =>
    scene.current && mode === '3d' ? scene.current.close(() => setMode('closed')) : setMode('closed');
  const step = (i: number) => setPicked((i + steps.length) % steps.length);

  return (
    <article
      ref={article}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') close();
      }}
      className={`project ${open ? 'inside' : ''}`}
      id={`project-${project.slug}`}
    >
      <div className={`plate plate-${project.slug} mode-${mode}`} {...pointerTilt(moving && !open)}>
        <AmbientCanvas scene={project.slug} moving={moving && !open} />
        {mode === 'flat' ? (
          <Suspense fallback={null}>{still(picked)}</Suspense>
        ) : (
          <img {...project.image} loading="lazy" />
        )}
        {solid && (
          <>
            <canvas ref={canvas} className="stage3d" aria-hidden="true" />
            {labels.map((label, i) => (
              <span
                key={label}
                ref={(e) => {
                  if (e) tags.current[i] = e;
                }}
                className={`tag3d ${labels.length === 1 || i === picked ? 'on' : ''}`}
                aria-hidden="true"
              >
                {label}
              </span>
            ))}
          </>
        )}
        {!open && (
          <button
            ref={opener}
            type="button"
            className="button look"
            onClick={() => {
              setPicked(0);
              setMode(wants3D(moving) ? 'loading' : 'flat');
            }}
          >
            Look inside
          </button>
        )}
        {mode === '3d' && <p className="hint">{hint}</p>}
      </div>
      {open ? (
        <div className="panel">
          <h3>Inside {project.name}</h3>
          <p>{intro}</p>
          <div className="links">
            <button type="button" className="button" onClick={() => step(picked + 1)}>
              {picked === steps.length - 1 ? 'Start again' : nextLabel}
            </button>
            <button type="button" className="button quiet" onClick={close}>
              Close it up
            </button>
          </div>
          <ol>
            {steps.map((l, i) => (
              <li key={l.name} className={i === picked ? 'on' : ''}>
                <button
                  ref={i === 0 ? first : undefined}
                  type="button"
                  aria-expanded={i === picked}
                  onClick={() => setPicked(i)}
                >
                  {l.name}
                </button>
                {i === picked && (
                  <div>
                    <p>{l.text}</p>
                    {extra?.(i)}
                    <ul className="tech-list">
                      {l.tech.map((t) => (
                        <Tech key={t} name={t} />
                      ))}
                    </ul>
                    <a href={l.href} target="_blank" rel="noreferrer">
                      See the code: {l.file}
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      ) : (
        children
      )}
    </article>
  );
}
