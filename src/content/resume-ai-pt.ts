import { resume, type Resume } from './resume';

/**
 * Tailored Portuguese CV for prompt engineer and AI agent developer roles (Claude API agents,
 * Claude Code skills and MCP, LLM evaluation). Same layout as the main CV, printed from
 * /pt/cv/pdf/ai-agents/ and /pt/cv/pdf/ai-agents-one-page/ by scripts/build-cv.py into cv-tailored/
 * (kept out of public/docs). Only claims already backed in resume.ts, a repo or a live site.
 * Style rule: no em or en dashes.
 */
const base = resume.pt;

export const resumeAIAgentsPT: Resume = {
  ...base,
  meta: { title: 'Currículo', description: 'João Vitor Bermal Santaniello, engenheiro de prompts e desenvolvedor de agentes de IA.' },
  headline: 'Engenheiro de Prompts e Desenvolvedor de Agentes de IA · API do Claude, MCP, Supabase e n8n',
  summary:
    'Engenheiro de software com seis anos de experiência em produção que hoje constrói com IA no centro do trabalho. Desenvolvo agentes e automações com a API do Claude e o Claude Code: o Triage Desk, demo publicada de triagem de suporte para várias marcas, usa um agente orquestrador com subagentes de políticas e catálogo, ferramentas estritas, saídas estruturadas e prompt caching, a cerca de US$ 0,03 por ticket. Na Bizpoke, escrevi uma biblioteca de 15 skills de Claude Code e um CLAUDE.md raiz usados em 16 pastas de projetos de clientes, e conectei o Claude ao ClickUp e à nossa plataforma de dados por MCP, com gravações sujeitas a aprovação. Como freelancer na Alignerr, escrevi problemas desenhados para derrubar modelos de ponta e revisei prompts e critérios de avaliação. Antes da IA, escrevi FastAPI, Node.js, React e Python à mão por anos. MBA em Engenharia de Software (USP/ESALQ, TCC em deep learning com nota 9/10) e inglês fluente com times dos EUA.',
  summaryShort:
    'Engenheiro de software com seis anos em produção que hoje constrói agentes e automações com a API do Claude e o Claude Code. Agente orquestrador com subagentes no Triage Desk (US$ 0,03 por ticket), 15 skills de Claude Code usadas em 16 pastas de projetos de clientes, conexões MCP com aprovação de gravações e avaliação de modelos de ponta na Alignerr. MBA (USP/ESALQ, TCC 9/10), inglês fluente.',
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
            'Reduzi um fluxo geoespacial recorrente de mais de 3 horas para cerca de 20 minutos com uma ferramenta em Python e GeoPandas, e entreguei indicadores por setor censitário para 16 estados nos estudos de concessão de água e esgoto.',
          ],
        },
        {
          title: 'Plataformas de clientes, escritas à mão',
          bullets: [
            'Principal desenvolvedor do EyeConnect, plataforma de teleoftalmologia em produção (gateway DICOM em Raspberry Pi e entrada de exames por OCR com AWS Textract, com leitores para 14 aparelhos); reescrevi o ISPDrive, SaaS multi-tenant de armazenamento (FastAPI, Next.js), e liderei o front-end e o mobile do DOMO para a Equatorial Energia.',
          ],
        },
      ],
      onePage: [
        'Escrevi 15 skills compartilhadas de Claude Code e um CLAUDE.md raiz herdado por 16 pastas de projetos da Aegea: bootstrap de projeto, cliente da API do ArcGIS, edição de dashboards, documentos de entrega e status reports.',
        'Conectei o Claude Code por MCP ao ClickUp (status reports numa rotina diária agendada) e ao BizpokeBI, cujo servidor MCP ajudei a construir, com gravações sujeitas a aprovação e log de auditoria.',
        'Transformei falhas de sessões reais em salvaguardas nas skills, e reduzi um fluxo geoespacial de 3+ horas para cerca de 20 minutos com uma ferramenta em GeoPandas.',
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
            'Escrevi problemas em Python com soluções de referência, suítes de teste e análises de falha para o LiveCodeBench e o BigCodeBench, cada um desenhado para derrubar pelo menos 2 de 4 modelos de ponta (Qwen, DeepSeek, Claude Sonnet, Nova), e revisei prompts, especificações e critérios de avaliação em tarefas de geração de código, self-repair e execução.',
          ],
        },
      ],
      onePage: ['Escrevi problemas, soluções de referência e testes que derrubam modelos de ponta, e revisei prompts e critérios de avaliação para o LiveCodeBench e o BigCodeBench.'],
    },
    {
      role: 'Estagiário de Desenvolvimento de Software',
      org: 'Bizpoke Soluções em Software',
      place: 'São José dos Campos, SP',
      period: 'Abr 2021 a Dez 2022',
      groups: [{ bullets: ['Entreguei funcionalidades em React, Node.js, Python e C# e produzi dados espaciais com ArcGIS Pro e Enterprise junto a times offshore, em inglês.'] }],
      onePage: null,
    },
  ],
  projects: [
    {
      name: 'Triage Desk',
      role: 'Agente de triagem de suporte para marcas D2C · API do Claude, Supabase, n8n · 2026',
      text: 'Demo publicada de atendimento ao cliente com IA para várias marcas. Webhooks do n8n recebem as mensagens de forma idempotente e chamam uma Edge Function do Supabase, onde um orquestrador Claude (tool runner do SDK, ferramentas estritas, saídas estruturadas, prompt caching) consulta o pedido e os subagentes de políticas e catálogo e devolve prioridade, decisão de escalonamento e um rascunho fundamentado nas políticas, que o time aprova num painel em Next.js. Isolamento por marca com RLS e permissões por coluna no Postgres, cobertos por 14 testes em pgTAP; sincronização da Shopify com HMAC; workflow de erros. Rodada verificada com 10 tickets reais triados com a decisão esperada, em cerca de 20 segundos e US$ 0,03 por ticket.',
      links: [
        { label: 'triage.joaosantaniello.com', href: 'https://triage.joaosantaniello.com' },
        { label: 'Código: github.com/joao-bermal/triage-desk', href: 'https://github.com/joao-bermal/triage-desk' },
      ],
      printAllLinks: true,
      onePage: 'Orquestrador Claude com subagentes, ferramentas estritas e saídas estruturadas numa Edge Function do Supabase, n8n, RLS com pgTAP e Next.js na Vercel.',
    },
    {
      name: 'Oakenmile',
      role: 'Loja de e-commerce nos EUA feita para um cliente com Claude Code · 2026',
      text: 'Loja Shopify em dólar para um cliente que vende produtos para cães no carro e em casa nos EUA, entregue em cerca de cinco semanas: pesquisa de nicho e fornecedores, identidade visual, 15 produtos com imagens geradas por IA, trabalho no tema em Liquid, aprovação no Google Merchant Center e uma campanha de Google Shopping limitada a seis produtos pela taxa de conversão de equilíbrio. Toda mudança na loja passou por um change set em Python sobre a Admin GraphQL API com dry run, backup e minha aprovação, e hoje um agente, numa rotina semanal agendada, lê estoque, custos e resultados dos anúncios.',
      links: [{ label: 'oakenmile.com', href: 'https://oakenmile.com' }],
      onePage: 'Loja Shopify entregue a um cliente em cerca de cinco semanas com Claude Code: 15 produtos, change sets com dry run e aprovação, Google Shopping.',
    },
    {
      name: 'Miau Atelier',
      role: 'Marca de e-commerce operada com Claude Code · 2026',
      text: 'Marca de móveis para gatos para o mercado americano: loja Shopify em dólar com Stripe, conectada ao Claude por um servidor MCP da Composio; ferramentas em Python sobre a Admin GraphQL API para produtos, mídias, metafields, políticas e arquivos do tema; e um pipeline de direção de arte com IA (gerador de prompts com cenas e medidas reais de cada produto, contact sheets para revisão e publicação das imagens aprovadas) por trás dos 15 produtos ativos.',
      links: [{ label: 'miauatelier.com', href: 'https://miauatelier.com' }],
      onePage: 'Loja Shopify operada com Claude Code e um servidor MCP da Composio, com um pipeline de prompts para imagens de produto por trás dos 15 produtos ativos.',
    },
  ],
  skills: [
    { label: 'Agentes e LLMs', items: 'API do Claude (tool runner, ferramentas estritas, saídas estruturadas, subagentes, prompt caching), Claude Code como ambiente principal, skills e CLAUDE.md, servidores MCP (bizpoke interno, ClickUp, Composio), rotinas agendadas de agentes, automação de navegador', onePage: true },
    { label: 'Prompts e avaliação', items: 'engenharia de prompts e de contexto, prompts com cenas para geração de imagens, casos de teste e critérios de avaliação para LLMs, análise de falhas de modelos, salvaguardas e aprovação humana', onePage: true },
    { label: 'Automação', items: 'n8n (webhooks, novas tentativas, agendamentos, workflows de erro), pg_net e pg_cron, Docker Compose', onePage: true },
    { label: 'Back-end e dados', items: 'Python, TypeScript, FastAPI, Node.js, PostgreSQL e SQL, Supabase (RLS, Edge Functions), REST, GraphQL, OAuth 2.0', onePage: true },
    { label: 'Web e entrega', items: 'Next.js, React, Tailwind CSS, Vercel, GitHub (branches, pull requests), Scrum', onePage: true },
    { label: 'Machine learning', items: 'PyTorch (U-Net, ResNet-50), OpenCV, OCR com AWS Textract' },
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
  files: { full: '', onePage: '' },
};
