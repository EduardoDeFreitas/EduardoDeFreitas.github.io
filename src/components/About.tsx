import { about, experience } from '../content';

export function About() {
  return (
    <section id="sobre" className="section section-alt" aria-labelledby="sobre-titulo">
      <div className="container about-grid">
        <header className="section-head about-head reveal">
          <p className="eyebrow">
            <span className="eyebrow-index">02</span> Sobre mim e experiência
          </p>
          <h2 id="sobre-titulo" className="section-title">
            Entre a demanda de quem usa e o código que resolve.
          </h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="about-text">
              {paragraph}
            </p>
          ))}
        </header>

        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.org} className="timeline-item reveal">
              <div className="timeline-head">
                <p className="timeline-period">{job.period}</p>
                <h3 className="timeline-org">{job.org}</h3>
                <p className="timeline-role">{job.role}</p>
              </div>
              <ul className="timeline-list">
                {job.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
