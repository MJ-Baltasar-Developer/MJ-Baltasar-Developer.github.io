import './ExplodedHero.css';

export interface BroadcastNavProps {
  name: string;
}

const NAV_ITEMS = [
  { label: 'PROGRAMME', href: '#programme' },
  { label: 'TOOLBOX', href: '#toolbox' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
] as const;

export function BroadcastNav({ name }: BroadcastNavProps) {
  return (
    <header className="site-nav" id="top">
      <div className="site-nav-inner">
        <a className="brand-mark" href="#top">
          <span>{name}</span>
          <span className="on-air">
            <i aria-hidden="true" />
            ON AIR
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
