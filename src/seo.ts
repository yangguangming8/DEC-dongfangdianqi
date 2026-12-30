// Central SEO & GEO resolver — single source of truth for <head> tags & JSON-LD structured data on every page across all 11 languages.
import newsArticles from './data/industry-news.json';
import { getDecProductData } from './data/decProductsData';
import { getProductImage } from './utils/productImages';
import { getDecLocale } from './locales/dec';

export const LANG_CODES = ['en', 'es', 'ru', 'ar', 'fr', 'pt', 'tr', 'vi', 'id', 'ur', 'de'] as const;
export type Lang = typeof LANG_CODES[number];
export const SITE_URL = 'https://dongfang.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/dec/dec-hero-clean-energy.jpg`;

const HOME_KEYWORDS: Record<Lang, string> = {
  en: 'China Dongfang Electric Corporation, DEC Group, 1000MW hydro turbine generator, 18MW offshore wind turbine, G50 gas turbine, Honghua oil drilling rig, Sichuan Dongshu new materials, DNV wind blade epoxy resin, hydrogen fuel cell, power EPC contractor',
  es: 'China Dongfang Electric Corporation, DEC Group, turbina hidroeléctrica, aerogenerador marino, equipo de perforación de petróleo Honghua, nuevos materiales Dongshu, resina epoxi para palas eólicas, celda de combustible de hidrógeno, EPC energético',
  ru: 'China Dongfang Electric Corporation, DEC Group, гидротурбина 1000 МВт, морской ветрогенератор, буровые установки Гонхуа, новые материалы Дуншу, эпоксидная смола, водородные топливные элементы, энергоблок EPC',
  ar: 'شركة دونغ فانغ الكهربائية, DEC Group, توربينات الكهرومائية, توربينات الرياح البحرية, منصات حفر النفط هونغ هوا, المواد الجديدة دونغ شو, خلايا الوقود الهيدروجينية, مشاريع الطاقة EPC',
  fr: 'China Dongfang Electric Corporation, DEC Group, turbine hydroélectrique, éolienne en mer 18MW, appareil de forage pétrolier Honghua, nouveaux matériaux Dongshu, résine époxy DNV, pile à combustible hydrogène, EPC énergie',
  pt: 'China Dongfang Electric Corporation, DEC Group, turbina hidroelétrica, turbina eólica offshore, sonda de perfuração de petróleo Honghua, novos materiais Dongshu, resina epóxi para pás eólicas, célula de combustível de hidrogênio',
  tr: 'China Dongfang Electric Corporation, DEC Group, hidroelektrik türbin, deniz üstü rüzgar türbini, Honghua petrol sondaj kulesi, Dongshu yeni malzemeler, epoksi reçine, hidrojen yakıt hücresi, güç santrali EPC müteahhidi',
  vi: 'Tập đoàn Đông Phương Điện khí, DEC Group, tua bin thủy điện 1000MW, tua bin gió ngoài khơi, giàn khoan dầu khí Hồng Hoa, vật liệu mới Đông Thụ, nhựa epoxy cánh quạt gió, pin nhiên liệu hydro, tổng thầu EPC điện',
  id: 'China Dongfang Electric Corporation, DEC Group, turbin pembangkit listrik tenaga air, turbin angin lepas pantai, anjungan pengeboran minyak Honghua, bahan baru Dongshu, resin epoksi, sel bahan bakar hidrogen, kontraktor EPC',
  ur: 'ڈونگ فانگ الیکٹرک کارپوریشن, DEC Group, ہائیڈرو ٹربائن, ونڈ ٹربائن, ہونگ ہوا آئل ڈرلنگ رگ, ڈونگ شو نیا مواد, ہائیڈروجن فیول سیل, پاور پلانٹ ای پی سی',
  de: 'China Dongfang Electric Corporation, DEC Group, Wasserkraftturbine 1000MW, Offshore-Windkraftanlage, Honghua Ölbohranlage, Dongshu neue Werkstoffe, DNV Windblatt-Epoxidharz, Wasserstoff-Brennstoffzelle, Kraftwerks-EPC',
};

export const OG_LOCALE: Record<Lang, string> = {
  en: 'en_US',
  es: 'es_ES',
  ru: 'ru_RU',
  ar: 'ar_SA',
  fr: 'fr_FR',
  pt: 'pt_PT',
  tr: 'tr_TR',
  vi: 'vi_VN',
  id: 'id_ID',
  ur: 'ur_PK',
  de: 'de_DE',
};

export interface ResolvedSeo {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogImage: string;
  ogType: 'website' | 'article' | 'product';
  alternates: { hreflang: string; href: string }[];
  jsonLd: Record<string, any>[];
}

function buildOrganizationSchema(companyName: string): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: companyName,
    alternateName: ['China Dongfang Electric Corporation', 'DEC', 'DEC Group'],
    url: SITE_URL,
    logo: `${SITE_URL}/images/dec/dec-hero-clean-energy.jpg`,
    foundingDate: '1958',
    email: 'intl@dongfang.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 18 Xixin Road, High-Tech West Zone',
      addressLocality: 'Chengdu',
      addressRegion: 'Sichuan',
      postalCode: '611731',
      addressCountry: 'CN',
    },
    sameAs: ['https://www.dongfang.com', 'https://dsxcl.dongfang.com/index.htm'],
    knowsAbout: [
      '1000MW Hydroelectric Turbine Generators',
      '18MW and 26MW Offshore Wind Turbines',
      'G50 Heavy-Duty Gas Turbines',
      'Nuclear Power Island Equipment',
      'Honghua API 4F/7K Oil & Gas Drilling Rigs',
      'Sichuan Dongshu DNV Wind Blade Epoxy Resins & C5-M Marine Coatings',
      'Hydrogen Fuel Cell Engines & 5MWh Containerized BESS',
      'International Turnkey Power Plant EPC',
    ],
  };
}

function buildBreadcrumb(lang: Lang, items: { name: string; path: string }[]): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}/${lang}${item.path}`,
    })),
  };
}

export function resolveSeo(pathname: string): ResolvedSeo {
  const segs = pathname.split('/').filter(Boolean);
  const hasLang = segs.length > 0 && (LANG_CODES as readonly string[]).includes(segs[0]);
  const lang = (hasLang ? segs[0] : 'en') as Lang;
  const route = (hasLang ? segs.slice(1) : segs).join('/');
  const loc = getDecLocale(lang);

  let title = loc.seo.homeTitle;
  let description = loc.seo.homeDesc;
  let ogImage = DEFAULT_OG_IMAGE;
  let ogType: 'website' | 'article' | 'product' = 'website';
  const jsonLd: Record<string, any>[] = [buildOrganizationSchema(loc.companyName)];

  if (route === '') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: loc.companyName,
      url: `${SITE_URL}/${lang}`,
      inLanguage: lang,
      publisher: { '@id': `${SITE_URL}/#organization` },
    });
  } else if (route.startsWith('product/')) {
    const id = route.slice('product/'.length);
    const prodData = getDecProductData(id, lang);
    const localImg = getProductImage(id);
    ogImage = localImg.startsWith('http') ? localImg : `${SITE_URL}${localImg}`;
    ogType = 'product';
    title = `${prodData.name} | ${loc.companyName}`;
    description = prodData.description ? prodData.description.slice(0, 160) : loc.seo.productsDesc;

    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.products, path: '/products' },
        { name: prodData.name, path: `/product/${id}` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: prodData.name,
        description: prodData.description,
        image: ogImage,
        sku: id,
        brand: { '@type': 'Brand', name: loc.companyName },
        manufacturer: { '@id': `${SITE_URL}/#organization` },
        url: `${SITE_URL}/${lang}/product/${id}`,
        additionalProperty: Object.entries(prodData.specs || {}).map(([name, value]) => ({
          '@type': 'PropertyValue',
          name,
          value,
        })),
      }
    );
  } else if (/^news\/industry\/.+$/.test(route)) {
    const id = route.match(/^news\/industry\/(.+)$/)![1];
    const baseArticle = (newsArticles as any[]).find((n: any) => n.id === id);
    const locArticle = loc.newsPage.articles.find((a) => a.id === id);
    ogType = 'article';
    if (baseArticle) {
      const headline = locArticle?.title || baseArticle.title;
      const summary = locArticle?.summary || baseArticle.summary;
      title = `${headline} | ${loc.companyName}`;
      description = summary || loc.seo.newsDesc;
      if (baseArticle.image) {
        ogImage = baseArticle.image.startsWith('http') ? baseArticle.image : `${SITE_URL}${baseArticle.image}`;
      }
      jsonLd.push(
        buildBreadcrumb(lang, [
          { name: loc.header.nav.home, path: '' },
          { name: loc.header.nav.news, path: '/news/industry' },
          { name: headline, path: `/news/industry/${id}` },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline,
          description: summary,
          image: ogImage,
          datePublished: baseArticle.date,
          dateModified: baseArticle.date,
          inLanguage: lang,
          author: { '@id': `${SITE_URL}/#organization` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}/${lang}/news/industry/${id}`,
        }
      );
    } else {
      title = `${loc.newsPage.notFound} | ${loc.companyName}`;
    }
  } else if (route === 'about') {
    title = loc.seo.aboutTitle;
    description = loc.seo.aboutDesc;
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.about, path: '/about' },
      ]),
      { '@context': 'https://schema.org', '@type': 'AboutPage', name: title, url: `${SITE_URL}/${lang}/about` }
    );
  } else if (route === 'products') {
    title = loc.seo.productsTitle;
    description = loc.seo.productsDesc;
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.products, path: '/products' },
      ]),
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url: `${SITE_URL}/${lang}/products` }
    );
  } else if (route === 'cases') {
    title = loc.seo.casesTitle;
    description = loc.seo.casesDesc;
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.cases, path: '/cases' },
      ]),
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url: `${SITE_URL}/${lang}/cases` }
    );
  } else if (route === 'contact') {
    title = loc.seo.contactTitle;
    description = loc.seo.contactDesc;
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.contact, path: '/contact' },
      ]),
      { '@context': 'https://schema.org', '@type': 'ContactPage', name: title, url: `${SITE_URL}/${lang}/contact` }
    );
  } else if (route === 'gallery') {
    title = loc.seo.galleryTitle;
    description = loc.seo.galleryDesc;
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.gallery, path: '/gallery' },
      ])
    );
  } else if (route === 'news/industry') {
    title = loc.seo.newsTitle;
    description = loc.seo.newsDesc;
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.news, path: '/news/industry' },
      ])
    );
  }

  const keywords = HOME_KEYWORDS[lang] || HOME_KEYWORDS.en;
  const canonicalRoute = route ? `/${route}` : '';
  const canonical = `${SITE_URL}/${hasLang ? lang : 'en'}${canonicalRoute}`;

  const alternates: { hreflang: string; href: string }[] = LANG_CODES.map((l) => ({
    hreflang: l,
    href: `${SITE_URL}/${l}${canonicalRoute}`,
  }));
  alternates.push({ hreflang: 'x-default', href: `${SITE_URL}/en${canonicalRoute}` });

  const isRtl = lang === 'ar' || lang === 'ur';

  return {
    lang,
    dir: isRtl ? 'rtl' : 'ltr',
    title,
    description,
    keywords,
    canonical,
    ogImage,
    ogType,
    alternates,
    jsonLd,
  };
}

export function headBlock(seo: ResolvedSeo): string {
  const esc = (s: string | undefined | null) =>
    (s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  const ldScripts = seo.jsonLd.map(
    (obj) => `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(obj)}</script>`
  );

  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="keywords" content="${esc(seo.keywords)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${seo.canonical}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:site_name" content="${esc(getDecLocale(seo.lang).companyName)}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${seo.canonical}" />`,
    `<meta property="og:image" content="${seo.ogImage}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[seo.lang] || 'en_US'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.ogImage}" />`,
    ...seo.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    ...ldScripts,
  ].join('\n    ');
}
