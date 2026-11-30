import { useEffect } from 'react';

/**
 * Revela elementos `.reveal` quando entram na tela.
 * Só age se `html.motion-ok` estiver presente (definido em main.tsx);
 * caso contrário o CSS já mantém tudo visível.
 */
export function useReveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion-ok')) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
