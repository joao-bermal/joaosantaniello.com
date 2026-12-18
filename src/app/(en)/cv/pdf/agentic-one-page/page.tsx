import type { Metadata } from 'next';

import { ResumeDocument } from '@/components/ResumeDocument';
import { resumeAgentic } from '@/content/resume-agentic-quality';

// Tailored print source (agentic engineering, AI code quality) for scripts/build-cv.py. Not linked and kept out of search.
export const metadata: Metadata = { title: 'CV', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main className="cv-print theme-light">
      <ResumeDocument locale="en" variant="onePage" data={resumeAgentic} />
    </main>
  );
}
