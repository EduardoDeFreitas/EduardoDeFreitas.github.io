# Portfólio — Eduardo Lopes

Portfólio pessoal de Eduardo de Freitas Gomes Lopes, desenvolvedor full stack.
Site estático em **React + TypeScript + Vite**, sem backend.

## Executar localmente

Requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev        # servidor de desenvolvimento em http://localhost:5173
npm run build      # checagem de tipos + build de produção em dist/
npm run preview    # serve o build em http://localhost:4173
```

## Onde editar o conteúdo

Todos os textos, projetos, competências e cursos ficam em **`src/content.ts`**.
Os componentes só leem esse arquivo, então atualizar o portfólio não exige mexer em layout.

```
src/
  content.ts            conteúdo centralizado
  App.tsx               ordem das seções
  components/
    Header.tsx          navegação + menu mobile
    Hero.tsx            apresentação
    FlowDiagram.tsx     diagrama da apresentação (SVG)
    SicCase.tsx         case principal (5 capítulos)
    SicMock.tsx         interface ilustrativa (dados fictícios)
    Projects.tsx        PMV Sistemas + outros projetos (painéis expansíveis)
    About.tsx           sobre mim e experiência
    Skills.tsx          competências ligadas aos projetos (filtro)
    Education.tsx       formação, cursos e certificados, FECEAP
    Contact.tsx         contato por e-mail e GitHub
  hooks/                revelação ao rolar e seção ativa
  styles/global.css     tokens de design e estilos
```

### Adicionar um currículo para download

Coloque o PDF em `public/` (por exemplo `public/curriculo-eduardo-lopes.pdf`) e adicione
um link em `Hero.tsx` ou `Contact.tsx`:

```tsx
<a className="button button-ghost" href="./curriculo-eduardo-lopes.pdf" download>Baixar currículo</a>
```

### Adicionar screenshots reais do SIC

Só com autorização da empresa e sem dados de clientes. Salve as imagens otimizadas (WebP, até
~1600px de largura) em `src/assets/` e troque `<SicMock />` por `<img>` em `SicCase.tsx`,
removendo o selo "Interface ilustrativa".

## Publicar

O build usa caminhos relativos (`base: './'`), então a pasta `dist/` funciona em qualquer
hospedagem estática.

### GitHub Pages (recomendado, já configurado)

1. Crie um repositório no GitHub (ex.: `portfolio`) e envie este projeto para a branch `main`.
2. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. A cada push na `main`, o workflow `.github/workflows/deploy.yml` gera e publica o site.
4. Endereço final: `https://EduardoDeFreitas.github.io/portfolio/`. Se o repositório se chamar
   `EduardoDeFreitas.github.io`, o site fica na raiz `https://EduardoDeFreitas.github.io/`.

### Vercel ou Netlify

Importe o repositório. Comando de build: `npm run build`. Diretório de saída: `dist`.

### Depois de ter o endereço definitivo

Adicione em `index.html`:

```html
<link rel="canonical" href="https://SEU-ENDERECO/" />
<meta property="og:url" content="https://SEU-ENDERECO/" />
<meta property="og:image" content="https://SEU-ENDERECO/og-image.png" />
```

Uma imagem de compartilhamento (1200×630) pode ser colocada em `public/og-image.png`.

## Acessibilidade e desempenho

- HTML semântico, link "Pular para o conteúdo", foco de teclado visível.
- Menu mobile com `aria-expanded`, foco gerenciado e fechamento com Esc.
- Painéis expansíveis com `aria-expanded`/`aria-controls`; filtro de competências com `aria-pressed`.
- `prefers-reduced-motion` respeitado: sem animações de entrada nem fluxo no diagrama.
- O conteúdo não depende das animações: elas só são ativadas por classe, quando o navegador permite.
- Fontes auto-hospedadas (Fontsource), sem requisições a serviços externos.
