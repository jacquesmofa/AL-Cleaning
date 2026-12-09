import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLang, type Lang } from '../lib/i18n';
import { services, areas, site, ui } from '../lib/content';
import Icon from './Icon';
import { tel } from './Bits';

/** EN | FR: on every page, in the header, the mobile action bar and the footer. Same page, other language. */
export function LangSwitch({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const { lang, base } = useLang();
  const { search } = useLocation();
  const item = (l: Lang, label: string, full: string) => {
    const on = l === lang;
    return (
      <Link key={l} to={(l === 'fr' ? (base === '/' ? '/fr' : `/fr${base}`) : base) + search} hrefLang={l} lang={l} aria-label={full} aria-current={on ? 'true' : undefined}
        onClick={() => { try { localStorage.setItem('al-lang', l); } catch { /* */ } }}
        className={`relative z-10 grid place-items-center rounded-full font-bold transition-colors duration-300 ${compact ? 'h-9 w-10 text-xs' : 'h-9 w-12 text-sm'} ${on ? 'text-ink' : dark ? 'text-white/70 hover:text-white' : 'text-ink/60 hover:text-ink'}`}>
        {label}
      </Link>
    );
  };
  return (
    <div role="group" aria-label="Language / Langue" className={`relative inline-flex rounded-full p-1 ${dark ? 'bg-white/10 ring-1 ring-white/20' : 'bg-white ring-1 ring-line'}`}>
      <span aria-hidden className={`absolute bottom-1 top-1 rounded-full bg-azure shadow-sm transition-transform duration-300 ease-[var(--ease-swift)] ${compact ? 'w-10' : 'w-12'}`} style={{ transform: `translateX(${lang === 'fr' ? '100%' : '0'})` }} />
      {item('en', 'EN', 'English')}{item('fr', 'FR', 'Français')}
    </div>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span aria-hidden className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-azure to-azure-deep text-[1.05rem] font-extrabold text-white" style={{ fontFamily: 'var(--font-display)', fontStretch: '115%' }}>
        AL<Icon name="sparkle" className="absolute -right-1.5 -top-1.5 h-4 w-4 text-glint drop-shadow" />
      </span>
      <span className={`leading-none ${light ? 'text-white' : 'text-ink'}`}>
        <span className="block text-[1.05rem] font-extrabold uppercase" style={{ fontFamily: 'var(--font-display)', fontStretch: '125%' }}>AL Cleaning</span>
        <span className="block text-[.68rem] font-semibold uppercase tracking-[.32em] opacity-70">Pro · Brampton</span>
      </span>
    </span>
  );
}

export function Header() {
  const { t, to, lang, base } = useLang();
  const n = ui.nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hint, setHint] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { document.documentElement.classList.toggle('overflow-hidden', open); }, [open]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10); f();
    window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { try { if (lang === 'en' && !localStorage.getItem('al-lang') && /^fr\b/i.test(navigator.language)) setHint(true); } catch { /* */ } }, [lang]);

  const links = [
    { to: to('/services'), label: t(n.services) }, { to: to('/quote'), label: t(n.quote) }, { to: to('/areas'), label: t(n.areas) },
    { to: to('/about'), label: t(n.about) }, { to: to('/faq'), label: t(n.faq) }, { to: to('/contact'), label: t(n.contact) },
  ];
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-azure focus:px-4 focus:py-2">{t(n.skip)}</a>
      {hint && (
        <div className="bg-azure text-sm text-ink" lang="fr">
          <div className="wrap flex items-center justify-between gap-3 py-2">
            <span className="font-medium">Ce site est aussi en français.</span>
            <span className="flex items-center gap-3">
              <Link to={base === '/' ? '/fr' : `/fr${base}`} onClick={() => { try { localStorage.setItem('al-lang', 'fr'); } catch { /* */ } }} className="font-bold underline underline-offset-4">Passer au français</Link>
              <button type="button" aria-label="Fermer" onClick={() => { setHint(false); try { localStorage.setItem('al-lang', 'en'); } catch { /* */ } }}><Icon name="close" className="h-4 w-4" /></button>
            </span>
          </div>
        </div>
      )}
      <header className={`on-ink sticky top-0 z-50 bg-ink text-white transition-shadow ${scrolled ? 'shadow-[0_12px_30px_-18px_rgb(0_0_0/.6)]' : ''}`}>
        <div className="wrap flex h-[4.25rem] items-center gap-3 lg:h-[4.75rem]">
          <Link to={to('/')} aria-label={`${site.name}: ${t(n.home)}`} className="mr-auto shrink-0"><Logo light /></Link>
          <nav aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'} className="hidden items-center gap-1 lg:flex">
            {links.map((l) => <NavLink key={l.to} to={l.to} className={({ isActive }) => `rounded-full px-3.5 py-2 text-[.95rem] font-medium transition-colors ${isActive ? 'bg-white/10 text-azure' : 'text-white/85 hover:text-white'}`}>{l.label}</NavLink>)}
          </nav>
          <a href={`tel:${site.phoneLink}`} className="hidden items-center gap-2 px-2 font-semibold text-white xl:flex"><Icon name="phone" className="h-4 w-4 text-azure" />{tel(lang)}</a>
          <LangSwitch dark />
          <Link to={to('/book')} className="btn btn-azure hidden !py-3 text-sm sm:inline-flex">{t(n.book)}</Link>
          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="menu" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 lg:hidden">
            <Icon name="menu" /><span className="sr-only">{t(n.menu)}</span>
          </button>
        </div>
      </header>

      <div id="menu" role="dialog" aria-modal="true" aria-label={t(n.menu)} hidden={!open} className="on-ink fixed inset-0 z-[70] overflow-y-auto bg-ink text-white lg:hidden">
        <div className="wrap flex h-[4.25rem] items-center justify-between">
          <Logo light />
          <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Icon name="close" /><span className="sr-only">{t(n.close)}</span></button>
        </div>
        <div className="wrap pb-32 pt-4">
          <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <span className="text-sm text-white/70">Language · Langue</span><LangSwitch dark />
          </div>
          <ul className="mt-6">
            {[{ to: to('/'), label: t(n.home) }, ...links].map((l) => (
              <li key={l.to} className="border-b border-white/10"><NavLink to={l.to} end className={({ isActive }) => `display block py-4 text-3xl ${isActive ? 'text-azure' : ''}`}>{l.label}</NavLink></li>
            ))}
          </ul>
          <p className="kicker mt-8 text-white/60">{t(n.services)}</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-white/85">{services.items.map((s) => <li key={s.id}><Link to={to(`/services/${s.id}`)}>{t(s.title)}</Link></li>)}</ul>
          <Link to={to('/book')} className="btn btn-azure mt-8 w-full">{t(n.book)}</Link>
        </div>
      </div>
    </>
  );
}

/** Phone-only bar fixed at the bottom: call, WhatsApp, price, language. Always one tap away. */
export function ActionBar() {
  const { t, to, lang } = useLang();
  const c = ui.c;
  return (
    <div className="on-ink fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-2 text-white backdrop-blur md:hidden">
      <div className="flex items-center gap-1.5">
        <a href={`tel:${site.phoneLink}`} className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[.7rem] font-medium"><Icon name="phone" className="h-5 w-5 text-azure" />{t(c.call)}</a>
        <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t(c.msgHello))}`} target="_blank" rel="noopener" className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[.7rem] font-medium"><Icon name="whatsapp" className="h-5 w-5 text-azure" />WhatsApp</a>
        <Link to={to('/quote')} className="flex flex-[1.6] items-center justify-center gap-1.5 rounded-full bg-azure py-3 text-sm font-bold text-ink">{t(c.getPrice)}</Link>
        <div className="pl-1"><LangSwitch dark compact /></div>
      </div>
      <span className="sr-only">{lang}</span>
    </div>
  );
}

export function Footer() {
  const { t, to, lang } = useLang();
  const c = ui.c; const n = ui.nav;
  return (
    <footer className="on-ink bg-ink pb-28 text-white md:pb-0">
      <div aria-hidden className="overflow-hidden border-b border-white/10 py-6">
        <div className="marquee">
          {[0, 1].map((k) => (
            <p key={k} className="display flex shrink-0 items-center text-5xl text-white/[.13] sm:text-7xl">
              {services.items.map((s) => <span key={s.id} className="flex items-center px-6">{t(s.title)}<Icon name="sparkle" className="ml-12 h-8 w-8 text-azure/50" /></span>)}
            </p>
          ))}
        </div>
      </div>
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-white/70">{t(c.footerText)}</p>
          <div className="mt-6"><LangSwitch dark /></div>
        </div>
        <div className="lg:col-span-2">
          <h2 className="kicker text-white/60">{t(n.home)}</h2>
          <ul className="mt-4 space-y-2">
            {[['/services', n.services], ['/quote', n.quote], ['/areas', n.areas], ['/about', n.about], ['/faq', n.faq], ['/book', n.book], ['/contact', n.contact]].map(([p, l]) => (
              <li key={p as string}><Link to={to(p as string)} className="text-white/80 hover:text-azure">{t(l as never)}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="kicker text-white/60">{t(n.services)}</h2>
          <ul className="mt-4 space-y-2">{services.items.map((s) => <li key={s.id}><Link to={to(`/services/${s.id}`)} className="text-white/80 hover:text-azure">{t(s.title)}</Link></li>)}</ul>
          <h2 className="kicker mt-8 text-white/60">{t(n.areas)}</h2>
          <p className="mt-3 text-sm text-white/70">{areas.items.map((a, i) => <span key={a.id}>{i > 0 && ' · '}<Link to={to(`/areas/${a.id}`)} className="hover:text-azure">{a.name}</Link></span>)}</p>
        </div>
        <div className="lg:col-span-3">
          <h2 className="kicker text-white/60">{t(n.contact)}</h2>
          <ul className="mt-4 space-y-3">
            <li><a href={`tel:${site.phoneLink}`} className="flex items-center gap-3 text-xl font-semibold hover:text-azure"><Icon name="phone" className="h-5 w-5 text-azure" />{tel(lang)}</a></li>
            <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-azure"><Icon name="whatsapp" className="h-5 w-5 text-azure" />WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-azure"><Icon name="mail" className="h-5 w-5 shrink-0 text-azure" />{site.email}</a></li>
            <li className="flex items-center gap-3 text-white/70"><Icon name="pin" className="h-5 w-5 text-azure" />Brampton (ON)</li>
          </ul>
          <ul className="mt-6 flex gap-2">
            {site.socials.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener" aria-label={s.name} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-azure hover:text-ink"><Icon name={s.name} className="h-4 w-4" /></a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-6 text-sm text-white/50">© {new Date().getFullYear()} {site.name}. {t(c.rights)}</p>
      </div>
    </footer>
  );
}
