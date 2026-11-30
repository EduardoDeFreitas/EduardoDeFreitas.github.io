/**
 * Todo o conteúdo do portfólio fica neste arquivo.
 * Para atualizar textos, projetos, competências ou cursos, edite apenas aqui.
 *
 * Regras de conteúdo adotadas:
 * - Nada de números, métricas ou resultados não confirmados.
 * - Links só entram quando o endereço existe e foi informado.
 * - O SIC é interno: sem dados de clientes, endereços internos ou código.
 */

export type ProjectId = 'sic' | 'pmv' | 'sites' | 'racerx';

export const profile = {
  fullName: 'Eduardo de Freitas Gomes Lopes',
  displayName: 'Eduardo Lopes',
  role: 'Desenvolvedor Full Stack',
  location: 'São Paulo, SP',
  email: 'edugomeslopes1@gmail.com',
  github: {
    label: 'github.com/EduardoDeFreitas',
    url: 'https://github.com/EduardoDeFreitas',
  },
  headline: 'Desenvolvo sistemas que simplificam processos reais.',
  lead:
    'Crio aplicações web, integrações e automações para empresas — da conversa com quem vai usar o sistema até a interface, a API e os dados.',
  now: [
    { label: 'Hoje', text: 'Jovem Aprendiz em Desenvolvimento de Sistemas no Grupo NTSEC' },
    { label: 'Em paralelo', text: 'PMV Sistemas — soluções digitais para empresas' },
  ],
};

export const navItems = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'competencias', label: 'Competências' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
] as const;

/* ───────────────────────── SIC ───────────────────────── */

export const sic = {
  name: 'SIC',
  fullName: 'Sistema Interno Corporativo',
  org: 'Grupo NTSEC',
  role: 'Idealização e desenvolvimento',
  summary:
    'Plataforma corporativa que reúne gestão de clientes, contratos, atendimentos, projetos e relatórios em um ambiente integrado, apoiando a organização e a automação de processos internos.',
  context: {
    title: 'Contexto e problema',
    body: [
      'Informações sobre clientes, contratos, chamados e atendimentos ficavam distribuídas entre ferramentas e planilhas diferentes. Conferir um dado, consolidar os atendimentos do mês ou levar uma decisão para aprovação exigia cruzar fontes e repetir etapas manuais.',
      'A proposta do SIC foi reunir essas rotinas em um único ambiente, com regras claras de validação e fluxos que acompanham o trabalho real das equipes.',
    ],
  },
  participation: {
    title: 'Minha participação',
    body:
      'Idealizei a plataforma e atuo no seu desenvolvimento de ponta a ponta: levanto demandas com gestores e equipes, desenho as telas, implemento as APIs e as interfaces, integro com o SysAid, valido o comportamento e documento cada alteração.',
    steps: ['Levantamento com gestores', 'Interface e API', 'Integração', 'Validação', 'Documentação'],
  },
  featureGroups: [
    {
      title: 'Cadastros e dados',
      items: [
        'Gestão de clientes e contratos',
        'Validação de dados',
        'Controle de duplicidade',
        'Gestão de SLA e controle de licenças',
      ],
    },
    {
      title: 'Integrações',
      items: [
        'Consulta e integração de chamados e contratos com o SysAid',
        'Desenvolvimento de APIs',
      ],
    },
    {
      title: 'Relatórios e atendimentos',
      items: [
        'Relatórios mensais',
        'Consolidação de atendimentos',
        'Geração de PDFs',
        'Exportações',
      ],
    },
    {
      title: 'Fluxos de trabalho',
      items: ['Fluxos de aprovação por gestores', 'Notificações'],
    },
    {
      title: 'Experiência de uso',
      items: ['Desenvolvimento de interfaces', 'Filtros e paginação em listagens'],
    },
  ],
  stack: {
    title: 'Tecnologias',
    core: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    tools: ['Git / GitHub', 'Docker', 'APIs', 'SysAid'],
  },
  benefits: {
    title: 'O que a solução traz',
    items: [
      { title: 'Informação em um só lugar', text: 'Clientes, contratos, atendimentos e relatórios consultados no mesmo ambiente.' },
      { title: 'Dados mais consistentes', text: 'Validações e controle de duplicidade reduzem cadastros conflitantes.' },
      { title: 'Menos etapas manuais', text: 'Consolidação de atendimentos, relatórios e PDFs gerados pelo próprio sistema.' },
      { title: 'Decisões rastreáveis', text: 'Aprovações por gestores e notificações deixam claro quem decidiu o quê.' },
    ],
  },
  privacyNote:
    'Sistema de uso interno: código, dados e endereços não são públicos. A tela exibida aqui é uma representação criada para este portfólio.',
};

/* ─────────────────────── Outros projetos ─────────────────────── */

export type ProjectLink = { label: string; url: string; note?: string };

export type Project = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  details: string[];
  stack: string[];
  links?: ProjectLink[];
};

export const pmv = {
  name: 'PMV Sistemas',
  formerName: 'PMV Tech',
  intro:
    'Desenvolvo a PMV Sistemas em parceria com um amigo. É onde exercito a outra metade do trabalho: entender o negócio de quem nos procura, propor uma solução e transformá-la em algo que funcione.',
  areas: [
    'Sites institucionais',
    'Sistemas sob medida',
    'Orçamentos, pedidos e rotinas empresariais',
    'Dashboards e automações',
    'Integrações conforme cada negócio',
  ],
  process: [
    { title: 'Levantamento', text: 'Entender a rotina e o que realmente trava o negócio.' },
    { title: 'Demonstração', text: 'Protótipos navegáveis para validar a ideia antes de construir.' },
    { title: 'Proposta', text: 'Escopo claro, conectado ao problema levantado.' },
  ],
  demosNote:
    'Já preparamos demonstrações e propostas para segmentos como empresas de mudanças e assistência técnica.',
  site: {
    label: 'Site da PMV Sistemas',
    url: 'https://pmv-tech.github.io/Website-about-us/',
  },
};

export const otherProjects: Project[] = [
  {
    id: 'site-pmv',
    tag: 'Site institucional',
    title: 'Website da PMV',
    summary:
      'Site institucional criado na época da PMV Tech e evoluído junto com a identidade atual, PMV Sistemas.',
    details: [
      'Apresentação da equipe, da identidade e das soluções oferecidas.',
      'Organização de conteúdo pensada para quem chega sem conhecer a empresa.',
      'Publicado com GitHub Pages.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Abrir site', url: 'https://pmv-tech.github.io/Website-about-us/' }],
  },
  {
    id: 'benfeitoria',
    tag: 'Projeto web',
    title: 'Benfeitoria FSJPII',
    summary:
      'Projeto web para a Benfeitoria FSJPII, com foco em organizar informações e comunicar com clareza.',
    details: [
      'Estrutura de conteúdo voltada à comunicação com o público.',
      'Desenvolvido com HTML, CSS e JavaScript, sem frameworks.',
      'Publicado com GitHub Pages.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      {
        label: 'Abrir página publicada',
        url: 'https://pmv-tech.github.io/benfeitoria-fsjpii/',
        note: 'O endereço público abre a tela de acesso.',
      },
    ],
  },
];

export const racerx = {
  title: 'RacerX',
  award: 'Vencedor da FECEAP 2025',
  text:
    'Projeto acadêmico com aplicação de lógica de programação, construído com HTML, CSS e JavaScript.',
  stack: ['HTML', 'CSS', 'JavaScript'],
};

/* ─────────────────────── Experiência ─────────────────────── */

export const about = {
  paragraphs: [
    'Sou estudante do Ensino Médio e Jovem Aprendiz em Desenvolvimento de Sistemas no Grupo NTSEC. No dia a dia, trabalho em sistemas usados pela própria empresa: converso com gestores para entender a demanda, implemento a mudança, valido o comportamento e documento o que foi feito.',
    'Gosto do ponto em que o código encontra a rotina de alguém. Um filtro bem pensado, um dado que deixa de aparecer duplicado, um relatório que sai pronto — é aí que um sistema passa a fazer diferença.',
  ],
};

export const experience = [
  {
    org: 'Grupo NTSEC',
    role: 'Jovem Aprendiz — Desenvolvimento de Sistemas',
    period: '2026 – atual',
    items: [
      'Desenvolvimento e manutenção de sistemas internos',
      'Criação e melhoria de interfaces, filtros e funcionalidades',
      'Correção de problemas e validação de comportamentos',
      'Organização e validação de informações de clientes, contratos e fabricantes',
      'Integração de sistemas',
      'Levantamento de demandas com gestores e equipes',
      'Documentação de alterações',
      'Versionamento com Git e GitHub',
    ],
  },
  {
    org: 'PMV Sistemas',
    role: 'Desenvolvimento e produto',
    period: 'Em paralelo',
    items: [
      'Sites institucionais e sistemas sob medida',
      'Levantamento de necessidades com potenciais clientes',
      'Criação de demonstrações e propostas',
    ],
  },
];

/* ─────────────────────── Competências ─────────────────────── */

export const projectFilters: { id: ProjectId; label: string }[] = [
  { id: 'sic', label: 'SIC' },
  { id: 'pmv', label: 'PMV Sistemas' },
  { id: 'sites', label: 'Sites institucionais' },
  { id: 'racerx', label: 'RacerX' },
];

export type Skill = { name: string; projects: ProjectId[] };

export const skillGroups: { area: string; skills: Skill[] }[] = [
  {
    area: 'Frontend',
    skills: [
      { name: 'React', projects: ['sic'] },
      { name: 'TypeScript', projects: ['sic'] },
      { name: 'JavaScript', projects: ['sites', 'racerx', 'pmv'] },
      { name: 'HTML e CSS', projects: ['sic', 'sites', 'racerx', 'pmv'] },
    ],
  },
  {
    area: 'Backend',
    skills: [
      { name: 'Java', projects: ['sic'] },
      { name: 'Spring Boot', projects: ['sic'] },
      { name: 'APIs', projects: ['sic'] },
    ],
  },
  {
    area: 'Dados',
    skills: [
      { name: 'SQL', projects: ['sic'] },
      { name: 'PostgreSQL', projects: ['sic'] },
    ],
  },
  {
    area: 'Ferramentas',
    skills: [
      { name: 'Git e GitHub', projects: ['sic', 'sites', 'pmv'] },
      { name: 'Docker', projects: ['sic'] },
    ],
  },
  {
    area: 'Integrações e processos',
    skills: [
      { name: 'SysAid', projects: ['sic'] },
      { name: 'Automação', projects: ['sic', 'pmv'] },
      { name: 'Relatórios', projects: ['sic'] },
      { name: 'Validação de dados', projects: ['sic'] },
    ],
  },
];

export const complementary = [
  'Programação orientada a objetos',
  'Noções de cloud computing',
  'Inteligência artificial',
  'Cibersegurança',
];

/* ─────────────────────── Formação ─────────────────────── */

export const education = [
  {
    title: 'Ensino Médio',
    detail: '3º ano em andamento',
  },
  {
    title: 'Tecnologia / Programação',
    institution: 'CEAP — Centro Educacional Assistencial Profissionalizante',
    detail: '1 ano e 6 meses de estudos · curso não concluído',
  },
];

export const courses = [
  { name: 'Java', issuer: 'Oracle' },
  { name: 'Banco de Dados', issuer: 'Bradesco' },
  { name: 'IA Azure', issuer: 'Bradesco' },
  { name: 'Interface com Python', issuer: 'Bradesco' },
  { name: 'Cybersegurança', issuer: 'ISACA' },
];
