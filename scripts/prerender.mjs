#!/usr/bin/env node
/**
 * Prerendering: after `vite build`, every page in both languages becomes real HTML
 * (out/about.html, out/fr/about.html, ...). Search engines and share previews read
 * the full text, the right title and the language links; React takes over in the browser.
 * Also writes 404.html, sitemap.xml (with English/French pairs) and robots.txt.
 * Page titles and descriptions come from the "seo" part of each file in src/content/pages/.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'dist');
const ssr = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);
const { render, PAGES, NOT_FOUND_SEO, site, pick, localize, services, areas, faqItems } = ssr;

const SITE = (process.env.SITE_URL || site.url).replace(/\/+$/, '');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const url = (p) => SITE + (p === '/' ? '/' : p);
const abs = (u) => (/^https?:/.test(u) ? u : SITE + u);
const share = (img) => abs(img || '/media/share.jpg');

const template = readFileSync(resolve(out, 'index.html'), 'utf8');
const [before, rest] = template.split('<!--seo:start-->');
const after = rest.split('<!--seo:end-->')[1];
const assets = readdirSync(resolve(out, 'assets'));
const fonts = assets.filter((f) => /^(archivo-latin-wdth|onest-latin-400)-normal.*\.woff2$/.test(f)).map((f) => `/assets/${f}`);

const org = (lang) => ({
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'HouseCleaningService'],
  '@id': `${SITE}/#business`,
  name: site.name,
  url: `${SITE}/`,
  image: `${SITE}/media/photos/hero-counter.webp`,
  logo: `${SITE}/icon-512.png`,
  telephone: '+1-416-817-4825',
  email: site.email,
  priceRange: '$$',
  currenciesAccepted: 'CAD',
  knowsLanguage: ['en', 'fr'],
  address: { '@type': 'PostalAddress', addressLocality: 'Brampton', addressRegion: 'ON', addressCountry: 'CA' },
  geo: { '@type': 'GeoCoordinates', latitude: 43.7315, longitude: -79.7624 },
  areaServed: areas.items.map((a) => ({ '@type': 'City', name: a.name })),
  sameAs: site.socials.map((s) => s.url),
  hasOfferCatalog: { '@type': 'OfferCatalog', name: lang === 'fr' ? 'Services de nettoyage' : 'Cleaning services',
    itemListElement: services.items.map((s) => ({ '@type': 'Offer', priceCurrency: 'CAD', price: s.from, priceSpecification: { '@type': 'PriceSpecification', minPrice: s.from, priceCurrency: 'CAD' },
      itemOffered: { '@type': 'Service', name: pick(s.title, lang), url: url(localize(`/services/${s.id}`, lang)) } })) },
});

const pages = [];
const write = (path, html) => {
  const file = resolve(out, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

for (const lang of ['en', 'fr']) {
  for (const page of PAGES) {
    const path = localize(page.path, lang);
    const alt = { en: localize(page.path, 'en'), fr: localize(page.path, 'fr') };
    const title = pick(page.seo.title, lang);
    const description = pick(page.seo.description, lang);
    const image = share(page.seo.image);
    const ld = [];
    if (page.path === '/') ld.push(org(lang));
    if (page.path !== '/') {
      const crumbs = [{ name: lang === 'fr' ? 'Accueil' : 'Home', item: url(localize('/', lang)) }];
      if (page.path.startsWith('/services/')) crumbs.push({ name: 'Services', item: url(localize('/services', lang)) });
      if (page.path.startsWith('/areas/')) crumbs.push({ name: lang === 'fr' ? 'Zones' : 'Areas', item: url(localize('/areas', lang)) });
      crumbs.push({ name: title.split(' | ')[0], item: url(path) });
      ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })) });
    }
    if (page.kind === 'service') {
      const s = services.items.find((x) => page.path.endsWith('/' + x.id));
      ld.push({ '@context': 'https://schema.org', '@type': 'Service', name: pick(s.title, lang), description, serviceType: pick(s.title, 'en'), provider: { '@id': `${SITE}/#business`, '@type': 'LocalBusiness', name: site.name },
        areaServed: areas.items.map((a) => a.name), offers: { '@type': 'Offer', priceCurrency: 'CAD', price: s.from, priceSpecification: { '@type': 'PriceSpecification', minPrice: s.from, priceCurrency: 'CAD' } } });
      ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faq.map((f) => ({ '@type': 'Question', name: pick(f.q, lang), acceptedAnswer: { '@type': 'Answer', text: pick(f.a, lang) } })) });
    }
    if (page.path === '/faq') ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems.map((f) => ({ '@type': 'Question', name: pick(f.q, lang), acceptedAnswer: { '@type': 'Answer', text: pick(f.a, lang) } })) });
    if (page.kind === 'area') {
      const a = areas.items.find((x) => page.path.endsWith('/' + x.id));
      ld.push({ '@context': 'https://schema.org', '@type': 'Service', name: title.split(' | ')[0], serviceType: 'House cleaning', provider: { '@id': `${SITE}/#business`, '@type': 'LocalBusiness', name: site.name }, areaServed: { '@type': 'City', name: a.name } });
    }
    const head = [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(description)}" />`,
      `<link rel="canonical" href="${url(path)}" />`,
      `<link rel="alternate" hreflang="en-CA" href="${url(alt.en)}" />`,
      `<link rel="alternate" hreflang="fr-CA" href="${url(alt.fr)}" />`,
      `<link rel="alternate" hreflang="x-default" href="${url(alt.en)}" />`,
      `<meta property="og:type" content="${page.path === '/announcement' ? 'article' : 'website'}" />`,
      `<meta property="og:site_name" content="${esc(lang === 'fr' ? site.nameFr : site.name)}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:url" content="${url(path)}" />`,
      `<meta property="og:image" content="${esc(image)}" />`,
      `<meta property="og:locale" content="${lang === 'fr' ? 'fr_CA' : 'en_CA'}" />`,
      `<meta property="og:locale:alternate" content="${lang === 'fr' ? 'en_CA' : 'fr_CA'}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      ...fonts.map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin />`),
      ...ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
    ].map((l) => `    ${l}`).join('\n');
    const body = render(path);
    write(path, before.replace('<html lang="en-CA">', `<html lang="${lang === 'fr' ? 'fr-CA' : 'en-CA'}">`) + head.trimStart() + after.replace('<div id="root"></div>', `<div id="root" data-path="${esc(path)}">${body}</div>`));
    pages.push({ path, alt });
  }
}

// 404 (English and French text both reachable through the language switch)
const nf = [`<title>${esc(pick(NOT_FOUND_SEO.title, 'en'))}</title>`, `<meta name="description" content="${esc(pick(NOT_FOUND_SEO.description, 'en'))}" />`, '<meta name="robots" content="noindex" />'].map((l) => `    ${l}`).join('\n');
writeFileSync(resolve(out, '404.html'), before + nf.trimStart() + after.replace('<div id="root"></div>', `<div id="root">${render('/404-page-not-found')}</div>`));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.map((p) => `  <url>\n    <loc>${url(p.path)}</loc>\n    <xhtml:link rel="alternate" hreflang="en-CA" href="${url(p.alt.en)}"/>\n    <xhtml:link rel="alternate" hreflang="fr-CA" href="${url(p.alt.fr)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url(p.alt.en)}"/>\n  </url>`).join('\n')}\n</urlset>\n`;
writeFileSync(resolve(out, 'sitemap.xml'), sitemap);
writeFileSync(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
rmSync(resolve(out, 'media/share.jpg.unused'), { force: true });
console.log(`Prerendered ${pages.length} pages (EN + FR) + 404 for ${SITE}`);
