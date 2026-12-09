import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { areas, about, faq, book, contact, services, home, site, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import { CtaBand, Faq, PageHero, Stars, Title, tel } from '../components/Bits';
import Estimator from '../components/Estimator';
import NotFound from './NotFound';

export function Areas() {
  const { t, to, lang } = useLang();
  return (
    <>
      <PageHero hero={areas.hero} />
      <section className="wrap py-16 lg:py-24">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.items.map((a, i) => (
            <li key={a.id} className={a.home ? 'sm:col-span-2 lg:row-span-2' : ''} data-reveal style={{ ['--d' as string]: `${(i % 3) * 80}ms` }}>
              <Link to={to(`/areas/${a.id}`)} className="group sheen relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-[2rem] bg-ink text-white">
                <Photo src={a.image} alt="" sizes={a.home ? '66vw' : '33vw'} className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <span className="relative p-7">
                  {a.home && <span className="mb-3 inline-block rounded-full bg-azure px-3 py-1 text-xs font-bold text-ink">{t(ui.c.headquarters)}</span>}
                  <span className={`display block ${a.home ? 'text-6xl sm:text-8xl' : 'text-4xl'}`}>{a.name}</span>
                  <span className="mt-2 block text-sm text-white/75">{(lang === 'fr' ? a.neighborhoodsFr : a.neighborhoods).join(' · ')}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 rounded-2xl bg-suds p-6 text-lg">{t(areas.notListed)} <a href={`tel:${site.phoneLink}`} className="font-bold underline">{tel(lang)}</a></p>
      </section>
      <CtaBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function Area() {
  const { id } = useParams();
  const { t, to, lang } = useLang();
  const a = areas.items.find((x) => x.id === id);
  if (!a) return <NotFound />;
  const c = ui.c;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.name + ', Ontario')}`;
  return (
    <>
      <section className="on-ink relative overflow-hidden bg-ink text-white">
        <Photo src={a.image} alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="wrap relative pb-20 pt-10 lg:pb-28 lg:pt-14">
          <nav aria-label="Breadcrumb" className="text-sm text-white/60"><Link to={to('/')}>{t(ui.nav.home)}</Link> / <Link to={to('/areas')}>{t(ui.nav.areas)}</Link> / <span aria-current="page" className="text-white">{a.name}</span></nav>
          <p className="kicker mt-10 text-white/80">{t(c.cleaningIn)} {a.name}</p>
          <h1 className="display mt-4 !break-normal" style={{ fontSize: `min(9rem, ${(118 / (a.name.length * 0.95)).toFixed(1)}vw)`, overflowWrap: 'normal' }}><span className="swipe">{a.name}</span></h1>
          <Title as="h2" text={a.title} className="mt-6 max-w-3xl text-2xl font-bold sm:text-3xl" echoClass="text-base" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to('/quote')} className="btn btn-azure">{t(c.getQuoteIn)} {a.name}<Icon name="arrow" className="h-4 w-4" /></Link>
            <a href={`tel:${site.phoneLink}`} className="btn btn-line text-white"><Icon name="phone" className="h-4 w-4" />{tel(lang)}</a>
          </div>
        </div>
      </section>
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-xl leading-relaxed">{t(a.text)}</p>
          <h2 className="mt-12 text-3xl font-extrabold">{t(c.neighbourhoods)}</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {(lang === 'fr' ? a.neighborhoodsFr : a.neighborhoods).map((n) => <li key={n} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-medium ring-1 ring-line"><Icon name="pin" className="h-4 w-4 text-marine" />{n}</li>)}
          </ul>
          <a href={map} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 font-semibold underline underline-offset-4">Google Maps<Icon name="arrowUp" className="h-4 w-4" /></a>
          <h2 className="mt-14 text-3xl font-extrabold">{t(ui.nav.services)} · {a.name}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {services.items.map((s) => (
              <li key={s.id}><Link to={to(`/services/${s.id}`)} className="group flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-line hover:ring-ink">
                <Photo src={s.image} alt="" sizes="80px" className="h-16 w-16 rounded-xl object-cover" />
                <span className="flex-1"><span className="block font-bold">{t(s.title)}</span><span className="text-sm text-slate">{t(c.from)} {lang === 'fr' ? `${s.from} $` : `$${s.from}`}</span></span>
                <Icon name="arrow" className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link></li>
            ))}
          </ul>
        </div>
        <aside className="lg:col-span-5">
          <figure className="rounded-[2rem] bg-suds p-8 ring-1 ring-glint lg:sticky lg:top-28">
            <Stars />
            <blockquote className="mt-4 text-lg font-medium">{t(home.review.text)}</blockquote>
            <figcaption className="mt-4 text-sm font-semibold">{home.review.name} · {home.review.place}</figcaption>
          </figure>
        </aside>
      </section>
      <CtaBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function About() {
  const { t, o, other } = useLang();
  const a = about;
  return (
    <>
      <PageHero hero={a.hero} />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6" data-reveal>
          <div className="sheen overflow-hidden rounded-[2rem]"><Photo src={a.hero.image!} alt={t(a.hero.imageAlt)} sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/5] w-full object-cover" /></div>
        </div>
        <div className="lg:col-span-6">
          <Title as="h2" text={a.storyTitle} className="text-4xl font-extrabold sm:text-5xl" echoClass="text-lg" />
          <div className="mt-8 space-y-5 text-lg text-slate">{a.story.map((p, i) => <p key={i}>{t(p)}</p>)}</div>
          <div className="mt-10 rounded-[1.75rem] bg-ink p-8 text-white on-ink">
            <Icon name="sparkle" className="h-7 w-7 text-azure" />
            <h3 className="mt-4 text-2xl font-extrabold">{t(a.ownerTitle)}</h3>
            <p className="mt-3 text-white/75">{t(a.ownerText)}</p>
          </div>
        </div>
      </section>
      <section className="bg-white py-16 lg:py-24">
        <div className="wrap">
          <h2 className="display text-5xl sm:text-6xl"><span className="swipe">{t(a.valuesTitle)}</span></h2>
          <p className="echo mt-4 text-lg" lang={other} data-lang={other.toUpperCase()}>{o(a.valuesTitle)}</p>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {a.values.map((v, i) => (
              <li key={i} className="lift flex gap-5 rounded-[1.75rem] bg-porcelain p-7 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${(i % 2) * 90}ms` }}>
                <span className="display text-5xl text-marine">0{i + 1}</span>
                <span><h3 className="text-2xl font-extrabold">{t(v.title)}</h3><p className="mt-2 text-slate">{t(v.text)}</p></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap grid gap-4 py-16 sm:grid-cols-3">
        {['team-arriving', 'team-van', 'team-uniform'].map((p) => <div key={p} className="sheen overflow-hidden rounded-[1.75rem]"><Photo src={`/media/photos/${p}.webp`} alt="" sizes="33vw" className="aspect-[4/5] w-full object-cover" /></div>)}
      </section>
      <CtaBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function FaqPage() {
  const { t } = useLang();
  return (
    <>
      <PageHero hero={faq.hero} />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-8">
          <h2 className="text-3xl font-extrabold">{t(faq.generalTitle)}</h2>
          <div className="mt-4"><Faq items={faq.general} /></div>
          {services.items.map((s) => (
            <div key={s.id} id={s.id} className="mt-14 scroll-mt-28">
              <h2 className="text-3xl font-extrabold">{t(s.title)}</h2>
              <div className="mt-4"><Faq items={s.faq} /></div>
            </div>
          ))}
        </div>
        <aside className="lg:col-span-4">
          <div className="rounded-[1.75rem] bg-white p-6 ring-1 ring-line lg:sticky lg:top-28">
            <p className="font-bold">{t(ui.nav.services)}</p>
            <ul className="mt-3 space-y-2">{services.items.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-slate hover:text-ink">{t(s.title)}</a></li>)}</ul>
          </div>
        </aside>
      </section>
      <CtaBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function Book() {
  const { t, to, lang } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <>
      <PageHero hero={book.hero} />
      <section className="wrap py-16 lg:py-24">
        <ol className="grid gap-4 sm:grid-cols-3">
          {(site.bookingCalendarOn ? book.steps : book.requestSteps).map((s, i) => (
            <li key={i} className="flex items-center gap-4 rounded-[1.5rem] bg-white p-6 ring-1 ring-line">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-azure font-bold text-white">{i + 1}</span><span className="font-semibold">{t(s)}</span>
            </li>
          ))}
        </ol>
        {!site.bookingCalendarOn ? <div className="mt-8"><Estimator /></div> : <div className="mt-8 overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
          {open ? (
            <iframe title={t(book.open)} src={`${site.bookingUrl}?embed=true`} className="h-[46rem] w-full" loading="lazy" />
          ) : (
            <div className="grid place-items-center gap-5 px-6 py-20 text-center">
              <Icon name="calendar" className="h-12 w-12" />
              <button type="button" onClick={() => setOpen(true)} className="btn btn-azure text-lg">{t(book.open)}<Icon name="arrow" className="h-4 w-4" /></button>
              <p className="max-w-md text-sm text-slate">{t(book.calendarNote)}</p>
              <p className="text-sm">{lang === 'fr' ? 'Vous préférez parler à quelqu’un?' : 'Prefer to talk to someone?'} <a href={`tel:${site.phoneLink}`} className="font-bold underline">{tel(lang)}</a> · <Link to={to('/quote')} className="font-bold underline">{t(ui.c.getPrice)}</Link></p>
            </div>
          )}
        </div>}
      </section>
    </>
  );
}

export function Contact() {
  const { t, lang } = useLang();
  const c = ui.c;
  const hello = encodeURIComponent(t(c.msgHello));
  const cards = [
    { icon: 'phone', label: c.call, value: tel(lang), href: `tel:${site.phoneLink}` },
    { icon: 'chat', label: c.text, value: tel(lang), href: `sms:${site.phoneLink}?&body=${hello}` },
    { icon: 'whatsapp', label: c.whatsapp, value: tel(lang), href: `https://wa.me/${site.whatsapp}?text=${hello}` },
    { icon: 'mail', label: c.email, value: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <>
      <PageHero hero={contact.hero} />
      <section className="wrap grid gap-5 py-16 sm:grid-cols-2 lg:py-24">
        {cards.map((x, i) => (
          <a key={x.icon} href={x.href} target={x.icon === 'whatsapp' ? '_blank' : undefined} rel="noopener" className="group lift flex items-center gap-5 rounded-[1.75rem] bg-white p-7 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-azure text-white transition-transform group-hover:rotate-6"><Icon name={x.icon} className="h-7 w-7" /></span>
            <span className="min-w-0"><span className="block text-sm font-semibold uppercase tracking-[.12em] text-slate">{t(x.label)}</span><span className="block break-all text-2xl font-extrabold" style={{ fontFamily: 'var(--font-display)' }}>{x.value}</span></span>
          </a>
        ))}
        <div className="rounded-[1.75rem] bg-ink p-7 text-white on-ink sm:col-span-2">
          <p className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="flex items-center gap-2"><Icon name="pin" className="h-5 w-5 text-azure" />Brampton (ON) · {areas.items.length - 1}+ {lang === 'fr' ? 'autres villes du GTA' : 'more GTA cities'}</span>
            <span className="flex items-center gap-2"><Icon name="clock" className="h-5 w-5 text-azure" />{t(c.hoursValue)}</span>
            <span className="flex items-center gap-2"><Icon name="globe" className="h-5 w-5 text-azure" />English · Français</span>
          </p>
        </div>
      </section>
    </>
  );
}
