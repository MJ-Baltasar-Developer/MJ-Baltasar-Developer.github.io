import { InsideProject, type InsideProps } from '../inside/InsideProject';
import { layers } from './layers';

export function PondoInside(props: InsideProps) {
  return (
    <InsideProject
      {...props}
      intro="Follow one entry, ₱250.50 for groceries, from the screen down."
      hint="Drag to turn. Click a layer."
      nextLabel="Next layer"
      steps={layers}
      tags={layers.map((layer) => layer.name)}
      loadScene={() => import('./scene')}
      still={(picked) => (
        <div className="flat">
          {layers.map((layer, i) => (
            <div key={layer.name} className={`sheet sheet-${i} ${i === picked ? 'on' : ''}`}>
              {i === 0 ? <img src={props.project.image.src} alt="" /> : <b>{layer.name}</b>}
            </div>
          ))}
        </div>
      )}
    />
  );
}
