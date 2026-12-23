import { resume, type Resume } from './resume';
import { resumeAgentic } from './resume-agentic-quality';
import { resumeAgenticPT } from './resume-agentic-quality-pt';
import { resumeAI } from './resume-ai';
import { resumeAIAgentsEN } from './resume-ai-agents-en';
import { resumeAILead } from './resume-ai-lead';
import { resumeAILeadPT } from './resume-ai-lead-pt';
import { resumeAIProductPT } from './resume-ai-product-pt';
import { resumeAIAgentsPT } from './resume-ai-pt';
import type { Locale } from './site';

/**
 * Every CV version, each in Portuguese and English. Single source for:
 * - the print routes /cv/pdf/[slug]/ and /pt/cv/pdf/[slug]/ (full and one page),
 * - the private library page /cv/versions/ and /pt/cv/versions/ (not linked, not indexed),
 * - scripts/build-cv.py, which reads the print jobs from /cv-print-jobs.json after a build.
 * The main version keeps its routes (full, one-page) and its PDFs in public/docs/; the others
 * print to public/docs/versions/. To add a version: write the content file in both languages
 * and add one entry here.
 */
export type CvVersion = {
  slug: string;
  label: Record<Locale, string>;
  /** When to send this version. */
  use: Record<Locale, string>;
  data: Record<Locale, Resume>;
  /** PDF file names, without folder. */
  files: Record<Locale, { full: string; onePage: string }>;
};

export const cvVersions: CvVersion[] = [
  {
    slug: 'main',
    label: { pt: 'Principal', en: 'Main' },
    use: {
      pt: 'Vagas de desenvolvimento em geral: full-stack, entrega com IA e dados geoespaciais. É a versão do site.',
      en: 'General software roles: full-stack, AI-augmented delivery and geospatial data. The version on the site.',
    },
    data: { pt: resume.pt, en: resume.en },
    files: {
      pt: { full: 'Joao_Santaniello_Curriculo_PT.pdf', onePage: 'Joao_Santaniello_Curriculo_1pag_PT.pdf' },
      en: { full: 'Joao_Santaniello_CV_EN.pdf', onePage: 'Joao_Santaniello_Resume_EN.pdf' },
    },
  },
  {
    slug: 'ai-lead',
    label: { pt: 'Desenvolvedor com IA', en: 'AI-native developer' },
    use: {
      pt: 'Vagas de desenvolvedor ou engenheiro de software com IA: aplicações com agentes de LLM, APIs e interfaces, integração com legado.',
      en: 'Developer or software engineer roles built around AI: agentic LLM applications, APIs and UIs, legacy integration.',
    },
    data: { pt: resumeAILeadPT, en: resumeAILead },
    files: {
      pt: { full: 'Joao_Santaniello_Curriculo_Desenvolvedor_IA_PT.pdf', onePage: 'Joao_Santaniello_Curriculo_1pag_Desenvolvedor_IA_PT.pdf' },
      en: { full: 'Joao_Santaniello_CV_AI_Engineering_Lead.pdf', onePage: 'Joao_Santaniello_Resume_AI_Engineering_Lead.pdf' },
    },
  },
  {
    slug: 'agentic',
    label: { pt: 'Desenvolvimento agentic', en: 'Agentic development' },
    use: {
      pt: 'Vagas de desenvolvimento com agentes de código e avaliação de código gerado por IA (Alignerr, testes, revisão).',
      en: 'Roles about shipping with coding agents and evaluating AI-generated code (Alignerr, tests, review).',
    },
    data: { pt: resumeAgenticPT, en: resumeAgentic },
    files: {
      pt: { full: 'Joao_Santaniello_Curriculo_Agentic_PT.pdf', onePage: 'Joao_Santaniello_Curriculo_1pag_Agentic_PT.pdf' },
      en: { full: 'Joao_Santaniello_CV_Software_Engineer.pdf', onePage: 'Joao_Santaniello_Resume_Software_Engineer.pdf' },
    },
  },
  {
    slug: 'ai',
    label: { pt: 'Produto com IA', en: 'AI product' },
    use: {
      pt: 'Vagas de produto com IA e e-commerce: Claude Code, Next.js na Vercel, Supabase e n8n.',
      en: 'AI product and e-commerce roles: Claude Code, Next.js on Vercel, Supabase and n8n.',
    },
    data: { pt: resumeAIProductPT, en: resumeAI },
    files: {
      pt: { full: 'Joao_Santaniello_Curriculo_Produto_IA_PT.pdf', onePage: 'Joao_Santaniello_Curriculo_1pag_Produto_IA_PT.pdf' },
      en: { full: 'Joao_Santaniello_CV_AI_Product_Engineer.pdf', onePage: 'Joao_Santaniello_Resume_AI_Product_Engineer.pdf' },
    },
  },
  {
    slug: 'ai-agents',
    label: { pt: 'Agentes de IA e prompts', en: 'AI agents and prompts' },
    use: {
      pt: 'Vagas de engenheiro de prompts ou desenvolvedor de agentes: API do Claude, MCP, skills, avaliação de LLM.',
      en: 'Prompt engineer or AI agent developer roles: Claude API, MCP, skills, LLM evaluation.',
    },
    data: { pt: resumeAIAgentsPT, en: resumeAIAgentsEN },
    files: {
      pt: { full: 'Joao_Santaniello_Curriculo_Agentes_IA_PT.pdf', onePage: 'Joao_Santaniello_Curriculo_1pag_Agentes_IA_PT.pdf' },
      en: { full: 'Joao_Santaniello_CV_AI_Agent_Developer.pdf', onePage: 'Joao_Santaniello_Resume_AI_Agent_Developer.pdf' },
    },
  },
];

export type CvVariant = 'full' | 'onePage';

/** Print route segment under /cv/pdf/: the main version keeps full and one-page. */
export const printSlug = (v: CvVersion, variant: CvVariant) =>
  v.slug === 'main' ? (variant === 'full' ? 'full' : 'one-page') : variant === 'full' ? v.slug : `${v.slug}-one-page`;

export const printPath = (locale: Locale, v: CvVersion, variant: CvVariant) =>
  `${locale === 'pt' ? '/pt' : ''}/cv/pdf/${printSlug(v, variant)}/`;

/** Served path of a version's PDF. */
export const pdfPath = (locale: Locale, v: CvVersion, variant: CvVariant) =>
  `/docs/${v.slug === 'main' ? '' : 'versions/'}${v.files[locale][variant]}`;

/** Every print route, for generateStaticParams and the PDF build. */
export const printJobs = () =>
  cvVersions.flatMap((v) =>
    (['pt', 'en'] as const).flatMap((locale) =>
      (['full', 'onePage'] as const).map((variant) => ({
        locale,
        slug: printSlug(v, variant),
        route: printPath(locale, v, variant),
        pdf: pdfPath(locale, v, variant),
        maxPages: variant === 'full' ? 2 : 1,
        version: v,
        variant,
      })),
    ),
  );

export const findPrintJob = (locale: Locale, slug: string) => printJobs().find((j) => j.locale === locale && j.slug === slug);
