import site from '../content/site.json';
import ui from '../content/ui.json';
import home from '../content/pages/home.json';
import services from '../content/pages/services.json';
import areas from '../content/pages/areas.json';
import about from '../content/pages/about.json';
import quote from '../content/pages/quote.json';
import faq from '../content/pages/faq.json';
import book from '../content/pages/book.json';
import contact from '../content/pages/contact.json';
import type { Text } from './i18n';

export { site, ui, home, services, areas, about, quote, faq, book, contact };
export type Seo = { title: Text; description: Text; image?: string };

const cut = (s: string) => (s.length > 158 ? s.slice(0, 155).replace(/\s+\S*$/, '') + '…' : s);

export const PAGES: { path: string; seo: Seo; kind?: string }[] = [
  { path: '/', seo: home.seo },
  { path: '/services', seo: services.seo },
  ...services.items.map((s) => ({
    path: `/services/${s.id}`, kind: 'service',
    seo: {
      title: { en: `${s.title.en} in Brampton & the GTA | AL Cleaning Pro`, fr: `${s.title.fr} à Brampton et dans le GTA | AL Cleaning Pro` },
      description: { en: cut(`${s.heroSub.en} From $${s.from}.`), fr: cut(`${s.heroSub.fr} À partir de ${s.from} $.`) },
      image: s.image,
    },
  })),
  { path: '/quote', seo: quote.seo },
  { path: '/areas', seo: areas.seo },
  ...areas.items.map((a) => ({
    path: `/areas/${a.id}`, kind: 'area',
    seo: {
      title: { en: `House cleaning in ${a.name}, ON | AL Cleaning Pro`, fr: `Nettoyage résidentiel à ${a.name} (Ontario) | AL Cleaning Pro` },
      description: { en: cut(a.text.en), fr: cut(a.text.fr) },
      image: a.image,
    },
  })),
  { path: '/about', seo: about.seo },
  { path: '/faq', seo: faq.seo },
  { path: '/book', seo: book.seo },
  { path: '/contact', seo: contact.seo },
];

export const NOT_FOUND_SEO: Seo = {
  title: { en: 'Page not found | AL Cleaning Pro', fr: 'Page introuvable | AL Cleaning Pro' },
  description: ui.c.notFoundText,
};
export const seoFor = (base: string): Seo => PAGES.find((p) => p.path === base)?.seo ?? NOT_FOUND_SEO;

/** Price estimate: service base + bedroom + bathroom, then the frequency discount; tax on top. */
export function estimate(serviceId: string, bed: string, bath: string, freq: string) {
  const s = services.items.find((x) => x.id === serviceId) ?? services.items[0];
  const b = quote.bedrooms.find((x) => x.value === bed)?.adder ?? 0;
  const ba = quote.bathrooms.find((x) => x.value === bath)?.adder ?? 0;
  const f = quote.frequencies.find((x) => x.id === freq) ?? quote.frequencies[0];
  const sub = s.from + b + ba;
  const off = Math.round((sub * f.discount) / 100);
  const net = sub - off;
  const tax = Math.round(net * site.taxRate);
  return { sub, off, net, tax, total: net + tax, discount: f.discount };
}
