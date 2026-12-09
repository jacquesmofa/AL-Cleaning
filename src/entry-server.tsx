/** Build-time only: renders one address to HTML for scripts/prerender.mjs. */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Root from './Root';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Root />
      </StaticRouter>
    </StrictMode>,
  );
}

export { PAGES, NOT_FOUND_SEO, site, home, services, areas } from './lib/content';
import { faq, services as sv } from './lib/content';
export const faqItems = [...faq.general, ...sv.items.flatMap((s) => s.faq)];
export { pick, localize } from './lib/i18n';
