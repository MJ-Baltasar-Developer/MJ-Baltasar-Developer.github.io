import { useState, type PointerEvent } from 'react';
import type { ToolboxGroup } from '../content';
import './Sections.css';

export interface ToolboxSectionProps {
  groups: ToolboxGroup[];
  enable3D: boolean;
}

interface PanelTilt {
  group: string;
  rx: number;
  ry: number;
}

export function ToolboxSection({ groups, enable3D }: ToolboxSectionProps) {
  const [tilt, setTilt] = useState<PanelTilt | null>(null);

  const handlePointerMove = (group: string, event: PointerEvent<HTMLDivElement>) => {
    if (!enable3D) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ group, ry: x * 10, rx: -y * 8 });
  };

  const handlePointerLeave = (group: string) => {
    if (!enable3D) return;
    setTilt((curr) => (curr?.group === group ? null : curr));
  };

  return (
    <section
      className="broadcast-section"
      id="toolbox"
      aria-labelledby="toolbox-heading"
    >
      <div className="section-inner">
        <p className="sec-kicker">CONTROL ROOM</p>
        <h2 className="sec-title" id="toolbox-heading">
          THE TOOLBOX
        </h2>

        <div className={`toolbox-grid${enable3D ? '' : ' is-static'}`}>
          {groups.map((group) => {
            const panelTilt = enable3D && tilt?.group === group.group ? tilt : null;
            const panelStyle = panelTilt
              ? {
                  transform: `perspective(900px) rotateY(${panelTilt.ry.toFixed(2)}deg) rotateX(${panelTilt.rx.toFixed(2)}deg) translateZ(10px)`,
                }
              : undefined;

            return (
              <div
                key={group.group}
                className="tb-panel"
                style={panelStyle}
                onPointerMove={
                  enable3D ? (e) => handlePointerMove(group.group, e) : undefined
                }
                onPointerLeave={
                  enable3D ? () => handlePointerLeave(group.group) : undefined
                }
              >
                <h3>{group.group}</h3>
                <ul className="tb-items">
                  {group.items.map((item) => (
                    <li className="tb-badge" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
