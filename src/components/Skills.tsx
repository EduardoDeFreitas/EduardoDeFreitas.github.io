import { useState } from 'react';
import { complementary, projectFilters, skillGroups, type ProjectId } from '../content';

const projectLabel = Object.fromEntries(projectFilters.map((p) => [p.id, p.label])) as Record<ProjectId, string>;

export function Skills() {
  const [filter, setFilter] = useState<ProjectId | null>(null);
  const activeLabel = filter ? projectLabel[filter] : null;

  return (
    <section id="competencias" className="section" aria-labelledby="competencias-titulo">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="eyebrow-index">03</span> Competências
          </p>
          <h2 id="competencias-titulo" className="section-title">
            Cada tecnologia, ligada ao projeto em que foi usada.
          </h2>
        </header>

        <div className="skill-filter reveal" role="group" aria-label="Destacar tecnologias por projeto">
          <span className="skill-filter-label">Ver por projeto:</span>
          <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>
            Todos
          </button>
          {projectFilters.map((project) => (
            <button
              key={project.id}
              type="button"
              aria-pressed={filter === project.id}
              onClick={() => setFilter(filter === project.id ? null : project.id)}
            >
              {project.label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {activeLabel ? `Destacando tecnologias usadas em ${activeLabel}.` : 'Mostrando todas as tecnologias.'}
        </p>

        <div className={`skill-map${filter ? ' is-filtered' : ''}`}>
          {skillGroups.map((group) => (
            <div key={group.area} className="skill-area reveal">
              <h3 className="skill-area-title">{group.area}</h3>
              <ul className="skill-rows">
                {group.skills.map((skill) => {
                  const match = filter ? skill.projects.includes(filter) : true;
                  return (
                    <li key={skill.name} className={`skill-row${match ? ' is-match' : ''}`}>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-projects">
                        <span className="sr-only">Usado em: </span>
                        {skill.projects.map((id, index) => (
                          <span key={id} className={`skill-project${filter === id ? ' is-on' : ''}`}>
                            {projectLabel[id]}
                            {index < skill.projects.length - 1 && <span className="sr-only">, </span>}
                          </span>
                        ))}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="skill-area skill-area-extra reveal">
            <h3 className="skill-area-title">Conhecimentos complementares</h3>
            <p className="skill-extra-note">Base de estudo, reforçada pelos cursos listados em Formação.</p>
            <ul className="tag-list">
              {complementary.map((item) => (
                <li key={item} className="tag">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
