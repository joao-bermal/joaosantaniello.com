import { printJobs } from '@/content/cv-versions';

// Print jobs for scripts/build-cv.py, written to out/cv-print-jobs.json at build time.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(printJobs().map(({ route, pdf, maxPages }) => ({ route, pdf, maxPages })));
}
