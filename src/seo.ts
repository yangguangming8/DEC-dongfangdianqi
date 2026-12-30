// Central SEO & GEO resolver — single source of truth for <head> tags & JSON-LD structured data on every page across all 11 languages.
import { getDecProductData } from './data/decProductsData';
import { productMenu } from './data/productMenu';
import {
  getAllNewsArticles,
  getNewsBySector,
  getNewsArticle,
  findNewsBySlug,
  isValidNewsSector,
  SECTOR_HERO_IMAGES,
} from './data/news';
import { getProductImage } from './utils/productImages';
import { getDecLocale } from './locales/dec';

export const LANG_CODES = ['en', 'es', 'ru', 'ar', 'fr', 'pt', 'tr', 'vi', 'id', 'ur', 'de'] as const;
export type Lang = typeof LANG_CODES[number];
export const SITE_URL = 'https://dec-electric.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/dec/dec-hero-official-wind.jpg`;

const HOME_KEYWORDS: Record<Lang, string> = {
  en: 'China Dongfang Electric Corporation, DEC Group, 1000MW hydro turbine generator, 18MW offshore wind turbine, G50 gas turbine, Honghua oil drilling rig, Sichuan Dongshu new materials, DNV wind blade epoxy resin, 2000 Nm3/h water electrolyzer, power EPC contractor',
  es: 'China Dongfang Electric Corporation, DEC Group, turbina hidroeléctrica, aerogenerador marino, equipo de perforación de petróleo Honghua, nuevos materiales Dongshu, resina epoxi para palas eólicas, electrolizador de hidrógeno, EPC energético',
  ru: 'China Dongfang Electric Corporation, DEC Group, гидротурбина 1000 МВт, морской ветрогенератор, буровые установки Гонхуа, новые материалы Дуншу, эпоксидная смола, электролизеры водорода, энергоблок EPC',
  ar: 'شركة دونغ فانغ الكهربائية, DEC Group, توربينات الكهرومائية, توربينات الرياح البحرية, منصات حفر النفط هونغ هوا, المواد الجديدة دونغ شو, المحللات الكهربائية للهيدروجين, مشاريع الطاقة EPC',
  fr: 'China Dongfang Electric Corporation, DEC Group, turbine hydroélectrique, éolienne en mer 18MW, appareil de forage pétrolier Honghua, nouveaux matériaux Dongshu, résine époxy DNV, électrolyseur hydrogène, EPC énergie',
  pt: 'China Dongfang Electric Corporation, DEC Group, turbina hidroelétrica, turbina eólica offshore, sonda de perfuração de petróleo Honghua, novos materiais Dongshu, resina epóxi para pás eólicas, eletrolisador de hidrogênio',
  tr: 'China Dongfang Electric Corporation, DEC Group, hidroelektrik türbin, deniz üstü rüzgar türbini, Honghua petrol sondaj kulesi, Dongshu yeni malzemeler, epoksi reçine, hidrojen elektrolizörü, güç santrali EPC müteahhidi',
  vi: 'Tập đoàn Đông Phương Điện khí, DEC Group, tua bin thủy điện 1000MW, tua bin gió ngoài khơi, giàn khoan dầu khí Hồng Hoa, vật liệu mới Đông Thụ, nhựa epoxy cánh quạt gió, máy điện phân hydro, tổng thầu EPC điện',
  id: 'China Dongfang Electric Corporation, DEC Group, turbin pembangkit listrik tenaga air, turbin angin lepas pantai, anjungan pengeboran minyak Honghua, bahan baru Dongshu, resin epoksi, elektroliser hidrogen, kontraktor EPC',
  ur: 'ڈونگ فانگ الیکٹرک کارپوریشن, DEC Group, ہائیڈرو ٹربائن, ونڈ ٹربائن, ہونگ ہوا آئل ڈرلنگ رگ, ڈونگ شو نیا مواد, ہائیڈروجن الیکٹرولائزر, پاور پلانٹ ای پی سی',
  de: 'China Dongfang Electric Corporation, DEC Group, Wasserkraftturbine 1000MW, Offshore-Windkraftanlage, Honghua Ölbohranlage, Dongshu neue Werkstoffe, DNV Windblatt-Epoxidharz, Wasserstoff-Elektrolyseur, Kraftwerks-EPC',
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

/** Word-boundary safe truncation for SERP-optimal title (<= 64 chars) & meta description (<= 158 chars). */
function trimMeta(text: string, maxLen: number): string {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > maxLen * 0.65 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,;:\-|·\s]+$/, '')}…`;
}

function formatTitle(main: string, suffix = 'DEC'): string {
  const cleanMain = (main || '').replace(/\s+/g, ' ').trim();
  const tail = ` | ${suffix}`;
  if (cleanMain.length + tail.length <= 64) return `${cleanMain}${tail}`;
  return `${trimMeta(cleanMain, 64 - tail.length)}${tail}`;
}

function buildOrganizationSchema(companyName: string): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: companyName,
    alternateName: ['China Dongfang Electric Corporation', 'DEC', 'DEC Group', 'Dongfang Electric'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/favicon.svg`,
      width: 64,
      height: 64,
    },
    image: DEFAULT_OG_IMAGE,
    foundingDate: '1958',
    email: 'info@dec-electric.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 18 Xixin Road, High-Tech West Zone',
      addressLocality: 'Chengdu',
      addressRegion: 'Sichuan',
      postalCode: '611731',
      addressCountry: 'CN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'info@dec-electric.com',
        url: `${SITE_URL}/en/contact`,
        areaServed: 'Worldwide',
        availableLanguage: [
          'English',
          'Spanish',
          'Russian',
          'Arabic',
          'French',
          'Portuguese',
          'Turkish',
          'Vietnamese',
          'Indonesian',
          'Urdu',
          'German',
        ],
      },
    ],
    sameAs: ['https://www.dongfang.com', 'https://dsxcl.dongfang.com/index.htm'],
    subOrganization: [
      { '@type': 'Organization', name: 'Dongfang Electric Machinery Co., Ltd. (DFEM)' },
      { '@type': 'Organization', name: 'Dongfang Turbine Co., Ltd. (DFSTW)' },
      { '@type': 'Organization', name: 'Dongfang Boiler Group Co., Ltd. (DBC)' },
      { '@type': 'Organization', name: 'Honghua Group Ltd. (HKEX: 00196)' },
      {
        '@type': 'Organization',
        name: 'Sichuan Dongshu New Materials Co., Ltd.',
        url: 'https://dsxcl.dongfang.com/index.htm',
      },
      { '@type': 'Organization', name: 'Dongfang Electric Automatic Control Engineering Co., Ltd. (DEA)' },
    ],
    knowsAbout: [
      '1000MW Hydroelectric Turbine Generators & 450MW Pumped Storage Hydro',
      '18MW–26MW Direct-Drive Offshore Wind Turbines',
      'Utility Solar PV & 50MW–100MW Molten-Salt Concentrating Solar Power (CSP)',
      '50MW G50 Heavy-Duty Gas Turbines & Combined-Cycle Plants',
      'Hualong-One (HPR1000) & CAP1400 Nuclear Island Equipment',
      '660MW–1000MW Ultra-Supercritical Clean Coal Power Units',
      '10–300 Mvar Utility Synchronous Condensers',
      'Honghua API Spec 4F/7K/8C Land & Offshore Drilling Rigs & 6000HP Electric Fracturing Fleets',
      'Sichuan Dongshu DNV GL Wind Blade Epoxy Resins, Pultrusion Carbon Resins & ISO 12944 C5-M Marine Coatings',
      '2000 Nm3/h Alkaline & MW-Class PEM Water Electrolyzers, 200kW Fuel Cells, 5MWh BESS & 300MW CAES',
      'Power Plant DCS/SCADA, Grid-Forming PCS, High-Voltage VFDs & SCR De-NOx Catalysts',
      'International Turnkey Power Plant EPC across 80+ Countries (600+ GW Installed)',
    ],
  };
}

function buildEnterpriseFaqSchema(): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is China Dongfang Electric Corporation (DEC) and what is its global installed capacity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'China Dongfang Electric Corporation (DEC, HKEX: 1072 / SSE: 600875), founded in 1958 in Chengdu, China, is one of the world’s largest clean energy equipment manufacturers and turnkey power EPC contractors, with over 600 GW of cumulative power generation capacity delivered across 80+ countries.',
        },
      },
      {
        '@type': 'Question',
        name: 'What are DEC’s flagship power generation equipment capabilities under its Six Power Sources strategy?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'DEC manufactures world-record 1,000 MW Francis hydropower units (Baihetan), 10–450 MW pumped storage hydro, 18–26 MW direct-drive offshore wind turbines, molten-salt CSP & floating solar systems, 50 MW G50 heavy-duty gas turbines, Gen-III HPR1000 nuclear island equipment, 1,000 MW ultra-supercritical clean coal units, and 300 Mvar synchronous condensers.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which DEC subsidiaries supply oilfield drilling rigs and DNV-certified composite materials?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Honghua Group (00196.HK) manufactures API Spec 4F/7K/8C 3,000m–12,000m digital VFD land rigs, offshore jack-up packages, and 6000HP electric fracturing fleets. Sichuan Dongshu New Materials Co., Ltd. (dsxcl.dongfang.com) supplies DNV GL certified wind blade epoxy infusion resins, carbon-fiber pultrusion resins, Class H/C VPI insulation varnishes, C5-M marine coatings, and 70 MPa Type IV hydrogen vessel resins.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can international utilities or EPC contractors request a technical quotation from DEC?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'International utilities, developers, and EPC partners can submit tender specifications or RFQ inquiries directly via https://dec-electric.com/en/contact or by emailing info@dec-electric.com for multi-lingual engineering support across 11 languages.',
        },
      },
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

  let title = trimMeta(loc.seo.homeTitle, 64);
  let description = trimMeta(loc.seo.homeDesc, 158);
  let ogImage = DEFAULT_OG_IMAGE;
  let ogType: 'website' | 'article' | 'product' = 'website';
  const jsonLd: Record<string, any>[] = [buildOrganizationSchema(loc.companyName)];

  if (route === '') {
    jsonLd.push(
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: loc.companyName,
        url: `${SITE_URL}/${lang}`,
        inLanguage: lang,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      buildEnterpriseFaqSchema()
    );
  } else if (route.startsWith('product/')) {
    const id = route.slice('product/'.length);
    const prodData = getDecProductData(id, lang);
    const localImg = getProductImage(id);
    const parentCat = productMenu.find((cat) => cat.items.some((item) => item.id === id));
    const catName = parentCat ? loc.categories[parentCat.id] || parentCat.name : loc.header.nav.products;
    ogImage = localImg.startsWith('http') ? localImg : `${SITE_URL}${localImg}`;
    ogType = 'product';
    title = formatTitle(prodData.name, 'DEC');
    description = trimMeta(prodData.description || loc.seo.productsDesc, 158);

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
        category: catName,
        image: ogImage,
        sku: id,
        mpn: `DEC-${id.toUpperCase()}`,
        brand: { '@type': 'Brand', name: loc.companyName },
        manufacturer: { '@id': `${SITE_URL}/#organization` },
        url: `${SITE_URL}/${lang}/product/${id}`,
        offers: {
          '@type': 'Offer',
          url: `${SITE_URL}/${lang}/contact`,
          availability: 'https://schema.org/InStock',
          businessFunction: 'http://purl.org/goodrelations/v1#Sell',
          seller: { '@id': `${SITE_URL}/#organization` },
        },
        additionalProperty: Object.entries(prodData.specs || {}).map(([name, value]) => ({
          '@type': 'PropertyValue',
          name,
          value,
        })),
      }
    );
  } else if (route === 'news' || route === 'news/industry') {
    title = trimMeta(loc.seo.newsTitle, 64);
    description = trimMeta(loc.seo.newsDesc, 158);
    const allArticles = getAllNewsArticles(lang);
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.news, path: '/news' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        url: `${SITE_URL}/${lang}/news`,
        inLanguage: lang,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: allArticles.length,
          itemListElement: allArticles.map((art, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: art.title,
            url: `${SITE_URL}/${lang}/news/${art.sector}/${art.slug}`,
          })),
        },
      }
    );
  } else if (/^news\/([^/]+)$/.test(route) && isValidNewsSector(route.split('/')[1])) {
    const sector = route.split('/')[1] as Parameters<typeof getNewsBySector>[0];
    const sectorName = loc.categories[sector] || sector;
    const sectorArticles = getNewsBySector(sector, lang);
    ogImage = `${SITE_URL}${SECTOR_HERO_IMAGES[sector]}`;
    title = formatTitle(`${sectorName} — ${loc.header.nav.news}`, 'DEC');
    description = trimMeta(
      `${sectorName}: ${loc.seo.newsDesc}`,
      158
    );
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.news, path: '/news' },
        { name: sectorName, path: `/news/${sector}` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        url: `${SITE_URL}/${lang}/news/${sector}`,
        inLanguage: lang,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: sectorArticles.length,
          itemListElement: sectorArticles.map((art, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: art.title,
            url: `${SITE_URL}/${lang}/news/${sector}/${art.slug}`,
          })),
        },
      }
    );
  } else if (/^news\/([^/]+)\/([^/]+)$/.test(route)) {
    const [, rawSector, slug] = route.match(/^news\/([^/]+)\/([^/]+)$/)!;
    const article = isValidNewsSector(rawSector)
      ? getNewsArticle(rawSector, slug, lang)
      : findNewsBySlug(slug, lang);
    ogType = 'article';
    if (article) {
      const sectorName = loc.categories[article.sector] || article.sector;
      title = formatTitle(article.title, 'DEC');
      description = trimMeta(article.keyTakeaways || article.summary || loc.seo.newsDesc, 158);
      if (article.image) {
        ogImage = article.image.startsWith('http') ? article.image : `${SITE_URL}${article.image}`;
      }
      jsonLd.push(
        buildBreadcrumb(lang, [
          { name: loc.header.nav.home, path: '' },
          { name: loc.header.nav.news, path: '/news' },
          { name: sectorName, path: `/news/${article.sector}` },
          { name: article.title, path: `/news/${article.sector}/${article.slug}` },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: article.title,
          description: article.summary,
          abstract: article.keyTakeaways,
          image: ogImage,
          datePublished: article.date,
          dateModified: article.updatedDate || article.date,
          inLanguage: lang,
          articleSection: sectorName,
          keywords: (article.standards || []).join(', '),
          author: { '@type': 'Organization', name: article.author, '@id': `${SITE_URL}/#organization` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}/${lang}/news/${article.sector}/${article.slug}`,
        }
      );
      if (article.faqs?.length) {
        jsonLd.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        });
      }
    } else {
      title = formatTitle(loc.newsPage.notFound, 'DEC');
    }
  } else if (route === 'about') {
    title = trimMeta(loc.seo.aboutTitle, 64);
    description = trimMeta(loc.seo.aboutDesc, 158);
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.about, path: '/about' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: title,
        url: `${SITE_URL}/${lang}/about`,
        inLanguage: lang,
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      },
      buildEnterpriseFaqSchema()
    );
  } else if (route === 'products') {
    title = trimMeta(loc.seo.productsTitle, 64);
    description = trimMeta(loc.seo.productsDesc, 158);
    const allItems = productMenu.flatMap((c) => c.items);
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.products, path: '/products' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        url: `${SITE_URL}/${lang}/products`,
        inLanguage: lang,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: allItems.length,
          itemListElement: allItems.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: loc.products[item.id]?.name || item.name,
            url: `${SITE_URL}/${lang}/product/${item.id}`,
          })),
        },
      }
    );
  } else if (route === 'cases') {
    title = trimMeta(loc.seo.casesTitle, 64);
    description = trimMeta(loc.seo.casesDesc, 158);
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.cases, path: '/cases' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        url: `${SITE_URL}/${lang}/cases`,
        inLanguage: lang,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: loc.casesPage.cases.length,
          itemListElement: loc.casesPage.cases.map((c, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${c.title} (${c.country} · ${c.capacity})`,
            description: c.description,
          })),
        },
      }
    );
  } else if (route === 'contact') {
    title = trimMeta(loc.seo.contactTitle, 64);
    description = trimMeta(loc.seo.contactDesc, 158);
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.contact, path: '/contact' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: title,
        url: `${SITE_URL}/${lang}/contact`,
        inLanguage: lang,
      }
    );
  } else if (route === 'gallery') {
    title = trimMeta(loc.seo.galleryTitle, 64);
    description = trimMeta(loc.seo.galleryDesc, 158);
    jsonLd.push(
      buildBreadcrumb(lang, [
        { name: loc.header.nav.home, path: '' },
        { name: loc.header.nav.gallery, path: '/gallery' },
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

  const altLocales = LANG_CODES.filter((l) => l !== seo.lang).map(
    (l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`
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
    `<meta property="og:image:width" content="1344" />`,
    `<meta property="og:image:height" content="756" />`,
    `<meta property="og:image:alt" content="${esc(seo.title)}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[seo.lang] || 'en_US'}" />`,
    ...altLocales,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.ogImage}" />`,
    `<meta name="twitter:image:alt" content="${esc(seo.title)}" />`,
    ...seo.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    ...ldScripts,
  ].join('\n    ');
}
