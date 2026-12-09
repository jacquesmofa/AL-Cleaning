/**
 * Which content files appear in the two website editors (Pages CMS and Sveltia at /admin).
 * Field types are worked out by scripts/cms-config.mjs from the JSON itself.
 * Adding content: src/content/<...>.json (top level an object) → entry below → npm run cms:config → commit.
 */

/** relay: false = Sveltia sign-in with "Sign In Using Access Token" (Hostinger sites publish from the live branch). */
export const SITE = {
  url: 'https://alcleaningpro.ca',
  repo: 'jacquesmofa/AL-Cleaning',
  logo: 'https://alcleaningpro.ca/icon-192.png',
  relay: false,
};

export const GROUPS = [
  { name: 'pages', label: '1. Pages (English and French)' },
  { name: 'settings', label: '2. Contact details, menu and buttons' },
];

const P = (name, label, description) => ({ group: 'pages', name: `page-${name}`, label, file: `src/content/pages/${name}.json`, description });

export const ENTRIES = [
  P('home', 'Home page', 'Every text of the home page, the checklist and the client review. Each text has English and French.'),
  P('services', 'Services (and each service page)', 'Each item is a page at /services/<id>. "from" is the starting price used by the price estimate. Do not change an id.'),
  P('quote', 'Prices and quote', 'Bedroom and bathroom amounts ("adder") and frequency discounts used by the instant estimate.'),
  P('areas', 'Service areas (and each city page)', 'Each item is a page at /areas/<id>.'),
  P('about', 'About us'),
  P('faq', 'Questions (FAQ)', 'General questions. Each service also has its own questions inside Services.'),
  P('book', 'Book online'),
  P('contact', 'Contact page'),
  { group: 'settings', name: 'site', label: 'Phone, email, WhatsApp, booking link, social media', file: 'src/content/site.json' },
  { group: 'settings', name: 'ui', label: 'Menu, buttons and small texts', file: 'src/content/ui.json' },
];

export const FIELD_HINTS = {
  site: { label: 'Whole site (defaults)' },
  pages: { label: 'Pages', itemName: 'page' },
  path: { label: 'Page address', description: 'For example /about. Do not change.' },
  title: { label: 'Title' },
  en: { label: 'English' },
  fr: { label: 'Français (French)' },
  items: { label: 'Items', itemName: 'item' },
  description: { label: 'Description (120 to 160 characters)', type: 'text' },
  image: { label: 'Share picture (1200 × 630)' },
  imageAlt: { label: 'What the picture shows (for screen readers)' },
  imageWidth: { label: 'Share picture width' },
  imageHeight: { label: 'Share picture height' },
  name: { label: 'Name' },
  url: { label: 'Web address' },
  locale: { label: 'Main language code' },
  localeAlternate: { label: 'Second language code' },
};
