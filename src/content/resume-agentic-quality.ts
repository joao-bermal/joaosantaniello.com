import { resumeAILead } from './resume-ai-lead';
import { type Resume } from './resume';

/**
 * Tailored English CV for agentic software engineering roles that care about the quality of
 * AI-generated code: evaluating model output (Alignerr benchmark work), shipping with coding
 * agents behind tests and review gates (the October 2026 pilot), and measuring agents in
 * production (Triage Desk). Same facts as resume-ai-lead.ts, reordered and reworded; printed from
 * /cv/pdf/agentic/ and /cv/pdf/agentic-one-page/ by scripts/build-cv.py into cv-tailored/.
 * Style rule: no em or en dashes.
 */
const base = resumeAILead;
const [bizpoke, alignerr, intern] = base.experience;

export const resumeAgentic: Resume = {
  ...base,
  headline: 'Agentic Software Engineer · Evaluating AI-Generated Code, Test-Driven Delivery with Coding Agents',
  summary:
    'Software engineer with six years of production experience who now ships most code through coding agents, and treats tests and review as the part that cannot be delegated. At Alignerr I evaluated frontier code models for LiveCodeBench and BigCodeBench: Python problems with reference solutions and test suites designed to break at least 2 of 4 frontier models, with a written failure analysis for every problem. In October 2026 I applied the same discipline at Bizpoke in a nine-day pilot where a Claude Code manager agent and other coding agents rewrote a legacy teleophthalmology platform in parallel: 131 of 145 planned tasks integrated, 3,151 API tests at 99% coverage, 1,129 web tests and 136 end-to-end journeys, with specs before code, TDD and written reviews that sent back agent work with security gaps. I also build agents myself (Claude API orchestrator with sub-agents, measured by cost, latency and how many drafts people approve unchanged), codified 15 shared Claude Code skills used across 16 client project folders, and delivered a client e-commerce store with a multi-agent workflow where every live change needed a dry run and my approval. Before AI I was the main developer of a teleophthalmology platform in production and wrote FastAPI, Node.js, React and Python by hand for years. MBA in Software Engineering (USP/ESALQ, deep learning thesis graded 9/10), fluent English with US teams.',
  summaryShort:
    'Software engineer with six years in production who ships through coding agents and keeps tests and review as the gate. Evaluated frontier code models at Alignerr (problems and test suites built to break at least 2 of 4 models, with failure analysis); ran a nine-day multi-agent rewrite with 3,151 API tests at 99% coverage, 1,129 web tests and 136 end-to-end journeys behind specs, TDD and review gates; builds Claude API agents measured by cost and approval rate. MBA (USP/ESALQ, thesis 9/10), fluent English.',
  experience: [
    {
      ...bizpoke,
      groups: [
        {
          title: 'Shipping with AI coding agents behind tests and review',
          bullets: [
            'Ran a nine-day pilot rewrite of EyeConnect, a legacy Meteor platform, into FastAPI and Next.js 16 with AI agents doing the coding: Claude Code as manager agent (queue, review, integration) and Kimi, Antigravity and Codex as coding agents in parallel git worktrees. 131 of 145 planned tasks integrated across 967 commits, with 3,151 API tests at 99% coverage, 1,129 web tests and 136 end-to-end journeys.',
            'Made quality the gate, not a phase: 67 specs documenting legacy behavior with file and line references before any code, TDD, layers enforced by import-linter, UI metrics checked on screenshots, and written reviews that block new work; the review gate sent back agent work with security gaps before integration.',
            'Kept a human in charge of risk: task claims on exclusive file paths so agents never edit the same code, one machine-wide lock for heavy test runs, and my approval before anything was pushed or deployed. Designed the rewrite to replace the legacy app without a data migration (same MongoDB and document format) for a single cutover with rollback.',
          ],
        },
        {
          title: 'Agent tooling for a client team (Aegea, sanitation)',
          bullets: [
            'Codified 15 shared Claude Code skills and a root CLAUDE.md inherited by 16 client project folders, and turned recurring agent failures into guardrails written into the skills.',
            'Connected Claude Code through MCP to ClickUp and to our geospatial data platform, where every agent write needs explicit approval and lands in an audit log; built an OAuth2 ArcGIS Enterprise client that backs up every item before an edit and separates production from staging.',
          ],
        },
        {
          title: 'Platforms in production',
          bullets: [
            'Main developer of EyeConnect in 2023 and 2024 (about 40% of its production code): Raspberry Pi DICOM gateway for clinics, OCR intake with AWS Textract with parsers for 14 exam devices, and the Clinic Web (Linx) API integration.',
            'Rewrote ISPDrive, a multi-tenant storage SaaS for internet providers, in FastAPI, MongoDB and Next.js 14 with provider-scoped data and three access roles.',
          ],
        },
      ],
      onePage: [
        'Ran a nine-day pilot rewrite of EyeConnect (legacy Meteor to FastAPI and Next.js 16) with coding agents under a Claude Code manager agent: 131 of 145 tasks integrated, 3,151 API tests at 99% coverage, 1,129 web tests, 136 end-to-end journeys.',
        'Made quality the gate: specs with legacy file and line references before code, TDD, import-linter layers, written reviews that block new work and sent back agent work with security gaps, and my approval before any push or deploy.',
        'Codified 15 shared Claude Code skills and approval-gated MCP connections used across 16 client project folders.',
        'Main developer of EyeConnect (teleophthalmology, in production): DICOM gateway, OCR intake for 14 exam devices, Clinic Web integration.',
      ],
    },
    {
      ...alignerr,
      groups: [
        {
          bullets: [
            'Evaluated frontier code models by writing Python problems with reference solutions and test suites for LiveCodeBench and BigCodeBench, each designed to break at least 2 of 4 frontier models (including Qwen, DeepSeek, Claude Sonnet and Nova).',
            'Covered code generation, self-repair and code execution tasks, wrote a failure analysis for every problem explaining where and why the models went wrong, and reviewed prompts and grading criteria.',
          ],
        },
      ],
      onePage: [
        'Wrote Python problems, reference solutions and test suites for LiveCodeBench and BigCodeBench, each built to break at least 2 of 4 frontier code models, with a failure analysis per problem; reviewed prompts and grading criteria.',
      ],
    },
    intern,
  ],
  skills: [
    { label: 'Evaluating AI code', items: 'Benchmark problem and test suite design (LiveCodeBench, BigCodeBench), failure analysis of model output, code review of agent changes, LLM evaluation, approval rate, cost and latency tracking', onePage: true },
    { label: 'Agentic delivery', items: 'Claude Code as primary environment, multi-agent workflows in git worktrees, specs before code, task claims and review gates, reusable skills and CLAUDE.md/AGENTS.md project context, MCP with human approval and audit trails', onePage: true },
    { label: 'Testing and quality', items: 'TDD, pytest, Playwright end-to-end tests, pgTAP, coverage gates, layered architecture checks (import-linter), Docker, Vercel previews and production', onePage: true },
    { label: 'Back end and APIs', items: 'Python, FastAPI, Node.js, TypeScript, REST, GraphQL, OAuth 2.0, MongoDB, PostgreSQL and Supabase (RLS)', onePage: true },
    { label: 'Front end', items: 'React, Next.js, Tailwind CSS, React Native (Expo)', onePage: true },
    { label: 'LLM and agents', items: 'Claude API (tool runner, strict tools, structured outputs, sub-agents, prompt caching), n8n automation' },
  ],
};
