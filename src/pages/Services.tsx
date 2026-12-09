import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { services, home, areas, quote, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';
import Estimator from '../components/Estimator';
import { CtaBand, Faq, PageHero, SwipeRow, Title } from '../components/Bits';
import NotFound from './NotFound';

const price = (n: number, lang: string) => (lang === 'fr' ? `${n} $` : `$${n}`);

export function Services() {
  const { t, o, to, lang, other } = useLang();
  const s = services;
  const [grp, setGrp] = useState('all');
  const groups = [['all', { en: 'All', fr: 'Tous' }], ...Object.entries(s.groups)] as [string, { en: string; fr: string }][];
  const list = s.items.filter((x) => grp === 'all' || x.category === grp);
  return (
    <>
      <PageHero hero={s.hero}>
        <div role="tablist" className="mt-10 flex flex-wrap gap-2">
          {groups.map(([id, label]) => (
            <button key={id} role="tab" type="button" aria-selected={grp === id} onClick={() => setGrp(id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${grp === id ? 'bg-azure text-ink' : 'bg-white/10 text-white hover:bg-white/20'}`}>{t(label)}</button>
          ))}
        </div>
      </PageHero>
      <section className="wrap py-16 lg:py-24">
        <ul className="space-y-6">
          {list.map((x, i) => (
            <li key={x.id} data-reveal>
              <Link to={to(`/services/${x.id}`)} className="group lift grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-line md:grid-cols-12">
                <div className={`sheen relative md:col-span-5 ${i % 2 ? 'md:order-2' : ''}`}>
                  <Photo src={x.image} alt="" sizes="(min-width:768px) 40vw, 100vw" className="h-full min-h-60 w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 md:col-span-7">
                  <p className="flex items-center gap-3 text-sm font-semibold"><span className="rounded-full bg-azure px-3 py-1">{t(ui.c.from)} {price(x.from, lang)}</span><span className="text-slate">{t(s.groups[x.category as keyof typeof s.groups])}</span></p>
                  <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">{t(x.title)}</h2>
                  <p className="mt-1 text-sm text-slate" lang={other}>{o(x.title)}</p>
                  <p className="mt-4 text-lg text-slate">{t(x.heroSub)}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {x.includes.slice(0, 4).map((inc, j) => <li key={j} className="flex gap-2 text-sm"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-marine" />{t(inc).split(':')[0]}</li>)}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold">{t(ui.c.learnMore)}<Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function Service() {
  const { id } = useParams();
  const { t, to, lang } = useLang();
  const [view, setView] = useState<number | null>(null);
  const s = services.items.find((x) => x.id === id);
  if (!s) return <NotFound />;
  const c = ui.c;
  const shots = [s.image, ...s.gallery].map((src) => ({ src, alt: t(s.title) }));
  const others = services.items.filter((x) => x.id !== s.id);
  return (
    <>
      <section className="on-ink relative overflow-hidden bg-ink text-white">
        <div className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-12 lg:items-center lg:pb-20 lg:pt-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <Link to={to('/')} className="hover:text-white">{t(ui.nav.home)}</Link> / <Link to={to('/services')} className="hover:text-white">{t(ui.nav.services)}</Link> / <span aria-current="page" className="text-white">{t(s.title)}</span>
            </nav>
            <p className="mt-8 inline-block rounded-full bg-azure px-4 py-1.5 text-sm font-bold text-ink">{t(c.from)} {price(s.from, lang)}</p>
            <Title text={s.heroTitle} className="mt-5 text-[2.4rem] font-extrabold sm:text-6xl" echoClass="text-lg" />
            <p className="mt-6 max-w-xl text-lg text-white/75">{t(s.heroSub)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`${to('/quote')}?s=${s.id}`} className="btn btn-azure">{t(c.getPrice)}<Icon name="arrow" className="h-4 w-4" /></Link>
              <Link to={to('/book')} className="btn btn-line text-white">{t(ui.nav.book)}</Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <button type="button" onClick={() => setView(0)} className="sheen block w-full overflow-hidden rounded-[2rem]">
              <Photo src={s.image} alt={t(s.title)} priority sizes="(min-width:1024px) 40vw, 100vw" className="wipe-in aspect-[4/5] w-full object-cover" />
            </button>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-xl leading-relaxed" data-reveal>{t(s.overview)}</p>
          <h2 className="mt-12 text-3xl font-extrabold">{t(c.included)}</h2>
          <ul className="mt-6 space-y-3">
            {s.includes.map((inc, i) => {
              const [head, ...rest] = t(inc).split(':');
              return (
                <li key={i} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${i * 60}ms` }}>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-azure text-white"><Icon name="check" className="h-4 w-4" /></span>
                  <span>{rest.length ? <><strong className="block">{head}</strong><span className="text-slate">{rest.join(':').trim()}</span></> : head}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {s.gallery.map((g, i) => (
              <button key={g} type="button" onClick={() => setView(i + 1)} className="sheen overflow-hidden rounded-2xl"><Photo src={g} alt={t(s.title)} sizes="25vw" className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105" /></button>
            ))}
          </div>
          <h2 className="mt-14 text-3xl font-extrabold">{t(c.faq)}</h2>
          <div className="mt-4"><Faq items={s.faq} /></div>
        </div>
        <aside className="lg:col-span-5">
          <div className="space-y-4 lg:sticky lg:top-28">
            <div className="rounded-[1.75rem] bg-white p-7 ring-1 ring-line">
              <p className="kicker">{t(c.pricing)}</p>
              <p className="display mt-3 text-5xl">{price(s.from, lang)}<span className="ml-2 text-base font-medium normal-case tracking-normal text-slate">{t(c.from)}</span></p>
              <p className="mt-3 text-slate">{t(s.pricingNote)}</p>
              <Link to={`${to('/quote')}?s=${s.id}`} className="btn btn-ink mt-6 w-full">{t(c.getPrice)}<Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
            <div className="rounded-[1.75rem] bg-suds p-7">
              <p className="font-bold">{t(ui.nav.areas)}</p>
              <p className="mt-2 flex flex-wrap gap-2">{areas.items.map((a) => <Link key={a.id} to={to(`/areas/${a.id}`)} className="rounded-full bg-white px-3 py-1 text-sm hover:bg-ink hover:text-white">{a.name}</Link>)}</p>
            </div>
          </div>
        </aside>
      </section>

      <section className="bg-white py-16">
        <div className="wrap">
          <h2 className="text-3xl font-extrabold">{t(c.otherServices)}</h2>
          <div className="mt-8">
            <SwipeRow label={t(c.otherServices)} itemWidth="min(72vw, 18rem)">
              {others.map((x) => (
                <Link key={x.id} to={to(`/services/${x.id}`)} className="group lift block overflow-hidden rounded-[1.5rem] bg-porcelain ring-1 ring-line">
                  <div className="sheen"><Photo src={x.image} alt="" sizes="288px" className="aspect-[4/3] w-full object-cover" /></div>
                  <p className="p-5"><span className="block text-lg font-extrabold leading-tight" style={{ fontFamily: 'var(--font-display)' }}>{t(x.title)}</span><span className="mt-1 block text-sm text-slate">{t(c.from)} {price(x.from, lang)}</span></p>
                </Link>
              ))}
            </SwipeRow>
          </div>
        </div>
      </section>
      {view !== null && <Lightbox shots={shots} index={view} onIndex={setView} onClose={() => setView(null)} />}
      <CtaBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function Quote() {
  const { t } = useLang();
  return (
    <>
      <PageHero hero={quote.hero} />
      <section className="wrap -mt-6 pb-16 lg:pb-24"><Estimator /></section>
      <section className="bg-white py-16 lg:py-24">
        <div className="wrap">
          <Title as="h2" text={quote.factorsTitle} className="text-4xl font-extrabold" echoClass="text-lg" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quote.factors.map((f, i) => (
              <li key={i} className="rounded-[1.5rem] bg-porcelain p-6 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span className="display text-4xl text-marine">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-extrabold">{t(f.title)}</h3>
                <p className="mt-2 text-slate">{t(f.text)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm text-slate">{t(quote.note)}</p>
        </div>
      </section>
    </>
  );
}
