import './ExplodedHero.css';

export interface BroadcastNavProps {
  name: string;
  isOn?: boolean;
}

const NAV_ITEMS = [
  { label: 'DOSSIER', href: '#dossier' },
  { label: 'PROGRAMME', href: '#programme' },
  { label: 'TOOLBOX', href: '#toolbox' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
] as const;

export function BroadcastNav({ name, isOn = false }: BroadcastNavProps) {
  return (
    <header className="site-nav" id="top">
      <div className="site-nav-inner">
        <a className="brand-mark" href="#top">
          <span>{name}</span>
          <span className={`on-air${isOn ? '' : ' standby'}`}>
            <i aria-hidden="true" />
            {isOn ? 'ON AIR' : 'STANDBY'}
          </span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
