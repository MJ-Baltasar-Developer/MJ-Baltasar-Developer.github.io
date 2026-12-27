// "Look inside" for Pondo: a 3D view on larger screens, and a still picture with the same
// text on phones, with reduced motion, or when 3D cannot run.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AmbientCanvas } from '../AmbientCanvas';
import { Tech, pointerTilt } from '../shared';
import type { Project } from '../../content';
import { layers } from './layers';
import type { PondoScene } from './scene';
import './pondo-inside.css';

const wants3D = (moving: boolean) => moving && !matchMedia('(max-width: 760px)').matches;

export function PondoInside({ project, moving, children }: { project: Project; moving: boolean; children: ReactNode }) {
  const [mode, setMode] = useState<'closed' | 'loading' | '3d' | 'flat'>('closed');
  const [picked, setPicked] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null),
    tags = useRef<HTMLSpanElement[]>([]),
    scene = useRef<PondoScene>(null);
  const article = useRef<HTMLElement>(null),
    opener = useRef<HTMLButtonElement>(null),
    first = useRef<HTMLButtonElement>(null),
    touched = useRef(false);
  const open = mode !== 'closed',
    solid = mode === 'loading' || mode === '3d';

  useEffect(() => {
    if (!solid) return;
    let off = false;
    import('./scene')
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
  const step = (i: number) => setPicked((i + layers.length) % layers.length);

  return (
    <article
      ref={article}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') close();
      }}
      className={`project ${open ? 'inside' : ''}`}
      id="project-pondo"
    >
      <div className={`plate plate-pondo mode-${mode}`} {...pointerTilt(moving && !open)}>
        <AmbientCanvas scene="pondo" moving={moving && !open} />
        {mode === 'flat' ? (
          <div className="flat">
            {layers.map((l, i) => (
              <div key={l.name} className={`sheet sheet-${i} ${i === picked ? 'on' : ''}`}>
                {i === 0 ? <img src={project.image.src} alt="" /> : <b>{l.name}</b>}
              </div>
            ))}
          </div>
        ) : (
          <img {...project.image} loading="lazy" />
        )}
        {solid && (
          <>
            <canvas ref={canvas} className="stage3d" aria-hidden="true" />
            {layers.map((l, i) => (
              <span
                key={l.name}
                ref={(e) => {
                  if (e) tags.current[i] = e;
                }}
                className={`tag3d ${i === picked ? 'on' : ''}`}
                aria-hidden="true"
              >
                {l.name}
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
        {mode === '3d' && <p className="hint">Drag to turn. Click a layer.</p>}
      </div>
      {open ? (
        <div className="panel">
          <h3>Inside Pondo</h3>
          <p>Follow one entry, ₱250.50 for groceries, from the screen down.</p>
          <div className="links">
            <button type="button" className="button" onClick={() => step(picked + 1)}>
              {picked === layers.length - 1 ? 'Start again' : 'Next layer'}
            </button>
            <button type="button" className="button quiet" onClick={close}>
              Close it up
            </button>
          </div>
          <ol>
            {layers.map((l, i) => (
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
