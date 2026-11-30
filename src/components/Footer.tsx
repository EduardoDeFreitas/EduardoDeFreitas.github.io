import { profile } from '../content';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {year} {profile.fullName}
        </p>
        <p className="footer-meta">
          {profile.location} ·{' '}
          <a href={profile.github.url} target="_blank" rel="noopener noreferrer">
            {profile.github.label}
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </p>
        <a className="footer-top" href="#inicio">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
