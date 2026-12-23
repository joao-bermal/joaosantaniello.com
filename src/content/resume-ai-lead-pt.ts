import { resume, type Resume } from './resume';

/**
 * Portuguese version of resume-ai-lead.ts: tailored CV for AI engineering lead roles (AI-native
 * engineers who turn LLM capabilities into secure, tested agentic software, embedded with business
 * teams). Same facts, numbers and structure as the English file, built on resume.pt and reusing its
 * wording where the same fact is already phrased there. Printed from /pt/cv/pdf/ai-lead/ and
 * /pt/cv/pdf/ai-lead-one-page/ by scripts/build-cv.py into cv-tailored/ (kept out of public/docs).
 * Style rule: no em or en dashes.
 */
const base = resume.pt;

export const resumeAILeadPT: Resume = {
  ...base,
  meta: { title: 'Currículo', description: 'João Vitor Bermal Santaniello, engenheiro de software com IA.' },
  headline: 'Engenheiro de Software com IA · Aplicações com Agentes de LLM, APIs e Interfaces Full-Stack, Integração com Legado',
  summary:
    'Engenheiro de software com foco em IA, com seis anos de experiência em produção, boa parte direto com os times de negócio dos clientes. Construo aplicações com agentes de ponta a ponta: agentes na API do Claude (orquestrador com subagentes, ferramentas estritas, saídas estruturadas, prompt caching) por trás de Edge Functions do Supabase, row-level security no Postgres e telas de revisão em Next.js, medidos por custo, latência e taxa de aprovação. Em outubro de 2026 conduzi um piloto de nove dias em que um agente gerente no Claude Code e outros agentes de código reescreveram em paralelo uma plataforma legada de teleoftalmologia: 131 de 145 tarefas planejadas integradas, 3.151 testes de API com 99% de cobertura, 1.129 testes web e 136 jornadas ponta a ponta, com especificações, revisão e testes automatizados como gate. Para o meu time na Bizpoke codifico ativos reutilizáveis: 15 skills compartilhadas de Claude Code usadas em 16 pastas de projetos de clientes, e conexões MCP em que gravações de agentes na nossa plataforma de dados exigem aprovação explícita. Por conta própria, entreguei a loja de e-commerce de um cliente nos EUA em cerca de cinco semanas, com agentes e dry run, backup e minha aprovação em toda mudança. Antes da IA, fui o principal desenvolvedor de uma plataforma de teleoftalmologia em produção e escrevi FastAPI, Node.js, React e Python à mão por anos. MBA em Engenharia de Software (USP/ESALQ, TCC em deep learning com nota 9/10) e inglês fluente com times dos EUA.',
  summaryShort:
    'Engenheiro de software com foco em IA, com seis anos em produção. Construo agentes na API do Claude medidos por custo e aprovação; conduzi um piloto multiagente de engenharia de nove dias (131 de 145 tarefas, 3.151 testes de API com 99% de cobertura); criei 15 skills de Claude Code e conexões MCP usadas em 16 projetos de clientes. MBA (USP/ESALQ, TCC 9/10), inglês fluente.',
  experience: [
    {
      role: 'Desenvolvedor de Software',
      org: 'Bizpoke Soluções em Software',
      place: 'São José dos Campos, SP',
      period: 'Dez 2022 até o momento',
      groups: [
        {
          title: 'Liderança de entregas com agentes de código de IA',
          bullets: [
            'Conduzi um piloto de nove dias de reescrita do EyeConnect, plataforma legada em Meteor, para FastAPI e Next.js 16: Claude Code como agente gerente (fila, revisão, integração) e Kimi, Antigravity e Codex como agentes de código em git worktrees paralelos. 131 de 145 tarefas planejadas integradas em 967 commits, com 3.151 testes de API e 99% de cobertura, 1.129 testes web e 136 jornadas ponta a ponta.',
            'Desenhei a reescrita para substituir o sistema legado sem migração de dados: mesmo MongoDB e mesmo formato de documentos (ids do Meteor, hashes de senha, gravações da trilha de auditoria) para uma virada única com rollback, camadas garantidas pelo import-linter e 67 especificações que documentam o comportamento legado com arquivo e linha antes de qualquer código.',
            'Defini o modelo de operação com uma pessoa no controle do risco: TDD, tarefas reservadas por arquivo, revisões escritas que bloqueiam trabalho novo, métricas de UI conferidas em screenshots e minha aprovação antes de qualquer push ou deploy; o gate de revisão devolveu trabalho de agentes com falhas de segurança antes da integração.',
          ],
        },
        {
          title: 'Junto à Aegea, um dos maiores grupos de saneamento do Brasil',
          bullets: [
            'Codifiquei os ativos reutilizáveis do time: 15 skills compartilhadas de Claude Code e um CLAUDE.md raiz herdado por 16 pastas de projetos da Aegea (bootstrap, API do ArcGIS, dashboards, Oracle, documentos de entrega, status reports).',
            'Conectei o Claude Code via MCP ao ClickUp para status reports diários aos clientes e contribuí com o BizpokeBI, nossa plataforma de dados geoespaciais (FastAPI, DuckDB, Apache Sedona), e seu servidor MCP, em que toda gravação de agente exige aprovação e fica em log de auditoria.',
            'Construí um cliente OAuth2 para a API REST do ArcGIS Enterprise que faz backup de cada item antes de uma edição e separa produção de homologação, e transformei falhas recorrentes de agentes em salvaguardas escritas nas skills.',
            'Trabalhei direto com o planejamento de expansão da Aegea, dos requisitos às especificações, testes de aceite e documentos de entrega, e reduzi um fluxo geoespacial recorrente de mais de 3 horas para cerca de 20 minutos com uma ferramenta reutilizável em Python e GeoPandas.',
          ],
        },
        {
          title: 'Plataformas em produção',
          bullets: [
            'Principal desenvolvedor do EyeConnect em 2023 e 2024 (cerca de 40% do seu código em produção): construí sozinho um gateway DICOM em Raspberry Pi para clínicas, levei para a plataforma a entrada de exames por OCR com AWS Textract, com leitores para 14 aparelhos, e integrei a API da Clinic Web (Linx) para buscar pacientes e devolver os exames concluídos.',
            'Reescrevi o ISPDrive, SaaS multi-tenant de armazenamento para provedores de internet, em FastAPI, MongoDB e Next.js 14, com dados restritos por provedor e três papéis de acesso, e liderei o front-end e o mobile do DOMO (Equatorial Energia) em sprints de duas semanas.',
          ],
        },
      ],
      onePage: [
        'Conduzi um piloto de nove dias de reescrita do EyeConnect (Meteor para FastAPI e Next.js 16) com agentes de código sob um agente gerente no Claude Code: 131 de 145 tarefas, 3.151 testes de API com 99% de cobertura, 1.129 testes web.',
        'Defini o modelo de operação dos agentes: especificações com referência ao legado antes do código, TDD, revisões escritas e minha aprovação antes de qualquer push ou deploy.',
        'Codifiquei 15 skills compartilhadas de Claude Code e conexões MCP (ClickUp, nossa plataforma de dados) usadas em 16 pastas de projetos da Aegea, e reduzi um fluxo geoespacial de 3+ horas para cerca de 20 minutos.',
        'Principal desenvolvedor do EyeConnect (teleoftalmologia, em produção): gateway DICOM em Raspberry Pi, entrada de exames por OCR com AWS Textract para 14 aparelhos, integração com a Clinic Web.',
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
            'Escrevi problemas em Python com soluções de referência e suítes de teste para o LiveCodeBench e o BigCodeBench, cada um desenhado para derrubar pelo menos 2 de 4 modelos de ponta, com uma análise de falha por problema, e revisei prompts e critérios de avaliação.',
          ],
        },
      ],
      onePage: ['Desenhei problemas, soluções de referência e testes que derrubam modelos de código de ponta, e revisei prompts e critérios de avaliação para o LiveCodeBench e o BigCodeBench.'],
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
      role: 'Triagem de suporte com agentes · API do Claude, Supabase, n8n · 2026',
      text: 'Demo publicada de triagem de suporte com IA para várias marcas D2C. Um orquestrador Claude numa Edge Function do Supabase (tool runner do SDK, ferramentas estritas, saídas estruturadas, prompt caching) consulta o pedido e subagentes de políticas e catálogo e devolve categoria, prioridade, escalonamento e um rascunho que o time aprova no Next.js. Métricas de custo, latência e rascunhos aprovados sem edição; cerca de US$ 0,03 e 20 segundos por ticket. Isolamento por marca com RLS no Postgres, coberto por 14 testes em pgTAP; ingestão idempotente no n8n.',
      links: [
        { label: 'triage.joaosantaniello.com', href: 'https://triage.joaosantaniello.com' },
        { label: 'Código: github.com/joao-bermal/triage-desk', href: 'https://github.com/joao-bermal/triage-desk' },
      ],
      printAllLinks: true,
      onePage: 'Orquestrador Claude com subagentes, ferramentas estritas e saídas estruturadas; custo, latência e taxa de aprovação medidos por ticket (cerca de US$ 0,03); RLS com testes em pgTAP.',
    },
    {
      name: 'Oakenmile',
      role: 'Loja de e-commerce para um cliente, feita com agentes de código · 2026',
      text: 'Loja Shopify em dólar para um cliente que vende nos EUA, entregue em cerca de cinco semanas por agentes do Claude Code sob minha revisão: identidade, 15 produtos, Merchant Center e Google Shopping. Toda mudança na loja passou por change set na Admin GraphQL API com dry run, backup e minha aprovação.',
      links: [{ label: 'oakenmile.com', href: 'https://oakenmile.com' }],
      onePage: 'Loja entregue em cinco semanas por agentes sob minha revisão; toda mudança na loja publicada só com dry run e aprovação.',
    },
    {
      name: 'Miau Atelier',
      role: 'Marca de e-commerce D2C operada com IA · 2026',
      text: 'Marca de móveis para gatos nos EUA que eu opero: loja Shopify em dólar com Stripe, administrada pelo Claude Code por um servidor MCP da Composio, automações em Python sobre a Admin GraphQL API e um pipeline de direção de arte com IA generativa por trás dos 15 produtos ativos.',
      links: [{ label: 'miauatelier.com', href: 'https://miauatelier.com' }],
      webOnly: true,
    },
  ],
  skills: [
    { label: 'LLMs e agentes', items: 'API do Claude (tool runner, ferramentas estritas, saídas estruturadas, subagentes, prompt caching), prompt chaining e engenharia de contexto, servidores e conectores MCP, aprovação humana e trilhas de auditoria, avaliação de LLMs, acompanhamento de custo e latência', onePage: true },
    { label: 'Entrega com IA', items: 'Claude Code como ambiente principal, fluxos multiagente em git worktrees, reserva de tarefas e gates de revisão, skills reutilizáveis e contexto de projeto em CLAUDE.md/AGENTS.md, rotinas agendadas de agentes, automação com n8n', onePage: true },
    { label: 'Back-end e APIs', items: 'Python, FastAPI, Node.js, TypeScript, REST, GraphQL, OAuth 2.0, MongoDB, PostgreSQL e Supabase (RLS), DuckDB', onePage: true },
    { label: 'Front-end', items: 'React, Next.js, Tailwind CSS, React Native (Expo)', onePage: true },
    { label: 'Qualidade e entrega', items: 'TDD, pytest, testes end-to-end com Playwright, pgTAP, checagem de arquitetura em camadas (import-linter), Docker e Docker Compose, AWS (S3, Textract, EC2), previews e produção na Vercel', onePage: true },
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
  courses: base.courses.filter((c) => /Python 3|AWS Summit/.test(c)),
  files: { full: '', onePage: '' },
};
