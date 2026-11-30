import { useEffect, useState } from 'react';
import { profile } from '../content';
import { GithubIcon, MailIcon } from './icons';

type CopyState = 'idle' | 'copied' | 'failed';

export function Contact() {
  const [copy, setCopy] = useState<CopyState>('idle');

  useEffect(() => {
    if (copy === 'idle') return;
    const timer = window.setTimeout(() => setCopy('idle'), 2600);
    return () => window.clearTimeout(timer);
  }, [copy]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy('copied');
    } catch {
      setCopy('failed');
    }
  }

  return (
    <section id="contato" className="section contact" aria-labelledby="contato-titulo">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="eyebrow-index">05</span> Contato
          </p>
          <h2 id="contato-titulo" className="contact-title">
            Tem um processo que poderia funcionar melhor? <span>Vamos conversar.</span>
          </h2>
          <p className="contact-lead">
            Estou aberto a oportunidades na área de desenvolvimento e a conversas sobre sistemas
            para empresas. O jeito mais rápido de falar comigo é por e-mail.
          </p>
        </header>

        <div className="contact-actions reveal">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            <MailIcon />
            <span>{profile.email}</span>
          </a>
          <div className="contact-secondary">
            <button type="button" className="button button-ghost" onClick={copyEmail}>
              Copiar e-mail
            </button>
            <a className="button button-ghost" href={profile.github.url} target="_blank" rel="noopener noreferrer">
              <GithubIcon />
              GitHub
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
          <p className="copy-status" role="status">
            {copy === 'copied' && 'E-mail copiado para a área de transferência.'}
            {copy === 'failed' && `Não foi possível copiar. O endereço é ${profile.email}.`}
          </p>
        </div>
      </div>
    </section>
  );
}
