import { cvVersions, pdfPath, printPath, type CvVersion } from '@/content/cv-versions';
import type { Locale } from '@/content/site';

import { ArrowUpRight, Eyebrow } from './ui';

const copy = {
  pt: {
    eyebrow: 'Uso interno',
    title: 'Versões do currículo',
    intro: 'Todas as versões, cada uma em português e em inglês. Abra para conferir ou baixe o PDF. Esta página não aparece no menu nem no Google.',
    view: 'Ver',
    full: 'PDF completo',
    onePage: 'PDF 1 página',
    lang: { pt: 'Português', en: 'Inglês' },
  },
  en: {
    eyebrow: 'Internal',
    title: 'CV versions',
    intro: 'Every version, each in Portuguese and English. Open one to check it or download the PDF. This page is not in the menu or on Google.',
    view: 'View',
    full: 'Full PDF',
    onePage: '1-page PDF',
    lang: { pt: 'Portuguese', en: 'English' },
  },
} as const;

/** Private library of every CV version (src/content/cv-versions.ts), with both languages on each card. */
export function CvLibrary({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <main>
      <section className="wrap pb-10 pt-14 md:pt-20">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h1 className="display mt-5 text-[36px] leading-[1.05] md:text-[52px]">{t.title}</h1>
        <p className="mt-5 max-w-2xl text-[17px] text-muted">{t.intro}</p>
      </section>
      <section className="wrap grid gap-5 pb-20 md:grid-cols-2">
        {cvVersions.map((v) => (
          <Card key={v.slug} v={v} locale={locale} />
        ))}
      </section>
    </main>
  );
}

function Card({ v, locale }: { v: CvVersion; locale: Locale }) {
  const t = copy[locale];
  const order: Locale[] = locale === 'pt' ? ['pt', 'en'] : ['en', 'pt'];
  return (
    <article id={v.slug} className="flex flex-col rounded-2xl border border-line bg-surface p-6 md:p-7">
      <h2 className="text-[20px] font-semibold">{v.label[locale]}</h2>
      <p className="mt-2 text-[14.5px] text-muted">{v.use[locale]}</p>
      <div className="mt-6 grid gap-4 border-t border-line pt-5">
        {order.map((l) => (
          <div key={l}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">{t.lang[l]}</p>
            <p className="mt-1.5 text-[14px] font-medium text-gold-deep">{v.data[l].headline}</p>
            <ul className="mt-3 flex flex-wrap gap-2 text-[13.5px]">
              <li>
                <a
                  href={printPath(l, v, 'full')}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-ink-2 transition-colors hover:border-gold hover:text-ink"
                >
                  {t.view}
                  <ArrowUpRight />
                </a>
              </li>
              <li>
                <a href={pdfPath(l, v, 'full')} download className="block rounded-full border border-line px-3.5 py-1.5 text-ink-2 transition-colors hover:border-gold hover:text-ink">
                  {t.full} ↓
                </a>
              </li>
              <li>
                <a href={pdfPath(l, v, 'onePage')} download className="block rounded-full border border-line px-3.5 py-1.5 text-ink-2 transition-colors hover:border-gold hover:text-ink">
                  {t.onePage} ↓
                </a>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
