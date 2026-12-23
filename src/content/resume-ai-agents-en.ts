import { resume, type Resume } from './resume';

/**
 * Tailored English CV for prompt engineer and AI agent developer roles (Claude API agents,
 * Claude Code skills and MCP, LLM evaluation). English version of resume-ai-pt.ts, same layout
 * as the main CV, printed from /cv/pdf/ai-agents/ and /cv/pdf/ai-agents-one-page/ by
 * scripts/build-cv.py into cv-tailored/ (kept out of public/docs). Only claims already backed in
 * resume.ts, a repo or a live site.
 * Style rule: no em or en dashes.
 */
const base = resume.en;

export const resumeAIAgentsEN: Resume = {
  ...base,
  meta: { title: 'CV', description: 'João Vitor Bermal Santaniello, prompt engineer and AI agent developer.' },
  headline: 'Prompt Engineer and AI Agent Developer · Claude API, MCP, Supabase and n8n',
  summary:
    'Software engineer with six years of production experience who now builds with AI at the center of the work. I develop agents and automations with the Claude API and Claude Code: Triage Desk, a live multi-brand support triage demo, uses an orchestrator agent with policy and catalog sub-agents, strict tools, structured outputs and prompt caching, at about US$0.03 per ticket. At Bizpoke I wrote a library of 15 Claude Code skills and a root CLAUDE.md used across 16 client project folders, and connected Claude to ClickUp and our data platform through MCP, with every write gated by approval. As a freelancer at Alignerr I wrote problems designed to break frontier models and reviewed prompts and grading criteria. Before AI I wrote FastAPI, Node.js, React and Python by hand for years. MBA in Software Engineering (USP/ESALQ, deep learning thesis graded 9/10), fluent English with US teams.',
  summaryShort:
    'Software engineer with six years in production who now builds agents and automations with the Claude API and Claude Code. Orchestrator agent with sub-agents in Triage Desk (US$0.03 per ticket), 15 Claude Code skills used across 16 client project folders, MCP connections with approval-gated writes and frontier model evaluation at Alignerr. MBA (USP/ESALQ, thesis 9/10), fluent English.',
  experience: [
    {
      role: 'Software Developer',
      org: 'Bizpoke Soluções em Software',
      place: 'São José dos Campos, SP',
      period: 'Dec 2022 to Present',
      groups: [
        {
          title: 'AI-augmented delivery for Aegea, one of the largest sanitation groups in Brazil',
          bullets: [
            'Authored a shared library of 15 Claude Code skills and a root CLAUDE.md that every project folder inherits, so any teammate who opens Claude Code gets the same project bootstrap, ArcGIS API client, dashboard editing playbook, delivery document template and status reporting across 13 Aegea projects.',
            'Connected Claude Code to ClickUp through MCP to build client status reports from Epic cards, per project and as a consolidated portfolio view refreshed by a scheduled daily routine, replacing hand-written status updates.',
            'Contributed to BizpokeBI, the team’s geospatial data platform (FastAPI, DuckDB with Apache Sedona, H3, Redis queues), and to its bizpoke MCP server, which gives Claude the dataset catalog, processing pipelines, jobs and ArcGIS tools, with every write gated by explicit approval and an audit log.',
            'Built an OAuth2 client for the ArcGIS Enterprise REST API with automatic backups before every edit and strict separation of production and staging portals, so the agent can update dashboards and web maps in bulk without risk.',
            'Turned recurring failures into guardrails: the dashboard skill documents traps found in real sessions (edits kept only in memory, schema quirks, filter bugs) and verifies saves through network requests, so the agent does not repeat them.',
            'Cut a recurring geospatial workflow from more than 3 hours to about 20 minutes with a Python and GeoPandas tool, and delivered census tract indicators for 16 Brazilian states for water and sewer concession studies.',
          ],
        },
        {
          title: 'Client platforms, written by hand',
          bullets: [
            'Main developer of EyeConnect, a teleophthalmology platform in production (Raspberry Pi DICOM gateway and OCR intake with AWS Textract, with parsers for 14 exam devices); rewrote ISPDrive, a multi-tenant storage SaaS (FastAPI, Next.js), and led front-end and mobile delivery of DOMO for Equatorial Energia.',
          ],
        },
      ],
      onePage: [
        'Authored 15 shared Claude Code skills and a root CLAUDE.md inherited by 16 Aegea project folders: project bootstrap, ArcGIS API client, dashboard editing, delivery documents and status reporting.',
        'Connected Claude Code through MCP to ClickUp (status reports on a scheduled daily routine) and to BizpokeBI, whose MCP server I helped build, with approval-gated writes and an audit log.',
        'Turned failures from real sessions into guardrails in the skills, and cut a geospatial workflow from 3+ hours to about 20 minutes with a GeoPandas tool.',
      ],
    },
    {
      role: 'AI Coding Benchmark Contributor (freelance)',
      org: 'Alignerr',
      place: 'Remote',
      period: 'May 2025 to Oct 2025',
      groups: [
        {
          bullets: [
            'Wrote Python problems with reference solutions, test suites and failure analyses for LiveCodeBench and BigCodeBench, each designed to break at least 2 of 4 frontier models (Qwen, DeepSeek, Claude Sonnet, Nova), and reviewed prompts, specifications and grading criteria across code generation, self-repair and code execution tasks.',
          ],
        },
      ],
      onePage: ['Wrote problems, reference solutions and tests that break frontier models, and reviewed prompts and grading criteria for LiveCodeBench and BigCodeBench.'],
    },
    {
      role: 'Software Development Intern',
      org: 'Bizpoke Soluções em Software',
      place: 'São José dos Campos, SP',
      period: 'Apr 2021 to Dec 2022',
      groups: [{ bullets: ['Shipped React, Node.js, Python and C# features and produced spatial data with ArcGIS Pro and Enterprise alongside offshore teams, in English.'] }],
      onePage: null,
    },
  ],
  projects: [
    {
      name: 'Triage Desk',
      role: 'Support triage agent for D2C brands · Claude API, Supabase, n8n · 2026',
      text: 'Live demo of AI customer support for several brands. n8n webhooks ingest messages idempotently and call a Supabase Edge Function where a Claude orchestrator (SDK tool runner, strict tools, structured outputs, prompt caching) looks up the order and consults policy and catalog sub-agents, returning priority, an escalation decision and a policy-grounded draft that staff approve in a Next.js dashboard. Brand isolation with Postgres RLS and column grants, covered by 14 pgTAP tests; HMAC verified Shopify sync; error workflow. Verified run: 10 real tickets triaged with the expected decision, in about 20 seconds and US$0.03 per ticket.',
      links: [
        { label: 'triage.joaosantaniello.com', href: 'https://triage.joaosantaniello.com' },
        { label: 'Code: github.com/joao-bermal/triage-desk', href: 'https://github.com/joao-bermal/triage-desk' },
      ],
      printAllLinks: true,
      onePage: 'Claude orchestrator with sub-agents, strict tools and structured outputs in a Supabase Edge Function, n8n, RLS with pgTAP tests and Next.js on Vercel.',
    },
    {
      name: 'Oakenmile',
      role: 'US e-commerce store built for a client with Claude Code · 2026',
      text: 'A USD Shopify store for a client selling dog car and home products in the US, delivered in about five weeks: niche and supplier research, brand identity, 15 products with AI imagery, Liquid theme work, Google Merchant Center approval and a Google Shopping campaign limited to six products by break-even conversion rate. Every store change went through a Python change set over the Admin GraphQL API with a dry run, a backup and my approval, and today a scheduled weekly agent routine reads stock, costs and ad results.',
      links: [{ label: 'oakenmile.com', href: 'https://oakenmile.com' }],
      onePage: 'Shopify store delivered to a client in about five weeks with Claude Code: 15 products, change sets with dry run and approval, Google Shopping.',
    },
    {
      name: 'Miau Atelier',
      role: 'E-commerce brand run with Claude Code · 2026',
      text: 'A cat furniture brand for the US market: Shopify store in USD with Stripe, connected to Claude through a Composio MCP server; Python tooling over the Admin GraphQL API for products, media, metafields, policies and theme files; and an AI art direction pipeline (a prompt builder with room scenes and real product dimensions, contact sheets for review and publishing of the approved images) behind the 15 live products.',
      links: [{ label: 'miauatelier.com', href: 'https://miauatelier.com' }],
      onePage: 'Shopify store run with Claude Code and a Composio MCP server, with a prompt pipeline for product images behind the 15 live products.',
    },
  ],
  skills: [
    { label: 'Agents and LLMs', items: 'Claude API (tool runner, strict tools, structured outputs, sub-agents, prompt caching), Claude Code as primary environment, skills and CLAUDE.md, MCP servers (internal bizpoke, ClickUp, Composio), scheduled agent routines, browser automation', onePage: true },
    { label: 'Prompts and evaluation', items: 'prompt and context engineering, scene prompts for image generation, test cases and grading criteria for LLMs, model failure analysis, guardrails and human approval', onePage: true },
    { label: 'Automation', items: 'n8n (webhooks, retries, schedules, error workflows), pg_net and pg_cron, Docker Compose', onePage: true },
    { label: 'Back end and data', items: 'Python, TypeScript, FastAPI, Node.js, PostgreSQL and SQL, Supabase (RLS, Edge Functions), REST, GraphQL, OAuth 2.0', onePage: true },
    { label: 'Web and delivery', items: 'Next.js, React, Tailwind CSS, Vercel, GitHub (branches, pull requests), Scrum', onePage: true },
    { label: 'Machine learning', items: 'PyTorch (U-Net, ResNet-50), OpenCV, OCR with AWS Textract' },
  ],
  education: base.education.map((e, i) =>
    i === 0
      ? {
          ...e,
          details: [
            e.details[0],
            'Thesis (9/10): PyTorch pipeline that estimates the arteriolar-to-venular ratio from retinal photographs: vessel U-Net (Dice 0.79 held out), ResNet-50 artery and vein network, optic disc model that cut the center error from 358 to 11 px. Code: github.com/joao-bermal/retinal-avr-pipeline.',
          ],
        }
      : e,
  ),
  files: { full: '', onePage: '' },
};
