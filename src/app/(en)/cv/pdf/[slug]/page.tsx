import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ResumeDocument } from '@/components/ResumeDocument';
import { findPrintJob, printJobs } from '@/content/cv-versions';

// Print sources for scripts/build-cv.py, one per CV version and size (src/content/cv-versions.ts). Not linked and kept out of search.
export const dynamicParams = false;
export const metadata: Metadata = { title: 'CV', robots: { index: false, follow: false } };

export function generateStaticParams() {
  return printJobs()
    .filter((j) => j.locale === 'en')
    .map((j) => ({ slug: j.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const job = findPrintJob('en', (await params).slug);
  if (!job) notFound();
  return (
    <main className="cv-print theme-light">
      <ResumeDocument locale="en" variant={job.variant} data={job.version.data.en} />
    </main>
  );
}
