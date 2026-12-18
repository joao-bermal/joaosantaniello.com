import type { Metadata } from 'next';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { OakenmileCase } from '@/components/OakenmileCase';
import { oakCopy } from '@/content/oakenmile';

export const metadata: Metadata = {
  title: oakCopy.en.meta.title,
  description: oakCopy.en.meta.description,
  openGraph: { title: oakCopy.en.meta.title, description: oakCopy.en.meta.description, images: ['/assets/oakenmile/site-product.webp'] },
  alternates: { languages: { en: '/cases/oakenmile/', 'pt-BR': '/pt/cases/oakenmile/', 'x-default': '/cases/oakenmile/' } },
};

export default function Page() {
  return (
    <>
      <Header locale="en" currentPath="/cases/oakenmile/" />
      <OakenmileCase locale="en" />
      <Footer locale="en" />
    </>
  );
}
