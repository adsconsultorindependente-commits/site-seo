# Portal Editorial de Entretenimento (Identidade Provisória: Arquivo Noturno)

Portal estático em **Astro + TypeScript** focado em terror, suspense psicológico, mistério, ficção científica, séries e universos cinematográficos, preparado para SEO técnico, monetização futura com Google AdSense e hospedagem no **Cloudflare Pages**.

## Estrutura do Projeto

- `src/config/site.ts`: identidade provisória, navegação, categorias, formatos e leitura de variáveis de ambiente.
- `src/content.config.ts`: schema Zod da coleção `artigos` (suporta `final-explicado`, `guia-cronologico`, `analise`, `curiosidades` e `recomendacoes`).
- `src/content/artigos/`: artigos em Markdown (atualmente preenchidos apenas com exemplos demonstrativos).
- `src/layouts/BaseLayout.astro`: layout base com SEO, consentimento de cookies e estrutura semântica.
- `src/components/`: `SeoHead.astro`, `Header.astro`, `Footer.astro`, `ArticleCard.astro`, `Pagination.astro` e `CookieConsent.astro`.
- `src/pages/`:
  - `/` (`index.astro`)
  - `/filmes/` (`filmes.astro`)
  - `/series/` (`series.astro`)
  - `/categoria/[categoria]/` e paginação `/categoria/[categoria]/pagina/[page]/`
  - `/artigos/[slug]/`
  - `/sobre/`, `/contato/`, `/politica-de-privacidade/`, `/politica-editorial/`, `/404/`
- `public/robots.txt` e `public/favicon.svg`

## Comandos Locais

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Variáveis de Ambiente

Copie `.env.example` para `.env` quando quiser ativar integrações reais. Nenhuma tag de rastreamento ou anúncio é inserida enquanto as variáveis estiverem vazias:

- `PUBLIC_SITE_URL`: URL canônica de produção (usada no `sitemap-index.xml`, `<link rel="canonical">` e Open Graph).
- `PUBLIC_GA4_ID`: ID do Google Analytics 4 (`G-...`).
- `PUBLIC_GTM_ID`: ID do Google Tag Manager (`GTM-...`).
- `PUBLIC_GSC_VERIFICATION`: código de verificação do Google Search Console.
- `PUBLIC_ADSENSE_CLIENT_ID`: identificador de editor do Google AdSense (`ca-pub-...`).

## Como conectar o GitHub ao Cloudflare Pages

1. Faça o commit e o push do repositório para o GitHub (após revisar o conteúdo e substituir os artigos demonstrativos).
2. No painel da **Cloudflare**, acesse **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
3. Selecione o repositório `site-seo` e autorize o acesso.
4. Configure o build com os valores exatos abaixo:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Em **Environment variables**, adicione `PUBLIC_SITE_URL` com o domínio definitivo (e, quando estiverem ativos, os IDs de GA4/GTM/GSC/AdSense).
6. Clique em **Save and Deploy**.
