import type { Metadata } from 'next';

import { CvLibrary } from '@/components/CvLibrary';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

// Private library of every CV version: reachable by URL only, never linked or indexed.
export const metadata: Metadata = { title: 'Versões do currículo', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <>
      <Header locale="pt" currentPath="/cv/versions/" />
      <CvLibrary locale="pt" />
      <Footer locale="pt" />
    </>
  );
}
