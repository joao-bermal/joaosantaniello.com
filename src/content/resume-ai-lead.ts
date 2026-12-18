import { resume, type Resume } from './resume';

/**
 * Tailored English CV for AI engineering lead roles (AI-native engineers who turn LLM
 * capabilities into secure, tested agentic software, embedded with business teams). Same layout
 * as the main CV, printed from /en/cv/pdf/ai-lead/ and /en/cv/pdf/ai-lead-one-page/ by
 * scripts/build-cv.py into cv-tailored/ (kept out of public/docs). Only claims that can be shown
 * in a repo, a live site or a working folder; the October 2026 multi-agent pilot is backed by
 * the report in the client repository (docs/relatorio-andamento-2026-10-22.md on master-rework).
 * Style rule: no em or en dashes.
 */
const base = resume.en;

export const resumeAILead: Resume = {
  ...base,
  meta: { title: 'CV', description: 'João Vitor Bermal Santaniello, AI-native software engineer.' },
  headline: 'AI-Native Software Engineer · Agentic LLM Applications, Full-Stack APIs and UIs, Legacy Integration',
  summary:
    'AI-native software engineer with six years of production experience, much of it working directly with client business teams, turning LLM capabilities into working software. I build agentic applications end to end: Claude API agents (orchestrator with sub-agents, strict tools, structured outputs, prompt caching) behind Supabase Edge Functions, Postgres row-level security and Next.js review screens, measured by cost, latency and how many drafts people approve unchanged. In October 2026 I ran a nine-day pilot in which a Claude Code manager agent and other coding agents rewrote a legacy teleophthalmology platform in parallel: 131 of 145 planned tasks integrated, 3,151 API tests at 99% coverage, 1,129 web tests and 136 end-to-end journeys, behind specs, code review and automated test gates. For my team at Bizpoke I codify reusable assets: 15 shared Claude Code skills and project context files used across 16 client project folders, and MCP connections where agent writes to our data platform need explicit approval. On my own, I delivered a US e-commerce store to a client in about five weeks with a multi-agent workflow where every change to the live store needed a dry run, a backup and my approval. Before AI I was the main developer of a teleophthalmology platform in production, integrating clinic devices and the Clinic Web system, and wrote FastAPI, Node.js, React and Python by hand for years. MBA in Software Engineering (USP/ESALQ, deep learning thesis graded 9/10), fluent English with US teams.',
  summaryShort:
    'AI-native software engineer with six years in production, much of it with client teams. I build Claude API agents with sub-agents, strict tools and structured outputs, measured by cost and approval rate; ran a nine-day multi-agent engineering pilot (131 of 145 tasks, 3,151 API tests at 99% coverage); codified 15 Claude Code skills and MCP connections used across 16 client project folders; and delivered a client e-commerce store with a multi-agent workflow. Main developer of a teleophthalmology platform in production. MBA (USP/ESALQ, thesis 9/10), fluent English.',
  experience: [
    {
      role: 'Software Developer',
      org: 'Bizpoke Soluções em Software',
      place: 'São José dos Campos, SP',
      period: 'Dec 2022 to Present',
      groups: [
        {
          title: 'Leading delivery with AI coding agents',
          bullets: [
            'Ran a nine-day pilot rewrite of EyeConnect, a legacy Meteor platform, into FastAPI and Next.js 16 with AI agents doing the coding: Claude Code as manager agent (queue, review, integration) and Kimi, Antigravity and Codex as coding agents in parallel git worktrees. 131 of 145 planned tasks integrated across 967 commits, with 3,151 API tests at 99% coverage, 1,129 web tests and 136 end-to-end journeys.',
            'Designed it to replace the legacy app without a data migration: same MongoDB and document format (Meteor ids, password hashes, audit trail writes) for a single cutover with rollback, layers enforced by import-linter, and 67 specs that document legacy behavior with file and line references before any code.',
            'Defined the operating model and kept a human in charge of risk: TDD, task claims on exclusive file paths, written reviews that block new work, UI metrics checked on screenshots, one machine-wide lock for heavy test runs, and my approval before anything was pushed or deployed; the review gate sent back agent work with security gaps before integration.',
          ],
        },
        {
          title: 'Embedded with Aegea, one of the largest sanitation groups in Brazil',
          bullets: [
            'Codified the team’s reusable assets: 15 shared Claude Code skills and a root CLAUDE.md inherited by 16 Aegea project folders (project scaffold, ArcGIS API client, dashboard editing, Oracle queries, delivery documents, status reporting), so every teammate works from the same playbook; one skill turns a new field spreadsheet into updated Survey123 form lists and a synced database registry in a single request.',
            'Connected Claude Code through MCP to ClickUp for scheduled daily client status reports, and contributed to BizpokeBI, our geospatial data platform (FastAPI, DuckDB, Apache Sedona), and its bizpoke MCP server, where every agent write needs explicit approval and lands in an audit log.',
            'Built an OAuth2 client for the ArcGIS Enterprise REST API that backs up every item before an edit and separates production from staging, and turned recurring agent failures into guardrails written into the skills.',
            'Worked directly with Aegea’s expansion planning team, from requirement refinements to specs, acceptance notebooks and delivery documents, and cut a recurring geospatial workflow from more than 3 hours to about 20 minutes with a reusable Python and GeoPandas tool.',
          ],
        },
        {
          title: 'Platforms in production',
          bullets: [
            'Main developer of EyeConnect in 2023 and 2024 (about 40% of its production code): built alone a Raspberry Pi DICOM gateway for clinics, brought OCR intake with AWS Textract into the platform with parsers for 14 exam devices, and integrated the Clinic Web (Linx) API to find patients and send finished exams back.',
            'Rewrote ISPDrive, a multi-tenant storage SaaS for internet providers, in FastAPI, MongoDB and Next.js 14 with provider-scoped data and three access roles, and led front-end and mobile delivery for DOMO (Equatorial Energia) in two-week sprints.',
          ],
        },
      ],
      onePage: [
        'Ran a nine-day pilot rewrite of EyeConnect (legacy Meteor to FastAPI and Next.js 16) with coding agents under a Claude Code manager agent: 131 of 145 tasks integrated, 3,151 API tests at 99% coverage, 1,129 web tests, 136 end-to-end journeys.',
        'Defined the agents’ operating model: specs with legacy file and line references before code, TDD, task claims on exclusive file paths, written reviews that block new work, and my approval before any push or deploy.',
        'Codified 15 shared Claude Code skills and MCP connections (ClickUp, our data platform with approval-gated writes) used across 16 Aegea project folders, and cut a geospatial workflow from 3+ hours to about 20 minutes.',
        'Main developer of EyeConnect (teleophthalmology, in production): Raspberry Pi DICOM gateway, OCR intake with AWS Textract for 14 exam devices, Clinic Web integration.',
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
            'Wrote Python problems with reference solutions and test suites for LiveCodeBench and BigCodeBench, each designed to break at least 2 of 4 frontier models, with a failure analysis per problem, and reviewed prompts and grading criteria.',
          ],
        },
      ],
      onePage: ['Designed problems, reference solutions and tests that break frontier code models, and reviewed prompts and grading criteria for LiveCodeBench and BigCodeBench.'],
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
      role: 'Agentic customer support triage · Claude API, Supabase, n8n · 2026',
      text: 'Live demo of AI support triage for several D2C brands. A Claude orchestrator in a Supabase Edge Function (SDK tool runner, strict tools, structured outputs, prompt caching) looks up the order and consults policy and catalog sub-agents, returning category, priority, an escalation decision and a policy-grounded draft that staff approve in Next.js. A metrics page tracks cost, latency and the share of drafts approved without edits; about US$0.03 and 20 seconds per ticket. Brand isolation with Postgres RLS and column grants, covered by 14 pgTAP tests; idempotent n8n ingestion and an error workflow.',
      links: [
        { label: 'triage.joaosantaniello.com', href: 'https://triage.joaosantaniello.com' },
        { label: 'Code: github.com/joao-bermal/triage-desk', href: 'https://github.com/joao-bermal/triage-desk' },
      ],
      printAllLinks: true,
      onePage: 'Claude orchestrator with sub-agents, strict tools and structured outputs; cost, latency and approval rate tracked per ticket (about US$0.03); RLS with pgTAP tests.',
    },
    {
      name: 'Oakenmile',
      role: 'Client e-commerce store built with coding agents · 2026',
      text: 'A USD Shopify store for a client selling in the US, delivered in about five weeks by Claude Code agents under my review: research, brand, 15 products, Merchant Center and Google Shopping. Every live store change went through an Admin GraphQL change set with a dry run, a backup and my approval.',
      links: [{ label: 'oakenmile.com', href: 'https://oakenmile.com' }],
      onePage: 'Store delivered in five weeks by agents under my review; every live change gated by dry run and approval.',
    },
    {
      name: 'Miau Atelier',
      role: 'D2C e-commerce brand run with AI · 2026',
      text: 'A US cat furniture brand I run: Shopify store in USD with Stripe, managed from Claude Code through a Composio MCP server, Python automation over the Admin GraphQL API, and a generative AI art direction pipeline behind 15 live products.',
      links: [{ label: 'miauatelier.com', href: 'https://miauatelier.com' }],
      webOnly: true,
    },
  ],
  skills: [
    { label: 'LLM and agents', items: 'Claude API (tool runner, strict tools, structured outputs, sub-agents, prompt caching), prompt chaining and context engineering, MCP servers and connectors, human approval and audit trails, LLM evaluation, cost and latency tracking', onePage: true },
    { label: 'AI-driven delivery', items: 'Claude Code as primary environment, multi-agent workflows in git worktrees, task claims and review gates, reusable skills and CLAUDE.md/AGENTS.md project context, scheduled agent routines, n8n automation', onePage: true },
    { label: 'Back end and APIs', items: 'Python, FastAPI, Node.js, TypeScript, REST, GraphQL, OAuth 2.0, MongoDB, PostgreSQL and Supabase (RLS), DuckDB', onePage: true },
    { label: 'Front end', items: 'React, Next.js, Tailwind CSS, React Native (Expo)', onePage: true },
    { label: 'Quality and delivery', items: 'TDD, pytest, Playwright end-to-end tests, pgTAP, layered architecture checks (import-linter), Docker and Docker Compose, AWS (S3, Textract, EC2), Vercel previews and production', onePage: true },
    { label: 'ML', items: 'PyTorch (U-Net, ResNet-50), OpenCV, OCR with AWS Textract' },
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
  courses: base.courses.filter((c) => /Python 3|AWS Summit/.test(c)),
  files: { full: '', onePage: '' },
};
