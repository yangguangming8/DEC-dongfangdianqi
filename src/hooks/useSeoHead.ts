import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { resolveSeo, OG_LOCALE, LANG_CODES, type ResolvedSeo } from '../seo';
import { getDecLocale } from '../locales/dec';

function syncHead(seo: ResolvedSeo) {
  if (typeof document === 'undefined') return;
  const head = document.head;

  // Remove every node this hook manages (including SSR-rendered ones) so there is zero duplication on SPA nav
  head
    .querySelectorAll(
      'title, meta[name="description"], meta[name="keywords"], meta[name="robots"], link[rel="canonical"], ' +
        'link[rel="alternate"][hreflang], meta[property^="og:"], meta[name^="twitter:"], script[data-seo-jsonld="true"]'
    )
    .forEach((n) => n.remove());

  document.title = seo.title;

  const meta = (name: string, content: string, isProp = false) => {
    const m = document.createElement('meta');
    m.setAttribute(isProp ? 'property' : 'name', name);
    m.setAttribute('content', content);
    head.appendChild(m);
  };

  meta('description', seo.description);
  meta('keywords', seo.keywords);
  meta('robots', 'index, follow, max-image-preview:large, max-snippet:-1');
  meta('og:type', seo.ogType, true);
  meta('og:site_name', getDecLocale(seo.lang).companyName, true);
  meta('og:title', seo.title, true);
  meta('og:description', seo.description, true);
  meta('og:url', seo.canonical, true);
  meta('og:image', seo.ogImage, true);
  meta('og:image:width', '1344', true);
  meta('og:image:height', '756', true);
  meta('og:image:alt', seo.title, true);
  meta('og:locale', OG_LOCALE[seo.lang] || 'en_US', true);
  for (const altLang of LANG_CODES) {
    if (altLang !== seo.lang) {
      meta('og:locale:alternate', OG_LOCALE[altLang], true);
    }
  }
  meta('twitter:card', 'summary_large_image');
  meta('twitter:title', seo.title);
  meta('twitter:description', seo.description);
  meta('twitter:image', seo.ogImage);
  meta('twitter:image:alt', seo.title);

  const canon = document.createElement('link');
  canon.rel = 'canonical';
  canon.href = seo.canonical;
  head.appendChild(canon);

  for (const a of seo.alternates) {
    const l = document.createElement('link');
    l.rel = 'alternate';
    l.setAttribute('hreflang', a.hreflang);
    l.href = a.href;
    head.appendChild(l);
  }

  for (const schemaObj of seo.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-jsonld', 'true');
    script.textContent = JSON.stringify(schemaObj);
    head.appendChild(script);
  }

  document.documentElement.lang = seo.lang;
  document.documentElement.dir = seo.dir;
}

/** Keep <head> (title/desc/canonical/hreflang/og/twitter/JSON-LD) in sync with the SPA route. */
export function useSeoHead() {
  const { pathname } = useLocation();
  const { lang } = useParams();
  useEffect(() => {
    syncHead(resolveSeo(pathname));
  }, [pathname, lang]);
}
