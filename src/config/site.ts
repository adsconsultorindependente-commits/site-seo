export type CategorySlug =
  | 'terror'
  | 'suspense-e-misterio'
  | 'ficcao-cientifica'
  | 'finais-explicados'
  | 'ordem-cronologica';

export type FormatSlug =
  | 'final-explicado'
  | 'guia-cronologico'
  | 'analise'
  | 'curiosidades'
  | 'recomendacoes';

export type MediaType = 'filme' | 'serie';

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  // Identidade provisoria centralizada para substituicao simples
  name: 'Arquivo Noturno',
  tagline: 'Cinema de terror, suspense, mistério e ficção científica em profundidade editorial.',
  description:
    'Portal editorial especializado em análises, finais explicados, guias cronológicos e recomendações de terror, suspense psicológico, mistério, ficção científica e séries.',
  locale: 'pt-BR',
  contactEmail: 'contato@exemplo-portal-cinema.local',
  provisionalNotice:
    'Identidade provisória em fase de estruturação. Os artigos publicados nesta versão são demonstrações editoriais de exemplo.',
} as const;

export const ENV_CONFIG = {
  siteUrl: (import.meta.env.PUBLIC_SITE_URL || 'https://exemplo-portal-cinema.pages.dev').replace(/\/$/, ''),
  ga4Id: import.meta.env.PUBLIC_GA4_ID?.trim() || '',
  gtmId: import.meta.env.PUBLIC_GTM_ID?.trim() || '',
  gscVerification: import.meta.env.PUBLIC_GSC_VERIFICATION?.trim() || '',
  adsenseClientId: import.meta.env.PUBLIC_ADSENSE_CLIENT_ID?.trim() || '',
} as const;

export const NAV_LINKS = [
  { label: 'Filmes', href: '/filmes/' },
  { label: 'Séries', href: '/series/' },
  { label: 'Terror', href: '/categoria/terror/' },
  { label: 'Suspense', href: '/categoria/suspense-e-misterio/' },
  { label: 'Ficção científica', href: '/categoria/ficcao-cientifica/' },
  { label: 'Finais explicados', href: '/categoria/finais-explicados/' },
  { label: 'Ordem cronológica', href: '/categoria/ordem-cronologica/' },
] as const;

export const FOOTER_INSTITUTIONAL_LINKS = [
  { label: 'Sobre o portal', href: '/sobre/' },
  { label: 'Política editorial', href: '/politica-editorial/' },
  { label: 'Política de privacidade', href: '/politica-de-privacidade/' },
  { label: 'Contato', href: '/contato/' },
] as const;

export const CATEGORIES: Record<CategorySlug, CategoryMeta> = {
  terror: {
    slug: 'terror',
    name: 'Terror',
    title: 'Terror: análises, subgêneros e atmosfera',
    description:
      'Ensaios editoriais, guias e leituras de terror atmosférico, folk horror, terror psicológico e clássicos do gênero.',
  },
  'suspense-e-misterio': {
    slug: 'suspense-e-misterio',
    name: 'Suspense e mistério',
    title: 'Suspense e mistério: thrillers e narrativas de investigação',
    description:
      'Cobertura editorial de suspense psicológico, thrillers investigativos, estruturas de enigma e tensão narrativa.',
  },
  'ficcao-cientifica': {
    slug: 'ficcao-cientifica',
    name: 'Ficção científica',
    title: 'Ficção científica: mundos, temas e distopias',
    description:
      'Artigos sobre ficção científica especulativa, distopias, viagens espaciais e séries de grande escala conceitual.',
  },
  'finais-explicados': {
    slug: 'finais-explicados',
    name: 'Finais explicados',
    title: 'Finais explicados: leitura cena a cena e interpretações',
    description:
      'Desdobramentos estruturados de desfechos ambíguos, pistas visuais e arcos narrativos em filmes e séries.',
  },
  'ordem-cronologica': {
    slug: 'ordem-cronologica',
    name: 'Ordem cronológica',
    title: 'Ordem cronológica: guias de franquias e universos',
    description:
      'Guias de acompanhamento por ordem de lançamento e ordem cronológica interna de franquias e universos compartilhados.',
  },
};

export const FORMAT_LABELS: Record<FormatSlug, string> = {
  'final-explicado': 'Final explicado',
  'guia-cronologico': 'Guia cronológico',
  analise: 'Análise',
  curiosidades: 'Curiosidades',
  recomendacoes: 'Recomendações',
};

export const MEDIA_LABELS: Record<MediaType, string> = {
  filme: 'Filmes',
  serie: 'Séries',
};

export const ARTICLES_PER_PAGE = 9;
