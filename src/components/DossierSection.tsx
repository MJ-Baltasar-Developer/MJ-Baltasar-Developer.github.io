import type { CvDossier } from '../content';
import './Sections.css';

export interface DossierSectionProps {
  cv: CvDossier;
  enable3D: boolean;
}

export function DossierSection({ cv, enable3D }: DossierSectionProps) {
  return (
    <section
      id="dossier"
      className="broadcast-section"
      aria-labelledby="dossier-heading"
    >
      <div className="section-inner">
        <div className="sec-kicker">BROADCAST DOSSIER · CURRICULUM VITAE</div>
        <h2 id="dossier-heading" className="sec-title">
          EXPERIENCE, RESEARCH &amp; CREDENTIALS
        </h2>
        <p className="dossier-location">{cv.location}</p>

        <div className={`dossier-grid${enable3D ? '' : ' is-static'}`}>
          <article className="dossier-card">
            <h3>Work Experience</h3>
            {cv.experience.map((item) => (
              <div key={item.org} className="dossier-entry">
                <div className="dossier-entry-head">
                  {item.org} — {item.role}
                </div>
                <div className="dossier-entry-sub">{item.meta}</div>
                <p>{item.summary}</p>
              </div>
            ))}
          </article>

          <div className="dossier-right-col">
            <article className="dossier-card">
              <h3>Research &amp; Other Builds</h3>
              {cv.research.map((item) => (
                <div key={item.name} className="dossier-entry">
                  <div className="dossier-entry-head">{item.name}</div>
                  <div className="dossier-entry-sub">{item.subtitle}</div>
                  <p>{item.summary}</p>
                </div>
              ))}
            </article>

            <article className="dossier-card">
              <h3>Education &amp; Awards</h3>
              <div className="dossier-entry">
                <div className="dossier-entry-head">{cv.education.school}</div>
                <div className="dossier-entry-sub">{cv.education.degree}</div>
                <p>{cv.education.honors}</p>
              </div>
              <ul className="dossier-awards">
                {cv.awards.map((award) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            </article>

            <article className="dossier-card">
              <h3>Leadership Experience</h3>
              {cv.leadership.map((item) => (
                <div key={item.org} className="dossier-entry">
                  <div className="dossier-entry-head">{item.org}</div>
                  <div className="dossier-entry-sub">{item.roles}</div>
                  <p>{item.summary}</p>
                </div>
              ))}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
