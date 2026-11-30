import { useId, useState } from 'react';
import { otherProjects, pmv, racerx, type Project } from '../content';
import { ExternalIcon } from './icons';

export function Projects() {
  const list: Project[] = [
    ...otherProjects,
    {
      id: 'racerx',
      tag: racerx.award,
      title: racerx.title,
      summary: racerx.text,
      details: ['Projeto vencedor da FECEAP 2025.', 'Projeto acadêmico com foco em lógica de programação.'],
      stack: racerx.stack,
    },
  ];

  return (
    <div className="container">
      <article className="pmv reveal" aria-labelledby="pmv-titulo">
        <div className="pmv-head">
          <p className="case-kicker">
            <span className="pill">Iniciativa própria</span>
            <span>antes {pmv.formerName}</span>
          </p>
          <h3 id="pmv-titulo" className="pmv-title">{pmv.name}</h3>
          <p className="pmv-intro">{pmv.intro}</p>
          <a className="text-link" href={pmv.site.url} target="_blank" rel="noopener noreferrer">
            {pmv.site.label}
            <ExternalIcon />
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>

        <div className="pmv-detail">
          <div>
            <p className="stack-label">Frentes de atuação</p>
            <ul className="tag-list">
              {pmv.areas.map((area) => (
                <li key={area} className="tag">{area}</li>
              ))}
            </ul>
          </div>
          <ol className="pmv-process">
            {pmv.process.map((step, index) => (
              <li key={step.title}>
                <span className="pmv-step" aria-hidden="true">0{index + 1}</span>
                <div>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted-note">{pmv.demosNote}</p>
        </div>
      </article>

      <div className="more-projects">
        <h3 className="more-title reveal">Outros projetos</h3>
        <ul className="accordion">
          {list.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <li className={`accordion-item reveal${open ? ' is-open' : ''}`}>
      <h4 className="accordion-heading">
        <button
          type="button"
          className="accordion-trigger"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="accordion-tag">{project.tag}</span>
          <span className="accordion-title">{project.title}</span>
          <span className="accordion-summary">{project.summary}</span>
          <span className="accordion-icon" aria-hidden="true" />
        </button>
      </h4>
      <div id={panelId} className="accordion-panel" hidden={!open}>
        <ul className="accordion-details">
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <div className="accordion-foot">
          <ul className="tag-list">
            {project.stack.map((tech) => (
              <li key={tech} className="tag">{tech}</li>
            ))}
          </ul>
          {project.links?.map((link) => (
            <p key={link.url} className="accordion-link">
              <a className="text-link" href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
                <ExternalIcon />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
              {link.note && <span className="muted-note">{link.note}</span>}
            </p>
          ))}
        </div>
      </div>
    </li>
  );
}
