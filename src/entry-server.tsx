// Server-side rendering entry — renders the full app to HTML string
// so the source contains real content (TDK + body) in the correct language.
// <head> injection is handled by server.ts via src/seo.ts, not here.
import { renderToString } from 'react-dom/server';
import * as reactRouterDom from 'react-router-dom';
import i18n from './i18n';
import AppRoutes from './AppRoutes';

const StaticRouter = (reactRouterDom as any).StaticRouter || (reactRouterDom as any).default?.StaticRouter;

const SUPPORTED_LANGS = ['en', 'ru', 'ar', 'fr', 'es', 'pt', 'tr'];

export function render(url: string) {
  // Determine language from URL path
  const segments = url.split('/').filter(Boolean);
  let lang = 'en';
  if (segments.length && SUPPORTED_LANGS.includes(segments[0])) {
    lang = segments[0];
  }

  // Set i18n language BEFORE rendering so the initial HTML uses the right language
  i18n.changeLanguage(lang);

  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );

  return { html, lang };
}
