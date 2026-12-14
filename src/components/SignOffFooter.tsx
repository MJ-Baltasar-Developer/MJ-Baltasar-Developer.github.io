import type { SiteLinks } from '../content';
import { ExternalLinkIcon, GitHubIcon, MailIcon } from './Icons';
import './Sections.css';

export interface SignOffFooterProps {
  links: SiteLinks;
  signoff: string;
  enable3D: boolean;
}

export function SignOffFooter({ links, signoff, enable3D }: SignOffFooterProps) {
  return (
    <footer
      className={`signoff${enable3D ? '' : ' is-static'}`}
      id="contact"
      aria-label="Contact and sign-off"
    >
      <div className="section-inner">
        <div className="pill-row">
          <span className="pill status">
            <span className="live-dot" aria-hidden="true" />
            OPEN TO POSITIONS
          </span>
          <a className="pill" href={links.email}>
            <MailIcon size={16} />
            <span>Email</span>
          </a>
          <a
            className="pill"
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLinkIcon size={15} />
            <span>LinkedIn</span>
          </a>
          <a
            className="pill"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
          </a>
        </div>
        <p className="signoff-line">{signoff}</p>
      </div>
    </footer>
  );
}
