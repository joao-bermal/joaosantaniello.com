import { resume, type Resume } from './resume';

/**
 * Tailored Portuguese CV for AI Product Engineer roles (AI-native delivery with Claude Code,
 * Next.js on Vercel, e-commerce automation). Portuguese version of resume-ai.ts, same layout
 * as the main CV, printed from /pt/cv/pdf/ai/ and /pt/cv/pdf/ai-one-page/ by
 * scripts/build-cv.py into cv-tailored/ (kept out of public/docs). Only claims that can be
 * shown in a repo, a live site or a working folder. Style rule: no em or en dashes.
 */
const base = resume.pt;

export const resumeAIProductPT: Resume = {
  ...base,
  meta: { title: 'Currículo', description: 'João Vitor Bermal Santaniello, engenheiro de produto com IA.' },
  headline: 'Engenheiro de Produto com IA · Claude Code, Next.js na Vercel, Supabase e n8n para E-commerce',
  summary:
    'Engenheiro de software com seis anos em produção que hoje constrói com IA. O Claude Code é meu principal ambiente de desenvolvimento: oriento o agente e reviso e corrijo o que ele gera. Em 2026 publiquei duas aplicações Next.js em produção na Vercel, construí e opero uma marca Shopify nos EUA com automação em Python sobre a Admin GraphQL API e um pipeline de imagens com IA, e escrevi uma biblioteca de 15 skills de Claude Code que meu time na Bizpoke usa em 16 pastas de projetos de clientes, conectadas ao ClickUp, à nossa plataforma de dados e à loja via MCP. Antes da IA, escrevi FastAPI, Node.js, React e Python à mão por anos, incluindo pipelines de ArcGIS para grandes concessionárias. MBA em Engenharia de Software (USP/ESALQ), inglês fluente, trabalho remoto com times dos EUA.',
  summaryShort:
    'Engenheiro de software com seis anos em produção que hoje constrói com IA, com o Claude Code. Em 2026 publiquei duas apps Next.js em produção na Vercel, construí e opero uma marca Shopify nos EUA com automação na Admin GraphQL e um pipeline de imagens com IA, e escrevi 15 skills de Claude Code que meu time usa em 16 pastas de projetos de clientes.',
  experience: [
    {
      role: 'Desenvolvedor de Software',
      org: 'Bizpoke Soluções em Software',
      place: 'São José dos Campos, SP',
      period: 'Dez 2022 até o momento',
      groups: [
        {
          title: 'Entrega com IA para a Aegea, um dos maiores grupos de saneamento do Brasil',
          bullets: [
            'Escrevi uma biblioteca compartilhada de 15 skills de Claude Code e um CLAUDE.md raiz herdado por todas as pastas de projeto, para que quem abrir o Claude Code no time tenha o mesmo bootstrap de projeto, cliente da API do ArcGIS, roteiro de edição de dashboards, modelo de documento de entrega e status report nos 13 projetos da Aegea.',
            'Conectei o Claude Code ao ClickUp via MCP para montar os status reports dos clientes a partir dos cards de Epic, por projeto e numa visão consolidada do portfólio atualizada por uma rotina diária agendada, no lugar de atualizações escritas à mão.',
            'Contribuí com o BizpokeBI, a plataforma de dados geoespaciais do time (FastAPI, DuckDB com Apache Sedona, H3, filas no Redis), e com o seu servidor MCP bizpoke, que dá ao Claude o catálogo de datasets, os pipelines de processamento, os jobs e as ferramentas do ArcGIS, com toda gravação sujeita a aprovação explícita e a um log de auditoria.',
            'Construí um cliente OAuth2 para a API REST do ArcGIS Enterprise com backup automático antes de cada edição e separação rígida entre produção e homologação, para o agente atualizar dashboards e web maps em lote sem risco.',
            'Transformei falhas recorrentes em salvaguardas: a skill de dashboards documenta armadilhas encontradas em sessões reais (edições que ficam só na memória, peculiaridades de schema, bugs de filtro) e confere cada gravação pelas requisições de rede, para o agente não repetir o erro.',
            'Reduzi um fluxo geoespacial recorrente de mais de 3 horas para cerca de 20 minutos com uma ferramenta reutilizável em Python e GeoPandas, e entreguei indicadores por setor censitário para 16 estados nos estudos de concessão de água e esgoto.',
            'Produzi especificações, uma tabela viva de requisitos, notebooks de testes de aceite e documentos formais de entrega (.docx e PDF) a partir de modelos compartilhados, levando funcionalidades da solicitação à produção no ArcGIS Enterprise 11.5.',
          ],
        },
        {
          title: 'Equatorial Energia · app de campo DOMO',
          bullets: [
            'Liderei o front-end e o mobile em sprints de duas semanas: edição de mapas offline em React Native (Expo) e telas em Next.js, TypeScript, Redux e MUI desenhadas no Figma.',
          ],
        },
        {
          title: 'Plataformas de clientes, escritas à mão',
          bullets: [
            'Principal desenvolvedor do EyeConnect, plataforma de teleoftalmologia em produção (gateway DICOM em Raspberry Pi e entrada de exames por OCR com AWS Textract), e reescrevi o ISPDrive, SaaS multi-tenant de armazenamento (FastAPI, Next.js); trabalhos de GIS para a Duke Energy via SBS.',
          ],
        },
      ],
      onePage: [
        'Escrevi 15 skills compartilhadas de Claude Code e um CLAUDE.md raiz herdado por 16 pastas de projetos da Aegea: bootstrap, API do ArcGIS, dashboards, documentos de entrega e status reports.',
        'Conectei o Claude Code por MCP ao ClickUp (status reports diários) e ao BizpokeBI, nossa plataforma de dados geoespaciais, cujo servidor MCP ajudei a construir.',
        'Reduzi um fluxo geoespacial de 3+ horas para 20 minutos com GeoPandas e liderei o front-end e o mobile do DOMO (Equatorial Energia) em sprints de duas semanas.',
      ],
    },
    {
      role: 'Colaborador de Benchmarks de Código para IA (freelancer)',
      org: 'Alignerr',
      place: 'Remoto',
      period: 'Mai 2025 a Out 2025',
      groups: [
        {
          bullets: [
            'Escrevi problemas em Python com soluções de referência e testes para o LiveCodeBench e o BigCodeBench, cada um desenhado para derrubar pelo menos 2 de 4 modelos de ponta, e revisei prompts e critérios de avaliação: o mesmo hábito que uso para pegar o que a IA erra no meu próprio código.',
          ],
        },
      ],
      onePage: ['Escrevi problemas em Python, soluções de referência e testes que derrubam modelos de ponta, e revisei prompts e critérios de avaliação para o LiveCodeBench e o BigCodeBench.'],
    },
    {
      role: 'Estagiário de Desenvolvimento de Software',
      org: 'Bizpoke Soluções em Software',
      place: 'São José dos Campos, SP',
      period: 'Abr 2021 a Dez 2022',
      groups: [{ bullets: ['Entreguei funcionalidades em React, Node.js, Python e C# e produzi dados espaciais com ArcGIS Pro e Enterprise junto a times offshore.'] }],
      onePage: null,
    },
  ],
  projects: [
    {
      name: 'Triage Desk',
      role: 'Triagem de suporte com IA para várias marcas · Claude, Supabase, n8n · 2026',
      text: 'Demo publicada de suporte com IA para várias marcas D2C. Webhooks do n8n recebem as mensagens de forma idempotente e chamam uma Edge Function do Supabase, onde um orquestrador Claude (tool runner, saídas estruturadas, prompt caching) consulta o pedido e subagentes de políticas e catálogo e devolve prioridade, escalonamento e um rascunho que o time aprova em Next.js. Isolamento por marca com RLS no Postgres, coberto por 14 testes em pgTAP; sincronização da Shopify com HMAC. Cerca de US$ 0,03 por ticket; documento de design técnico.',
      links: [
        { label: 'triage.joaosantaniello.com', href: 'https://triage.joaosantaniello.com' },
        { label: 'Código: github.com/joao-bermal/triage-desk', href: 'https://github.com/joao-bermal/triage-desk' },
      ],
      printAllLinks: true,
      onePage: 'Agente Claude com subagentes numa Edge Function do Supabase, workflows no n8n, RLS com testes em pgTAP e Next.js na Vercel.',
    },
    {
      name: 'Oakenmile',
      role: 'Loja de e-commerce para um cliente, feita com Claude Code · 2026',
      text: 'Loja Shopify em dólar para um cliente vender nos EUA, entregue em cerca de cinco semanas com Claude Code: identidade, 15 produtos com imagens geradas por IA, tema e Google Shopping. Toda mudança na loja passou por change set na Admin GraphQL com dry run, backup e minha aprovação.',
      links: [{ label: 'oakenmile.com', href: 'https://oakenmile.com' }],
      onePage: 'Loja entregue em cinco semanas com Claude Code; mudanças na loja só com dry run e aprovação.',
    },
    {
      name: 'Miau Atelier',
      role: 'Marca de e-commerce D2C, construída e operada com Claude Code · 2026',
      text: 'Marca de móveis para gatos para o mercado americano: loja Shopify em dólar com Stripe, conectada ao Claude por um servidor MCP da Composio; ferramentas em Python na Admin GraphQL API para produtos, mídias, metafields e tema; um pipeline de direção de arte com IA por trás dos 15 produtos ativos; conversão (compra direta, tamanho e caimento, checkout abandonado, avaliações) e Google Merchant Center.',
      links: [{ label: 'miauatelier.com', href: 'https://miauatelier.com' }],
      onePage: 'Marca Shopify nos EUA operada com Claude Code via MCP: automação na Admin GraphQL e pipeline de imagens com IA.',
    },
    {
      name: 'joaosantaniello.com',
      role: 'Next.js 16 na Vercel · 2026',
      text: 'Migrei um site estático para Next.js passando por preview e produção na Vercel com domínio próprio: rotas em PT e EN com detecção de idioma na edge, tema claro e escuro e uma única fonte de conteúdo que gera o currículo web e imprime PDFs para ATS com Playwright.',
      links: [
        { label: 'joaosantaniello.com', href: 'https://joaosantaniello.com' },
        { label: 'Código: github.com/joao-bermal/joaosantaniello.com', href: 'https://github.com/joao-bermal/joaosantaniello.com' },
      ],
      printAllLinks: true,
      onePage: 'Site estático migrado para Next.js na Vercel: rotas PT/EN na edge, tema escuro e currículo web que imprime PDFs para ATS com Playwright.',
      webOnly: true,
    },
    {
      name: 'NAMMAN',
      role: 'Next.js na Vercel · 2026',
      text: 'App que roda só no navegador e sincroniza perfis do Neural Amp Modeler da API do TONE3000 com o disco: OAuth 2.0 com PKCE, File System Access API, IndexedDB, backoff e downloads em lote controlados. Evoluiu de um back-end em Supabase e Prisma para uma arquitetura sem banco de dados.',
      links: [
        { label: 'namman.vercel.app', href: 'https://namman.vercel.app/' },
        { label: 'Código: github.com/joao-bermal/NAMMAN', href: 'https://github.com/joao-bermal/NAMMAN' },
      ],
      printAllLinks: true,
    },
  ],
  skills: [
    { label: 'Engenharia de IA', items: 'Claude Code como ambiente principal, API do Claude (tool runner, saídas estruturadas, subagentes, prompt caching), skills próprias, CLAUDE.md como contexto de projeto, servidores MCP e conectores (servidor interno bizpoke, ClickUp, Composio para a loja Shopify), automação de navegador, rotinas agendadas de agentes, engenharia de prompts, avaliação de LLMs', onePage: true },
    { label: 'Automação', items: 'n8n (webhooks, novas tentativas, agendamentos, workflows de erro), Docker Compose, pg_net e pg_cron', onePage: true },
    { label: 'Web e entrega', items: 'Next.js, React, TypeScript, Tailwind CSS, Vercel (previews, produção, domínios, variáveis de ambiente), GitHub (branches, pull requests), sprints ágeis', onePage: true },
    { label: 'Dados e APIs', items: 'PostgreSQL, SQL, Supabase (RLS, Edge Functions, Realtime) e Prisma ORM, REST, GraphQL, OAuth 2.0 e PKCE, FastAPI, Node.js', onePage: true },
    { label: 'E-commerce', items: 'Shopify (Admin GraphQL, temas em Liquid, metafields, automações do Messaging), Stripe, Google Merchant Center, Judge.me', onePage: true },
  ],
  education: base.education.map((e, i) =>
    i === 0
      ? {
          ...e,
          details: [
            e.details[0],
            'TCC (9/10): pipeline em PyTorch que estima a razão arteríolo-venular em retinografias: U-Net de vasos (Dice 0,79 fora do treino), rede de artérias e veias com ResNet-50 e um detector de disco óptico que reduziu o erro do centro de 358 para 11 px. Código: github.com/joao-bermal/retinal-avr-pipeline.',
          ],
        }
      : e,
  ),
  // Keep the courses to one line so the tailored CV stays within two pages.
  courses: base.courses.filter((c) => /Python 3|AWS Summit|Esri Developer/.test(c)),
  files: { full: '', onePage: '' },
};
