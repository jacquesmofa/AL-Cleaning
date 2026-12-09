import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { services, quote, site, ui, estimate } from '../lib/content';
import Icon from './Icon';

const money = (n: number, lang: string) => (lang === 'fr' ? `${n} $` : `$${n}`);

function Chips<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { v: T; l: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-xs font-semibold uppercase tracking-[.12em] text-slate">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <label key={o.v} className={`cursor-pointer rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${value === o.v ? 'bg-ink text-white' : 'bg-fog hover:bg-line'}`}>
            <input type="radio" className="sr-only" checked={value === o.v} onChange={() => onChange(o.v)} />{o.l}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Instant price: service + bedrooms + bathrooms + frequency.
 * compact = the card in the home hero (links to /quote with the choices);
 * full = the quote page, with the "send this request" panel.
 */
export default function Estimator({ compact = false, initialService }: { compact?: boolean; initialService?: string }) {
  const { t, lang, to } = useLang();
  const c = ui.c;
  const { search } = useLocation();
  const q = new URLSearchParams(search);
  const [svc, setSvc] = useState(q.get('s') || initialService || 'residential');
  const [bed, setBed] = useState(q.get('bd') || '2');
  const [bath, setBath] = useState(q.get('ba') || '1');
  const [freq, setFreq] = useState(q.get('f') || 'one-time');
  useEffect(() => { const p = new URLSearchParams(search); if (p.get('s')) setSvc(p.get('s')!); }, [search]);
  const e = estimate(svc, bed, bath, freq);
  const svcObj = services.items.find((s) => s.id === svc)!;

  // Request details
  const [form, setForm] = useState({ name: '', phone: '', address: '', date: '', notes: '' });
  const set = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: ev.target.value });
  const fLabel = t(quote.frequencies.find((f) => f.id === freq)?.label);
  const lines = [
    t(c.msgHello), '',
    `${t(c.service)}: ${t(svcObj.title)}`,
    `${t(c.bedrooms)}: ${bed === 'studio' ? t(c.studio) : bed} · ${t(c.bathrooms)}: ${bath}`,
    `${t(c.frequency)}: ${fLabel}`,
    `${t(c.estimate)}: ${money(e.net, lang)} ${t(c.beforeTax)} (${money(e.total, lang)} ${t(c.withTax)})`,
    form.name ? `${t(c.name)}: ${form.name}` : null, form.phone ? `${t(c.phone)}: ${form.phone}` : null,
    form.address ? `${t(c.address)}: ${form.address}` : null, form.date ? `${t(c.date)}: ${form.date}` : null,
    form.notes ? `${t(c.notes)} ${form.notes}` : null,
    '', lang === 'fr' ? '(Envoyé depuis alcleaningpro.ca, en français)' : '(Sent from alcleaningpro.ca)',
  ].filter((x) => x !== null).join('\n');
  const msg = encodeURIComponent(lines);
  const subject = encodeURIComponent(`${lang === 'fr' ? 'Demande de devis' : 'Quote request'}: ${t(svcObj.title)}`);

  const freqOpts = quote.frequencies.map((f) => ({ v: f.id, l: `${t(f.label)}${f.discount ? ` −${f.discount}%` : ''}` }));
  const price = (
    <div className="on-ink relative overflow-hidden rounded-2xl bg-ink p-5 text-white" aria-live="polite">
      <Icon name="sparkle" className="sparkle absolute -right-2 -top-2 h-16 w-16 text-lemon/25" />
      <p className="text-xs font-semibold uppercase tracking-[.14em] text-white/60">{t(c.estimate)}</p>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="display whitespace-nowrap text-5xl text-lemon tabular-nums">{money(e.net, lang)}</span>
        <span className="text-sm text-white/70">{t(c.beforeTax)} · {t(c.perVisit)}</span>
      </p>
      <p className="mt-1 text-sm text-white/70">{money(e.total, lang)} {t(c.withTax)}{e.off > 0 && <> · <span className="font-semibold text-lemon">{t(c.save)} {money(e.off, lang)}</span></>}</p>
    </div>
  );

  const choices = (
    <div className="space-y-4">
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-[.12em] text-slate">{t(c.service)}</span>
        <select value={svc} onChange={(ev) => setSvc(ev.target.value)} className="field font-semibold">
          {services.items.map((s) => <option key={s.id} value={s.id}>{t(s.title)} · {t(c.from)} {money(s.from, lang)}</option>)}
        </select>
      </label>
      <Chips label={t(c.bedrooms)} value={bed} onChange={setBed} options={quote.bedrooms.map((b) => ({ v: b.value, l: b.value === 'studio' ? t(c.studio) : b.value }))} />
      <Chips label={t(c.bathrooms)} value={bath} onChange={setBath} options={quote.bathrooms.map((b) => ({ v: b.value, l: b.value }))} />
      <Chips label={t(c.frequency)} value={freq} onChange={setFreq} options={freqOpts} />
    </div>
  );

  if (compact) {
    return (
      <div className="rounded-[1.75rem] bg-white p-5 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/.55)] sm:p-6">
        <p className="mb-4 flex items-center gap-2 text-lg font-bold" style={{ fontFamily: 'var(--font-display)', fontStretch: '115%' }}><Icon name="tag" className="h-5 w-5" />{t(ui.nav.quote)} · {lang === 'fr' ? 'en 10 secondes' : 'in 10 seconds'}</p>
        {choices}
        <div className="mt-5">{price}</div>
        <Link to={`${to('/quote')}?${new URLSearchParams({ s: svc, bd: bed, ba: bath, f: freq })}#send`} className="btn btn-lemon mt-4 w-full">{t(c.sendTitle)}<Icon name="arrow" className="h-4 w-4" /></Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="rounded-[1.75rem] bg-white p-6 ring-1 ring-line sm:p-8 lg:col-span-7">
        {choices}
        <p className="mt-6 text-sm text-slate">{t(svcObj.pricingNote)}</p>
      </div>
      <div className="space-y-4 lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          {price}
          <div id="send" className="mt-4 scroll-mt-28 rounded-[1.75rem] bg-white p-6 ring-1 ring-line">
            <h2 className="text-2xl font-extrabold">{t(c.sendTitle)}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-sm font-semibold">{t(c.name)}<input className="field" value={form.name} onChange={set('name')} autoComplete="name" /></label>
              <label className="text-sm font-semibold">{t(c.phone)}<input className="field" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
              <label className="text-sm font-semibold">{t(c.address)}<input className="field" value={form.address} onChange={set('address')} autoComplete="street-address" /></label>
              <label className="text-sm font-semibold">{t(c.date)}<input className="field" type="date" value={form.date} onChange={set('date')} /></label>
              <label className="text-sm font-semibold sm:col-span-2">{t(c.notes)}<textarea className="field" rows={3} value={form.notes} onChange={set('notes')} /></label>
            </div>
            <div className="mt-5 grid gap-2">
              <a href={`https://wa.me/${site.whatsapp}?text=${msg}`} target="_blank" rel="noopener" className="btn bg-[#1f8f4e] text-white hover:bg-[#187a41]"><Icon name="whatsapp" />{t(c.sendWhatsapp)}</a>
              <a href={`sms:${site.phoneLink}?&body=${msg}`} className="btn btn-ink"><Icon name="chat" />{t(c.sendSms)}</a>
              <a href={`mailto:${site.email}?subject=${subject}&body=${msg}`} className="btn btn-line"><Icon name="mail" />{t(c.sendEmail)}</a>
            </div>
            <p className="mt-3 text-xs text-slate">{t(c.sendHint)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
