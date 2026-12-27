import { lazy } from 'react';
import { InsideProject, type InsideProps } from '../inside/InsideProject';
import { checks, steps } from './steps';
import './dagui-inside.css';

// Loaded on demand, because it brings DAGUI's package data with it.
const Still = lazy(() => import('./Still'));

export function DaguiInside(props: InsideProps) {
  return (
    <InsideProject
      {...props}
      intro="DAGUI is checking itself here. Every dot is a real package from its own lockfile. Follow the gold one, rayon."
      hint="688 real packages. Drag to turn."
      nextLabel="Next step"
      steps={steps}
      tags={['rayon']}
      loadScene={() => import('./scene')}
      still={(step) => <Still step={step} />}
      extra={(step) =>
        step === steps.length - 1 && (
          <ul className="checks">
            {checks.map((check) => (
              <li key={check.name}>
                <i style={{ background: `#${check.colour.toString(16)}` }} />
                {check.name}
              </li>
            ))}
          </ul>
        )
      }
    />
  );
}
