import type { Metadata } from 'next';

import { ResumeDocument } from '@/components/ResumeDocument';
import { resumeAILead } from '@/content/resume-ai-lead';

// Tailored print source (AI engineering lead roles) for scripts/build-cv.py. Not linked and kept out of search.
export const metadata: Metadata = { title: 'CV', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main className="cv-print theme-light">
      <ResumeDocument locale="en" variant="onePage" data={resumeAILead} />
    </main>
  );
}
