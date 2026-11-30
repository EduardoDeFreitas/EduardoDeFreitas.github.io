import { courses, education, racerx } from '../content';

export function Education() {
  return (
    <section id="formacao" className="section section-alt" aria-labelledby="formacao-titulo">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="eyebrow-index">04</span> Formação
          </p>
          <h2 id="formacao-titulo" className="section-title">
            Estudo, prática e uma primeira conquista.
          </h2>
        </header>

        <div className="edu-grid">
          <aside className="award reveal" aria-labelledby="award-titulo">
            <p className="award-year" aria-hidden="true">2025</p>
            <p className="award-kicker">Conquista</p>
            <h3 id="award-titulo" className="award-title">{racerx.award}</h3>
            <p className="award-text">
              Com o projeto <strong>{racerx.title}</strong>. {racerx.text}
            </p>
          </aside>

          <div className="edu-col reveal">
            <h3 className="edu-heading">Formação</h3>
            <ul className="edu-list">
              {education.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  {item.institution && <span>{item.institution}</span>}
                  <span className="edu-detail">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="edu-col reveal">
            <h3 className="edu-heading">Cursos e certificados</h3>
            <ul className="course-list">
              {courses.map((course) => (
                <li key={`${course.name}-${course.issuer}`}>
                  <span className="course-name">{course.name}</span>
                  <span className="course-issuer">{course.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
