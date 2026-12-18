import Image from 'next/image';

import { oakAssets, oakCopy } from '@/content/oakenmile';
import { localePath, type Locale } from '@/content/site';

import { BeforeAfter } from './BeforeAfter';
import { BrowserFrame } from './BrowserFrame';
import { ContactCta } from './ContactCta';
import { ArrowUpRight, ButtonLink, Eyebrow, SectionHead } from './ui';

const STORE = 'https://oakenmile.com';

/** Small label in the Oakenmile brand style. */
function OakLabel({ children }: { children: string }) {
  return <span className="font-oak-sans text-[12px] font-medium uppercase tracking-[0.18em] text-oak-deep">{children}</span>;
}

export function OakenmileCase({ locale }: { locale: Locale }) {
  const t = oakCopy[locale];
  const a = oakAssets;

  return (
    <main>
      {/* Hero */}
      <section className="pb-12 pt-16 md:pt-24">
        <div className="wrap">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1 className="display mt-6 max-w-4xl text-[40px] leading-[1.06] md:text-[60px]">{t.title}</h1>
          <p className="mt-7 max-w-3xl text-[18px] text-muted">{t.lead}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={STORE} variant="ink">
              {t.ctaStore} <ArrowUpRight />
            </ButtonLink>
            <ButtonLink href="#how" variant="line">
              {t.ctaHow}
            </ButtonLink>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4">
            {t.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{f.label}</dt>
                <dd className="display mt-2 text-[19px] leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pb-20">
        <div className="wrap">
          <BrowserFrame url="oakenmile.com" scroll="660px">
            <Image src={a.siteHome} alt="Oakenmile homepage" width={1100} height={3809} sizes="(min-width: 1200px) 1120px, 100vw" className="w-full" />
          </BrowserFrame>
          <p className="mt-3 text-[13px] text-muted">{t.homeCaption}</p>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-20 md:py-24">
        <div className="wrap grid gap-14 md:grid-cols-2">
          <div>
            <Eyebrow>{t.challenge.eyebrow}</Eyebrow>
            <h2 className="display mt-4 text-3xl leading-[1.12] md:text-[40px]">{t.challenge.title}</h2>
            {t.challenge.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 text-[16px] text-muted">
                {p}
              </p>
            ))}
          </div>
          <ol className="flex flex-col gap-7 border-l-2 border-line pl-7">
            {t.challenge.timeline.map((s) => (
              <li key={s.title} className="relative">
                <span aria-hidden="true" className="absolute -left-[35px] top-1.5 h-3 w-3 rounded-full bg-gold" />
                <strong className="block text-[16px]">{s.title}</strong>
                <p className="mt-1 text-[15px] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How the agents worked */}
      <section id="how" className="bg-paper-2 py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow={t.agents.eyebrow} title={t.agents.title} lead={t.agents.lead} />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.agents.steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-line bg-surface p-7">
                <span className="display text-[15px] text-gold">0{i + 1}</span>
                <h3 className="display mt-2 text-[20px]">{s.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Brand reference, in the Oakenmile identity */}
      <section id="brand" className="theme-light bg-oak-linen py-20 font-oak-sans text-oak-graphite md:py-28">
        <div className="wrap">
          <div className="max-w-2xl">
            <OakLabel>{t.brand.eyebrow}</OakLabel>
            <h2 className="mt-4 font-oak-serif text-4xl font-semibold text-oak-pine md:text-5xl">{t.brand.title}</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-oak-muted">{t.brand.lead}</p>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-oak-serif text-2xl font-semibold text-oak-pine">{t.brand.logos}</h3>
              <div className="mt-4 grid gap-3">
                {a.wordmarks.map((w) => (
                  <div key={w.src} className={`flex items-center justify-center rounded-xl px-10 py-12 ${w.bg === 'pine' ? 'bg-oak-pine' : 'border border-oak-stone bg-white/50'}`}>
                    <Image src={w.src} alt={w.alt} width={1200} height={146} sizes="420px" className="w-full max-w-[360px]" />
                  </div>
                ))}
                <div className="grid grid-cols-3 gap-3">
                  {a.monograms.map((m) => (
                    <div key={m.src} className="flex items-center justify-center rounded-xl border border-oak-stone bg-white/50 p-5">
                      <Image src={m.src} alt={m.alt} width={512} height={512} sizes="120px" className="w-full max-w-[96px]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-10">
              <div>
                <h3 className="font-oak-serif text-2xl font-semibold text-oak-pine">{t.brand.palette}</h3>
                <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
                  {a.palette.map((c) => (
                    <div key={c.hex}>
                      <div className="aspect-[1/1.1] rounded-lg border border-oak-graphite/10" style={{ background: c.hex }} />
                      <b className="mt-2 block text-[11px] font-medium uppercase tracking-[0.08em]">{c.name}</b>
                      <small className="text-[11px] text-oak-muted">{c.hex}</small>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-oak-serif text-2xl font-semibold text-oak-pine">{t.brand.typography}</h3>
                <div className="mt-4 grid gap-6 border-t border-oak-stone pt-5 sm:grid-cols-2">
                  <div>
                    <p className="font-oak-serif text-[36px] font-semibold leading-[1.08] text-oak-pine">Measure once, ride easy.</p>
                    <small className="mt-2 block text-[11px] tracking-[0.06em] text-oak-muted">{t.brand.serifNote}</small>
                  </div>
                  <div>
                    <p className="text-[15px] leading-relaxed">Home and road gear for big and senior dogs, with real sizing help before you order.</p>
                    <small className="mt-2 block text-[11px] tracking-[0.06em] text-oak-muted">{t.brand.sansNote}</small>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-oak-serif text-2xl font-semibold text-oak-pine">{t.brand.voice}</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <p className="rounded-xl bg-oak-pine p-5 text-[14px] leading-relaxed text-oak-linen">“{t.brand.voiceDo}”</p>
                  <p className="rounded-xl border border-oak-stone p-5 text-[14px] leading-relaxed text-oak-muted">{t.brand.voiceDont}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before / after */}
      <section id="before-after" className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow={t.art.eyebrow} title={t.art.title} lead={t.art.lead} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {a.pairs.map((p) => (
              <BeforeAfter key={p.key} before={p.before} after={p.after} name={p.name} beforeLabel={t.art.before} afterLabel={t.art.after} aria={t.art.compareAria} />
            ))}
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="theme-light bg-oak-stone py-20 font-oak-sans md:py-28">
        <div className="wrap">
          <div className="mb-12 max-w-2xl">
            <OakLabel>{t.catalog.eyebrow}</OakLabel>
            <h2 className="mt-4 font-oak-serif text-4xl font-semibold text-oak-pine md:text-5xl">{t.catalog.title}</h2>
            <p className="mt-4 text-[16px] text-oak-muted">{t.catalog.lead}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {a.products.map((p) => (
              <figure key={p.key} className="m-0">
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image src={p.src} alt={p.name} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-oak-serif text-[14px] font-medium text-oak-graphite">{p.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Store screens */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow={t.store.eyebrow} title={t.store.title} lead={t.store.lead} />
          <div className="grid items-start gap-6 md:grid-cols-[2fr_1fr]">
            <div className="flex min-w-0 flex-col gap-6">
              <BrowserFrame url="oakenmile.com/products/large-dog-stroller">
                <Image src={a.siteProduct} alt={t.store.product} width={1200} height={750} sizes="(min-width: 768px) 740px, 100vw" className="w-full" />
              </BrowserFrame>
              <BrowserFrame url="oakenmile.com/collections/car-and-travel">
                <Image src={a.siteCollection} alt={t.store.collection} width={1200} height={750} sizes="(min-width: 768px) 740px, 100vw" className="w-full" />
              </BrowserFrame>
            </div>
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[34px] border-[10px] border-ink">
              <div className="max-h-[600px] overflow-y-auto">
                <Image src={a.siteMobile} alt={t.store.mobile} width={390} height={2600} sizes="300px" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What was delivered */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow={t.built.eyebrow} title={t.built.title} />
          <div className="grid gap-5 md:grid-cols-3">
            {t.built.groups.map((g) => (
              <div key={g.title} className="rounded-3xl border border-line bg-surface p-8">
                <h3 className="display text-[21px]">{g.title}</h3>
                <ul className="mt-5 flex flex-col gap-2.5 text-[14.5px] text-ink-2">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCta
        title={t.cta.title}
        text={t.cta.text}
        extra={[
          { href: STORE, label: t.cta.store },
          { href: localePath(locale), label: t.cta.back },
        ]}
      />
    </main>
  );
}
