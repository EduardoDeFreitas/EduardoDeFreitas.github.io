import { profile } from '../content';
import { FlowDiagram } from './FlowDiagram';

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titulo">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            {profile.role} · {profile.location}
          </p>
          <h1 id="hero-titulo" className="hero-title">
            <span className="hero-name">{profile.displayName}</span>
            Desenvolvo sistemas que <em>simplificam</em> processos reais.
          </h1>
          <p className="hero-lead">{profile.lead}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">
              Conheça meus projetos
              <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                <path d="M10 4v12m0 0l-5-5m5 5l5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="button button-ghost" href="#contato">
              Entre em contato
            </a>
          </div>

          <dl className="hero-now">
            {profile.now.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <FlowDiagram />
      </div>
    </section>
  );
}
