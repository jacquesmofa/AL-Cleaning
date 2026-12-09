import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang, type Text } from '../lib/i18n';
import { site, ui, seoFor } from '../lib/content';
import Icon from './Icon';

export const tel = (lang: string) => (lang === 'fr' ? site.phone.replace(/^(\d{3})-/, '$1 ') : site.phone);

/** Fades sections in, and sweeps the azure highlight, as they scroll into view. */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.classList.add('js');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in), .swipe:not(.is-in)'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);
}

export function HeadSync() {
  const { lang, base, t } = useLang();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const seo = seoFor(base);
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
    document.title = t(seo.title);
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(seo.description));
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Title in this language + the same title in the other language underneath. */
export function Title({ text, as: As = 'h1', className = '', echoClass = '' }: { text: Text; as?: 'h1' | 'h2'; className?: string; echoClass?: string }) {
  const { t, o, other } = useLang();
  return (
    <>
      <As className={className}>{t(text)}</As>
      <p className={`echo mt-3 ${echoClass}`} lang={other} data-lang={other.toUpperCase()}>{o(text)}</p>
    </>
  );
}

export function PageHero({ hero, children }: { hero: { eyebrow: Text; title: Text; lead: Text; image?: string; imageAlt?: Text }; children?: React.ReactNode }) {
  const { t } = useLang();
  return (
    <section className="on-ink relative overflow-hidden bg-ink text-white">
      <Icon name="sparkle" className="sparkle pointer-events-none absolute right-[8%] top-10 h-16 w-16 text-azure/80" />
      <div className="wrap relative pb-16 pt-12 lg:pb-24 lg:pt-20">
        <p className="kicker text-white/80">{t(hero.eyebrow)}</p>
        <Title text={hero.title} className="mt-5 max-w-4xl text-[2.5rem] font-extrabold sm:text-6xl lg:text-7xl" echoClass="text-lg sm:text-xl" />
        <p className="mt-6 max-w-2xl text-lg text-white/75">{t(hero.lead)}</p>
        {children}
      </div>
    </section>
  );
}

export function SwipeRow({ children, label, itemWidth = 'min(80vw, 22rem)' }: { children: React.ReactNode; label: string; itemWidth?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLang();
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let down = false, x = 0, left = 0, moved = false;
    const d = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x = e.clientX; left = el.scrollLeft; el.style.scrollSnapType = 'none'; };
    const m = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - x; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = left - dx; };
    const u = () => { if (down) { down = false; el.style.scrollSnapType = ''; } };
    const c = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener('pointerdown', d); window.addEventListener('pointermove', m); window.addEventListener('pointerup', u); el.addEventListener('click', c, true);
    return () => { el.removeEventListener('pointerdown', d); window.removeEventListener('pointermove', m); window.removeEventListener('pointerup', u); el.removeEventListener('click', c, true); };
  }, []);
  return (
    <div>
      <div ref={ref} className="snap-row cursor-grab active:cursor-grabbing" style={{ gridAutoColumns: itemWidth }} role="region" aria-label={label} tabIndex={0}>{children}</div>
      <div className="mt-5 flex items-center justify-between">
        <p className="text-sm text-slate md:invisible">← {t(ui.c.swipe)} →</p>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => go(-1)} aria-label="←" className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-line hover:bg-ink hover:text-white"><Icon name="left" /></button>
          <button type="button" onClick={() => go(1)} aria-label="→" className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-line hover:bg-ink hover:text-white"><Icon name="right" /></button>
        </div>
      </div>
    </div>
  );
}

export function Faq({ items }: { items: { q: Text; a: Text }[] }) {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((f, i) => (
        <li key={i}>
          <h3>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center gap-4 py-5 text-left text-lg font-semibold" style={{ fontFamily: 'var(--font-body)', letterSpacing: 0 }}>
              <span className="flex-1">{t(f.q)}</span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${open === i ? 'rotate-45 bg-azure' : 'bg-fog'}`}><Icon name="plus" className="h-4 w-4" /></span>
            </button>
          </h3>
          <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-swift)] ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden"><p className="pb-6 pr-12 text-slate">{t(f.a)}</p></div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Final call to action, phone number big. */
export function CtaBand({ title, text }: { title: Text; text: Text }) {
  const { t, to, lang } = useLang();
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="on-ink relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-azure via-azure-deep to-ink p-8 text-white sm:p-14">
        <Icon name="sparkle" className="sparkle absolute -right-4 -top-4 h-40 w-40 text-white/15" />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="display text-4xl sm:text-6xl">{t(title)}</h2>
            <p className="mt-5 max-w-xl text-lg text-white/85">{t(text)}</p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <a href={`tel:${site.phoneLink}`} className="display text-3xl underline decoration-2 underline-offset-8 sm:text-5xl">{tel(lang)}</a>
            <div className="flex flex-wrap gap-3">
              <Link to={to('/quote')} className="btn bg-white text-ink hover:bg-glint">{t(ui.c.getPrice)}<Icon name="arrow" className="h-4 w-4" /></Link>
              <Link to={to('/book')} className="btn btn-line">{t(ui.nav.book)}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stars({ className = 'h-5 w-5' }: { className?: string }) {
  return <span className="flex gap-0.5 text-[#d9a400]">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" className={className} />)}</span>;
}
