import type { Metadata } from 'next';

import { ResumeDocument } from '@/components/ResumeDocument';
import { resumeAIAgentsPT } from '@/content/resume-ai-pt';

// Tailored print source (prompt engineer and AI agent developer roles, Portuguese) for scripts/build-cv.py. Not linked and kept out of search.
export const metadata: Metadata = { title: 'Currículo', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main className="cv-print theme-light">
      <ResumeDocument locale="pt" variant="onePage" data={resumeAIAgentsPT} />
    </main>
  );
}
