import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { home, services, areas, faq, site, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Estimator from '../components/Estimator';
import { CtaBand, Faq, Stars, SwipeRow, Title, tel } from '../components/Bits';

const PROMISE_ICONS = ['shield', 'repeat', 'tag', 'leaf'];

export default function Home() {
  const { t, o, to, lang, other } = useLang();
  const h = home;
  const c = ui.c;
  const [room, setRoom] = useState(0);
  const r = h.checklist[room];

  return (
    <>
      {/* HERO: big promise on the left, the instant estimate on the right */}
      <section className="on-ink relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[44%] lg:block">
          <Photo src={h.hero.image} alt="" priority sizes="60vw" className="wipe-in h-full w-full object-cover object-[30%_20%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/25 to-ink/10" />
        </div>
        <Icon name="sparkle" className="sparkle pointer-events-none absolute left-[46%] top-16 hidden h-14 w-14 text-lemon lg:block" />
        <div className="wrap relative grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-7 lg:pr-6">
            <p className="kicker text-white/80">{t(h.hero.badge)}</p>
            <h1 className="display mt-6 text-[2.6rem] sm:text-7xl xl:text-[6.4rem]">
              {t(h.hero.title1)} <span className="swipe">{t(h.hero.highlight)}</span>
            </h1>
            <p className="echo mt-5 text-lg" lang={other} data-lang={other.toUpperCase()}>{o(h.hero.title1)} {o(h.hero.highlight)}</p>
            <p className="mt-6 max-w-xl text-lg text-white/75">{t(h.hero.lead)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to={to('/book')} className="btn btn-lemon">{t(ui.nav.book)}<Icon name="arrow" className="h-4 w-4" /></Link>
              <a href={`tel:${site.phoneLink}`} className="btn btn-line text-white"><Icon name="phone" className="h-4 w-4" />{tel(lang)}</a>
            </div>
            <div className="mt-10 flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 sm:max-w-md">
              <Stars />
              <p className="text-sm text-white/80">“{lang === 'fr' ? 'Toute la maison était impeccable.' : 'The entire house was spotless.'}” <span className="text-white/50">· {h.review.name.split(' (')[0]}</span></p>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="lg:hidden mb-6 overflow-hidden rounded-[1.75rem]"><Photo src={h.hero.image} alt={t(h.hero.imageAlt)} priority sizes="100vw" className="wipe-in aspect-[16/10] w-full object-cover" /></div>
            <Estimator compact />
          </div>
        </div>
      </section>

      {/* PROMISES */}
      <section className="border-b border-line bg-white">
        <ul className="wrap grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
          {h.promises.map((p, i) => (
            <li key={i} className="flex gap-4 border-b border-line py-5 last:border-0 sm:border-0 sm:py-7" data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lemon"><Icon name={PROMISE_ICONS[i]} className="h-5 w-5" /></span>
              <span><span className="block font-bold">{t(p.title)}</span><span className="mt-0.5 block text-sm text-slate">{t(p.text)}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES: bento of photo cards */}
      <section className="wrap py-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <p className="kicker">{t(ui.nav.services)}</p>
            <h2 className="display mt-4 text-5xl sm:text-7xl"><span className="swipe">{t(h.servicesTitle)}</span></h2>
            <p className="echo mt-4 text-lg" lang={other} data-lang={other.toUpperCase()}>{o(h.servicesTitle)}</p>
          </div>
          <p className="text-lg text-slate lg:col-span-5">{t(h.servicesLead)}</p>
        </div>
        <ul className="mt-12 grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-4">
          {services.items.map((s, i) => (
            <li key={s.id} className={i === 0 ? 'sm:col-span-2 sm:row-span-2' : i >= 3 ? 'lg:col-span-2' : ''} data-reveal style={{ ['--d' as string]: `${(i % 4) * 70}ms` }}>
              <Link to={to(`/services/${s.id}`)} className="group sheen relative flex h-full flex-col justify-end overflow-hidden rounded-[1.75rem] bg-ink text-white">
                <Photo src={s.image} alt="" sizes={i === 0 ? '(min-width:1024px) 50vw, 100vw' : '(min-width:1024px) 25vw, 50vw'} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-swift)] group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                <span className="absolute right-4 top-4 rounded-full bg-lemon px-3 py-1.5 text-sm font-bold text-ink">{t(c.from)} {lang === 'fr' ? `${s.from} $` : `$${s.from}`}</span>
                <span className="relative p-6">
                  <span className={`block font-extrabold uppercase leading-none ${i === 0 ? 'text-4xl sm:text-5xl' : 'text-2xl'}`} style={{ fontFamily: 'var(--font-display)', fontStretch: '120%' }}>{t(s.title)}</span>
                  <span className="mt-2 block max-w-md text-sm text-white/80">{t(s.short)}</span>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-lemon">{t(c.learnMore)}<Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CHECKLIST: room by room */}
      <section className="bg-suds/60 py-20 lg:py-28">
        <div className="wrap">
          <div className="max-w-3xl" data-reveal>
            <p className="kicker">{lang === 'fr' ? 'La liste de contrôle' : 'The checklist'}</p>
            <Title as="h2" text={h.checklistTitle} className="mt-4 text-4xl font-extrabold sm:text-5xl" echoClass="text-lg" />
            <p className="mt-4 text-lg text-slate">{t(h.checklistLead)}</p>
          </div>
          <div role="tablist" className="snap-row mt-10" style={{ gridAutoColumns: 'max-content' }}>
            {h.checklist.map((x, i) => (
              <button key={i} role="tab" type="button" aria-selected={room === i} onClick={() => setRoom(i)}
                className={`rounded-full px-5 py-3 font-semibold transition-colors ${room === i ? 'bg-ink text-white' : 'bg-white hover:bg-fog'}`}>{t(x.room)}</button>
            ))}
          </div>
          <div key={room} role="tabpanel" className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="sheen overflow-hidden rounded-[1.75rem] lg:col-span-6">
              <Photo src={r.image} alt="" sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/3] w-full object-cover" />
            </div>
            <ul className="grid content-center gap-3 sm:grid-cols-2 lg:col-span-6">
              {r.items.map((it, i) => (
                <li key={i} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-medium">
                  <svg viewBox="0 0 24 24" className="tick h-7 w-7 shrink-0 rounded-full bg-lemon p-1.5" style={{ ['--d' as string]: `${i * 90}ms` }} aria-hidden><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#121410" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {t(it)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="on-ink bg-ink py-20 text-white lg:py-28">
        <div className="wrap">
          <h2 className="display max-w-4xl text-5xl sm:text-7xl" data-reveal>{t(h.processTitle)}</h2>
          <p className="echo mt-4 text-lg" lang={other} data-lang={other.toUpperCase()}>{o(h.processTitle)}</p>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {h.process.map((p, i) => (
              <li key={i} className="relative overflow-hidden rounded-[1.75rem] bg-white/5 p-7 ring-1 ring-white/10" data-reveal style={{ ['--d' as string]: `${i * 100}ms` }}>
                <span className="display absolute -right-2 -top-4 text-[7rem] text-white/[.07]">{i + 1}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-lemon font-bold text-ink">{i + 1}</span>
                <h3 className="mt-6 text-2xl font-extrabold">{t(p.title)}</h3>
                <p className="mt-3 text-white/70">{t(p.text)}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link to={to('/quote')} className="btn btn-lemon">{t(c.getPrice)}<Icon name="arrow" className="h-4 w-4" /></Link>
            <Link to={to('/book')} className="btn btn-line text-white">{t(ui.nav.book)}</Link>
          </div>
        </div>
      </section>

      {/* WHY + REVIEW */}
      <section className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <Title as="h2" text={h.whyTitle} className="text-4xl font-extrabold sm:text-5xl" echoClass="text-lg" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {h.why.map((w, i) => (
              <li key={i} className="lift rounded-[1.5rem] bg-white p-6 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${(i % 2) * 90}ms` }}>
                <Icon name="sparkle" className="h-6 w-6 text-moss" />
                <h3 className="mt-4 text-xl font-extrabold">{t(w.title)}</h3>
                <p className="mt-2 text-slate">{t(w.text)}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative self-start overflow-hidden rounded-[2rem] bg-lemon p-8 sm:p-10 lg:col-span-5 lg:mt-24" data-reveal>
          <span aria-hidden className="display absolute -top-6 right-4 text-[10rem] leading-none text-ink/10">“</span>
          <p className="kicker">{t(c.review)}</p>
          <div className="mt-4"><Stars className="h-6 w-6" /><span className="sr-only">{t(c.rating)}</span></div>
          <blockquote className="mt-5 text-xl font-medium leading-relaxed">{t(h.review.text)}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-ink font-bold text-lemon">OA</span>
            <span><span className="block font-bold">{h.review.name}</span><span className="text-sm text-ink/70">{h.review.place} · {t(h.review.service)}</span></span>
          </figcaption>
        </figure>
      </section>

      {/* AREAS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
            <div>
              <p className="kicker">{t(ui.nav.areas)}</p>
              <Title as="h2" text={h.areasTitle} className="mt-4 text-4xl font-extrabold sm:text-5xl" echoClass="text-lg" />
            </div>
            <Link to={to('/areas')} className="btn btn-line">{t(ui.nav.areas)}<Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10">
            <SwipeRow label={t(h.areasTitle)} itemWidth="min(70vw, 17rem)">
              {areas.items.map((a) => (
                <Link key={a.id} to={to(`/areas/${a.id}`)} className="group sheen relative block overflow-hidden rounded-[1.5rem] bg-ink text-white">
                  <Photo src={a.image} alt="" sizes="272px" className="aspect-[3/4] w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-5">
                    {a.home && <span className="mb-2 inline-block rounded-full bg-lemon px-2.5 py-1 text-xs font-bold text-ink">{t(c.headquarters)}</span>}
                    <span className={`display block ${a.name.length > 8 ? 'text-2xl' : 'text-3xl'}`}>{a.name}</span>
                    <span className="mt-1 block text-sm text-white/75">{(lang === 'fr' ? a.neighborhoodsFr : a.neighborhoods).slice(0, 3).join(' · ')}</span>
                  </span>
                </Link>
              ))}
            </SwipeRow>
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <p className="kicker">{t(ui.nav.faq)}</p>
          <Title as="h2" text={faq.hero.title} className="mt-4 text-4xl font-extrabold" echoClass="text-lg" />
          <Link to={to('/faq')} className="btn btn-ink mt-8">{t(ui.nav.faq)}<Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <div className="lg:col-span-8"><Faq items={faq.general.slice(0, 4)} /></div>
      </section>

      <CtaBand title={h.ctaTitle} text={h.ctaText} />
    </>
  );
}
