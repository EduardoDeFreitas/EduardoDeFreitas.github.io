import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SicCase } from './components/SicCase';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useReveal } from './hooks/useReveal';

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <section id="projetos" className="section" aria-labelledby="projetos-titulo">
          <div className="container">
            <header className="section-head reveal">
              <p className="eyebrow">
                <span className="eyebrow-index">01</span> Projetos selecionados
              </p>
              <h2 id="projetos-titulo" className="section-title">
                Sistemas que já estão no dia a dia de uma empresa.
              </h2>
            </header>
          </div>
          <SicCase />
          <Projects />
        </section>
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
