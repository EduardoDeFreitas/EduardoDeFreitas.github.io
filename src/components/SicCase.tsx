import { sic } from '../content';
import { SicMock } from './SicMock';

const chapters = [
  { id: 'sic-contexto', label: sic.context.title },
  { id: 'sic-participacao', label: sic.participation.title },
  { id: 'sic-funcionalidades', label: 'Funcionalidades' },
  { id: 'sic-tecnologias', label: sic.stack.title },
  { id: 'sic-beneficios', label: 'Benefícios' },
];

export function SicCase() {
  return (
    <article className="case" aria-labelledby="sic-titulo">
      <div className="container">
        <div className="case-intro">
          <div className="case-intro-copy reveal">
            <p className="case-kicker">
              <span className="pill pill-accent">Case principal</span>
              <span>{sic.org}</span>
            </p>
            <h3 id="sic-titulo" className="case-title">
              {sic.name}
              <span>{sic.fullName}</span>
            </h3>
            <p className="case-summary">{sic.summary}</p>

            <dl className="case-meta">
              <div>
                <dt>Papel</dt>
                <dd>{sic.role}</dd>
              </div>
              <div>
                <dt>Stack</dt>
                <dd>{sic.stack.core.join(' · ')}</dd>
              </div>
              <div>
                <dt>Integração</dt>
                <dd>SysAid</dd>
              </div>
            </dl>
          </div>

          <div className="case-intro-visual reveal">
            <SicMock />
          </div>
        </div>

        <div className="case-body">
          <nav className="case-toc" aria-label="Seções do case SIC">
            <ol>
              {chapters.map((chapter, index) => (
                <li key={chapter.id}>
                  <a href={`#${chapter.id}`}>
                    <span aria-hidden="true">{index + 1}</span>
                    {chapter.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="case-chapters">
            <section id="sic-contexto" className="chapter reveal" aria-labelledby="sic-contexto-t">
              <h4 id="sic-contexto-t" className="chapter-title">
                <span className="chapter-num" aria-hidden="true">1</span>
                {sic.context.title}
              </h4>
              {sic.context.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="chapter-text">
                  {paragraph}
                </p>
              ))}
            </section>

            <section id="sic-participacao" className="chapter reveal" aria-labelledby="sic-part-t">
              <h4 id="sic-part-t" className="chapter-title">
                <span className="chapter-num" aria-hidden="true">2</span>
                {sic.participation.title}
              </h4>
              <p className="chapter-text">{sic.participation.body}</p>
              <ol className="steps" aria-label="Etapas em que atuo">
                {sic.participation.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>

            <section id="sic-funcionalidades" className="chapter reveal" aria-labelledby="sic-func-t">
              <h4 id="sic-func-t" className="chapter-title">
                <span className="chapter-num" aria-hidden="true">3</span>
                Funcionalidades desenvolvidas
              </h4>
              <div className="feature-groups">
                {sic.featureGroups.map((group) => (
                  <div key={group.title} className="feature-group">
                    <h5>{group.title}</h5>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section id="sic-tecnologias" className="chapter reveal" aria-labelledby="sic-tec-t">
              <h4 id="sic-tec-t" className="chapter-title">
                <span className="chapter-num" aria-hidden="true">4</span>
                Tecnologias utilizadas
              </h4>
              <div className="stack-rows">
                <div>
                  <p className="stack-label">Base</p>
                  <ul className="tag-list">
                    {sic.stack.core.map((tech) => (
                      <li key={tech} className="tag tag-strong">{tech}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="stack-label">Ferramentas e integrações</p>
                  <ul className="tag-list">
                    {sic.stack.tools.map((tech) => (
                      <li key={tech} className="tag">{tech}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="sic-beneficios" className="chapter reveal" aria-labelledby="sic-ben-t">
              <h4 id="sic-ben-t" className="chapter-title">
                <span className="chapter-num" aria-hidden="true">5</span>
                {sic.benefits.title}
              </h4>
              <ul className="benefits">
                {sic.benefits.items.map((benefit) => (
                  <li key={benefit.title}>
                    <strong>{benefit.title}</strong>
                    <span>{benefit.text}</span>
                  </li>
                ))}
              </ul>
              <p className="privacy-note">
                <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16">
                  <path d="M5 9V7a5 5 0 0110 0v2M4 9h12v8H4z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                {sic.privacyNote}
              </p>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
