const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const distDir = path.join(__dirname, '../dist');
const publicDir = path.join(__dirname, '../public');
const templatePath = path.join(distDir, 'index.html');
const serverBundlePath = path.join(distDir, 'server/entry-server.js');
const onlyNewsMode = process.argv.includes('--only-news');

if (!fs.existsSync(serverBundlePath)) {
  console.error('❌ Server bundle dist/server/entry-server.js not found.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

// Bundle seo.ts synchronously using esbuild
const seoBuild = esbuild.buildSync({
  entryPoints: [path.join(__dirname, '../src/seo.ts')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'node',
});

const seoModule = { exports: {} };
const fnSeo = new Function('module', 'exports', 'require', seoBuild.outputFiles[0].text);
fnSeo(seoModule, seoModule.exports, require);
const { resolveSeo, headBlock } = seoModule.exports;

// Load Entry Server module dynamically
const entryServerModule = require(serverBundlePath);
const { render } = entryServerModule;

// Full 11 strategic languages
const languages = ['en', 'es', 'ru', 'ar', 'fr', 'pt', 'tr', 'vi', 'id', 'ur', 'de'];

// 6 strategic industry news sectors
const newsSectors = [
  'clean-energy',
  'oil-gas-rigs',
  'advanced-materials',
  'hydrogen-storage',
  'env-automation',
  'epc-services',
];

// Dynamically load all news slugs per sector from src/data/news/{sector}.json
const sectorArticlesMap = {};
newsSectors.forEach((sec) => {
  const secPath = path.join(__dirname, `../src/data/news/${sec}.json`);
  if (fs.existsSync(secPath)) {
    const items = JSON.parse(fs.readFileSync(secPath, 'utf8'));
    sectorArticlesMap[sec] = items.map((item) => ({
      slug: item.slug,
      date: item.updatedDate || item.date || new Date().toISOString().slice(0, 10),
    }));
  } else {
    sectorArticlesMap[sec] = [];
  }
});

// DEC core clean energy & materials products (28 products)
const products = [
  'hydro-turbines',
  'pumped-storage-hydro',
  'wind-turbines',
  'solar-csp-power',
  'gas-turbines',
  'nuclear-equipment',
  'clean-coal-turbines',
  'synchronous-condensers',
  'land-drilling-rigs',
  'offshore-drilling-packages',
  'shale-gas-fracturing',
  'petrochemical-vessels',
  'wind-blade-resins',
  'wind-pultrusion-nacelles',
  'electrical-insulation-resins',
  'anti-corrosion-coatings',
  'hydrogen-vessel-resins',
  'water-electrolyzers',
  'hydrogen-fuel-cells',
  'refueling-stations',
  'battery-energy-storage',
  'compressed-air-storage',
  'scr-catalysts',
  'power-plant-dcs-automation',
  'high-voltage-vfd',
  'industrial-cybersecurity',
  'epc-power-plants',
  'heavy-equipment-logistics',
];

const coreSubpages = ['', '/about', '/products', '/gallery', '/cases', '/news', '/contact'];

const coreRoutes = [];
const newsRoutesBySector = {};
newsSectors.forEach((s) => (newsRoutesBySector[s] = []));

languages.forEach((lang) => {
  coreSubpages.forEach((sub) => {
    coreRoutes.push(`/${lang}${sub}`);
  });
  products.forEach((prodId) => {
    coreRoutes.push(`/${lang}/product/${prodId}`);
  });
  newsSectors.forEach((sec) => {
    newsRoutesBySector[sec].push(`/${lang}/news/${sec}`);
    sectorArticlesMap[sec].forEach((art) => {
      newsRoutesBySector[sec].push(`/${lang}/news/${sec}/${art.slug}`);
    });
  });
});

const allNewsRoutes = newsSectors.flatMap((s) => newsRoutesBySector[s]);
const routesToRender = onlyNewsMode
  ? [...languages.map((l) => `/${l}/news`), ...allNewsRoutes]
  : ['/', ...coreRoutes, ...allNewsRoutes];

console.log(
  `🚀 Starting SSG Prerendering (${onlyNewsMode ? 'INCREMENTAL NEWS' : 'FULL'}) for ${routesToRender.length} DEC static routes...`
);

function injectHead(tpl, seo, isRootFallback = false) {
  let out = tpl;
  out = out.replace(/<html[^>]*>/, `<html lang="${seo.lang}"${seo.dir === 'rtl' ? ' dir="rtl"' : ''}>`);
  out = out.replace(
    /<title>[\s\S]*?<\/title>|<meta name="(description|keywords|robots)"[^>]*>|<link rel="canonical"[^>]*>|<meta property="og:[^"]*"[^>]*>|<meta name="twitter:[^"]*"[^>]*>|<link rel="alternate" hreflang="[^"]*"[^>]*>|<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
    ''
  );
  let block = headBlock(seo);
  if (isRootFallback) {
    block = block.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');
  }
  out = out.replace('</head>', `    ${block}\n  </head>`);
  return out;
}

let generatedCount = 0;

routesToRender.forEach((routeUrl) => {
  try {
    const isRoot = routeUrl === '/';
    const seo = resolveSeo(isRoot ? '/en' : routeUrl);
    const { html } = render(isRoot ? '/en' : routeUrl);

    let fullHtml = injectHead(template, seo, isRoot);
    fullHtml = fullHtml.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    let targetFilePath;
    if (isRoot) {
      targetFilePath = templatePath;
    } else {
      const relPath = routeUrl.startsWith('/') ? routeUrl.slice(1) : routeUrl;
      const targetDir = path.join(distDir, relPath);
      fs.mkdirSync(targetDir, { recursive: true });
      targetFilePath = path.join(targetDir, 'index.html');
    }

    fs.writeFileSync(targetFilePath, fullHtml, 'utf8');
    generatedCount++;
  } catch (err) {
    console.error(`❌ Failed to prerender ${routeUrl}:`, err.message);
  }
});

console.log(`🎉 SSG Prerendering COMPLETE! Generated ${generatedCount} static DEC HTML pages!`);

// Helper to build a multilingual hreflang urlset XML file
const today = new Date().toISOString().slice(0, 10);

function buildUrlsetXml(routeList, priorityFn, changefreqFn) {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;
  routeList.forEach((routeUrl) => {
    const fullUrl = `https://dec-electric.com${routeUrl}`;
    const suffix = routeUrl.replace(/^\/[a-z]{2}/, '');
    const priority = priorityFn(routeUrl);
    const changefreq = changefreqFn(routeUrl);
    xml += `  <url>\n    <loc>${fullUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n`;
    languages.forEach((altLang) => {
      xml += `    <xhtml:link rel="alternate" hreflang="${altLang}" href="https://dec-electric.com/${altLang}${suffix}" />\n`;
    });
    xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="https://dec-electric.com/en${suffix}" />\n`;
    xml += `  </url>\n`;
  });
  xml += `</urlset>\n`;
  return xml;
}

function writeBoth(filename, content) {
  fs.writeFileSync(path.join(publicDir, filename), content, 'utf8');
  fs.writeFileSync(path.join(distDir, filename), content, 'utf8');
}

// 1. Core sitemap (Home, About, Products, 28 Product Detail pages, Cases, Gallery, News Hub, Contact)
const coreSitemapXml = buildUrlsetXml(
  coreRoutes,
  (r) => {
    if (languages.map((l) => `/${l}`).includes(r)) return '1.0';
    if (r.includes('/product/')) return '0.9';
    return '0.8';
  },
  (r) => (languages.map((l) => `/${l}`).includes(r) || r.endsWith('/news') ? 'daily' : 'weekly')
);
writeBoth('sitemap-core.xml', coreSitemapXml);

// 2. Sharded per-sector news sitemaps (scalable to 10,000+ articles cleanly)
const sitemapIndexEntries = ['sitemap-core.xml'];
newsSectors.forEach((sec) => {
  const secFilename = `sitemap-news-${sec}.xml`;
  const secXml = buildUrlsetXml(
    newsRoutesBySector[sec],
    (r) => (r.endsWith(`/news/${sec}`) ? '0.85' : '0.75'),
    (r) => (r.endsWith(`/news/${sec}`) ? 'daily' : 'weekly')
  );
  writeBoth(secFilename, secXml);
  sitemapIndexEntries.push(secFilename);
});

// 3. Root Sitemap Index (sitemap.xml)
let indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
sitemapIndexEntries.forEach((file) => {
  indexXml += `  <sitemap>\n    <loc>https://dec-electric.com/${file}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>\n`;
});
indexXml += `</sitemapindex>\n`;
writeBoth('sitemap.xml', indexXml);

const totalCanonicalUrls = coreRoutes.length + allNewsRoutes.length;
console.log(
  `🗺️ Sharded Sitemap Index generated (sitemap.xml -> ${sitemapIndexEntries.length} sub-sitemaps, ${totalCanonicalUrls} canonical URLs total)`
);
