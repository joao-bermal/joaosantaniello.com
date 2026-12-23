import { resumeAILeadPT } from './resume-ai-lead-pt';
import { type Resume } from './resume';

/**
 * Portuguese version of resume-agentic-quality.ts: tailored CV for agentic software engineering
 * roles that care about the quality of AI-generated code: evaluating model output (Alignerr
 * benchmark work), shipping with coding agents behind tests and review gates (the October 2026
 * pilot), and measuring agents in production (Triage Desk). Same facts as resume-ai-lead-pt.ts,
 * reordered and reworded; printed from /pt/cv/pdf/agentic/ and /pt/cv/pdf/agentic-one-page/ by
 * scripts/build-cv.py into cv-tailored/.
 * Style rule: no em or en dashes.
 */
const base = resumeAILeadPT;
const [bizpoke, alignerr, intern] = base.experience;

export const resumeAgenticPT: Resume = {
  ...base,
  headline: 'Engenheiro de Software · Avaliação de Código Gerado por IA, Entrega Orientada a Testes com Agentes de Código',
  summary:
    'Engenheiro de software com seis anos de experiência em produção que hoje entrega a maior parte do código por meio de agentes de código, e trata testes e revisão como a parte que não pode ser delegada. Na Alignerr avaliei modelos de código de ponta para o LiveCodeBench e o BigCodeBench: problemas em Python com soluções de referência e suítes de teste desenhados para derrubar pelo menos 2 de 4 modelos de ponta, com uma análise de falha escrita para cada problema. Em outubro de 2026 apliquei a mesma disciplina na Bizpoke num piloto de nove dias em que um agente gerente no Claude Code e outros agentes de código reescreveram em paralelo uma plataforma legada de teleoftalmologia: 131 de 145 tarefas planejadas integradas, 3.151 testes de API com 99% de cobertura, 1.129 testes web e 136 jornadas ponta a ponta, com especificações antes do código, TDD e revisões escritas que devolveram trabalho de agentes com falhas de segurança. Também construo agentes (orquestrador na API do Claude com subagentes, medido por custo, latência e quantos rascunhos as pessoas aprovam sem alteração), codifiquei 15 skills compartilhadas de Claude Code usadas em 16 pastas de projetos de clientes e entreguei a loja de e-commerce de um cliente com um fluxo multiagente em que toda mudança na loja publicada exigia dry run e minha aprovação. Antes da IA, fui o principal desenvolvedor de uma plataforma de teleoftalmologia em produção e escrevi FastAPI, Node.js, React e Python à mão por anos. MBA em Engenharia de Software (USP/ESALQ, TCC em deep learning com nota 9/10) e inglês fluente com times dos EUA.',
  summaryShort:
    'Engenheiro de software com seis anos em produção que entrega com agentes de código, com testes e revisão como gate. Avaliei modelos de código de ponta na Alignerr (problemas feitos para derrubar 2 de 4 modelos); conduzi uma reescrita multiagente de nove dias (3.151 testes de API com 99% de cobertura, 1.129 testes web) com especificações, TDD e revisão. MBA (USP/ESALQ, TCC 9/10), inglês fluente.',
  experience: [
    {
      ...bizpoke,
      groups: [
        {
          title: 'Entrega com agentes de código de IA, sob testes e revisão',
          bullets: [
            'Conduzi um piloto de nove dias de reescrita do EyeConnect, plataforma legada em Meteor, para FastAPI e Next.js 16 com agentes de IA escrevendo o código: Claude Code como agente gerente (fila, revisão, integração) e Kimi, Antigravity e Codex como agentes de código em git worktrees paralelos. 131 de 145 tarefas planejadas integradas em 967 commits, com 3.151 testes de API e 99% de cobertura, 1.129 testes web e 136 jornadas ponta a ponta.',
            'Fiz da qualidade o gate, não uma fase: 67 especificações que documentam o comportamento legado com arquivo e linha antes de qualquer código, TDD, camadas garantidas pelo import-linter, métricas de UI conferidas em screenshots e revisões escritas que bloqueiam trabalho novo; o gate de revisão devolveu trabalho de agentes com falhas de segurança antes da integração.',
            'Mantive uma pessoa no controle do risco: tarefas reservadas por caminhos de arquivo exclusivos para os agentes nunca editarem o mesmo código, uma trava única na máquina para os testes pesados e minha aprovação antes de qualquer push ou deploy. Desenhei a reescrita para substituir o sistema legado sem migração de dados (mesmo MongoDB e mesmo formato de documentos), para uma virada única com rollback.',
          ],
        },
        {
          title: 'Ferramentas de agentes para o time de um cliente (Aegea, saneamento)',
          bullets: [
            'Codifiquei 15 skills compartilhadas de Claude Code e um CLAUDE.md raiz herdado por 16 pastas de projetos de clientes, e transformei falhas recorrentes de agentes em salvaguardas escritas nas skills.',
            'Conectei o Claude Code via MCP ao ClickUp e à nossa plataforma de dados geoespaciais, em que toda gravação de agente exige aprovação explícita e fica num log de auditoria; construí um cliente OAuth2 do ArcGIS Enterprise que faz backup de cada item antes de uma edição e separa produção de homologação.',
          ],
        },
        {
          title: 'Plataformas em produção',
          bullets: [
            'Principal desenvolvedor do EyeConnect em 2023 e 2024 (cerca de 40% do seu código em produção): gateway DICOM em Raspberry Pi para clínicas, entrada de exames por OCR com AWS Textract e leitores para 14 aparelhos, e a integração com a API da Clinic Web (Linx).',
            'Reescrevi o ISPDrive, SaaS multi-tenant de armazenamento para provedores de internet, em FastAPI, MongoDB e Next.js 14, com dados restritos por provedor e três papéis de acesso.',
          ],
        },
      ],
      onePage: [
        'Conduzi um piloto de nove dias de reescrita do EyeConnect (Meteor para FastAPI e Next.js 16) com agentes de código sob um agente gerente no Claude Code: 131 de 145 tarefas integradas, 3.151 testes de API com 99% de cobertura, 1.129 testes web, 136 jornadas ponta a ponta.',
        'Fiz da qualidade o gate: especificações antes do código, TDD, camadas com import-linter, revisões escritas que devolveram trabalho de agentes com falhas de segurança, e minha aprovação antes de qualquer push ou deploy.',
        'Codifiquei 15 skills compartilhadas de Claude Code e conexões MCP com gravações sujeitas a aprovação, usadas em 16 pastas de projetos de clientes.',
        'Principal desenvolvedor do EyeConnect (teleoftalmologia em produção): gateway DICOM, OCR de exames para 14 aparelhos.',
      ],
    },
    {
      ...alignerr,
      groups: [
        {
          bullets: [
            'Avaliei modelos de código de ponta escrevendo problemas em Python com soluções de referência e suítes de teste para o LiveCodeBench e o BigCodeBench, cada um desenhado para derrubar pelo menos 2 de 4 modelos de ponta (entre eles Qwen, DeepSeek, Claude Sonnet e Nova).',
            'Cobri tarefas de geração de código, self-repair e execução de código, escrevi uma análise de falha para cada problema explicando onde e por que os modelos erraram, e revisei prompts e critérios de avaliação.',
          ],
        },
      ],
      onePage: [
        'Escrevi problemas em Python, soluções de referência e testes para o LiveCodeBench e o BigCodeBench, feitos para derrubar 2 de 4 modelos de ponta, com análise de falha; revisei prompts e critérios de avaliação.',
      ],
    },
    intern,
  ],
  skills: [
    { label: 'Avaliação de código de IA', items: 'Design de problemas e suítes de teste para benchmarks (LiveCodeBench, BigCodeBench), análise de falhas de modelos, revisão de código de mudanças feitas por agentes, avaliação de LLMs, acompanhamento de taxa de aprovação, custo e latência', onePage: true },
    { label: 'Entrega com agentes', items: 'Claude Code como ambiente principal, fluxos multiagente em git worktrees, especificações antes do código, reserva de tarefas e gates de revisão, skills reutilizáveis e contexto de projeto em CLAUDE.md/AGENTS.md, MCP com aprovação humana e trilhas de auditoria', onePage: true },
    { label: 'Testes e qualidade', items: 'TDD, pytest, testes end-to-end com Playwright, pgTAP, gates de cobertura, checagem de arquitetura em camadas (import-linter), Docker, previews e produção na Vercel', onePage: true },
    { label: 'Back-end e APIs', items: 'Python, FastAPI, Node.js, TypeScript, REST, GraphQL, OAuth 2.0, MongoDB, PostgreSQL e Supabase (RLS)', onePage: true },
    { label: 'Front-end', items: 'React, Next.js, Tailwind CSS, React Native (Expo)', onePage: true },
    { label: 'LLMs e agentes', items: 'API do Claude (tool runner, ferramentas estritas, saídas estruturadas, subagentes, prompt caching), automação com n8n' },
  ],
};
