const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const distDir = path.join(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');
const serverBundlePath = path.join(distDir, 'server/entry-server.js');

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
  platform: 'node'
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

// DEC core clean energy & materials products (28 products across "Six Power Sources & Six Synergistic Industries")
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
  'heavy-equipment-logistics'
];

const subpages = [
  '',
  '/about',
  '/products',
  '/gallery',
  '/cases',
  '/news/industry',
  '/contact'
];

const newsIds = [
  'dec-baihetan-1000mw-hydro',
  'dec-18mw-offshore-wind',
  'honghua-middle-east-contract',
  'dongshu-dnv-certification'
];

const routes = ['/'];

languages.forEach(lang => {
  subpages.forEach(sub => {
    routes.push(`/${lang}${sub}`);
  });
  products.forEach(prodId => {
    routes.push(`/${lang}/product/${prodId}`);
  });
  newsIds.forEach(nId => {
    routes.push(`/${lang}/news/industry/${nId}`);
  });
});

console.log(`🚀 Starting SSG Prerendering for ${routes.length} DEC static routes...`);

function injectHead(tpl, seo, isRootFallback = false) {
  let out = tpl;
  out = out.replace(/<html[^>]*>/, `<html lang="${seo.lang}"${seo.dir === 'rtl' ? ' dir="rtl"' : ''}>`);
  out = out.replace(
    /<title>[\s\S]*?<\/title>|<meta name="(description|keywords|robots)"[^>]*>|<link rel="canonical"[^>]*>|<meta property="og:[^"]*"[^>]*>|<meta name="twitter:[^"]*"[^>]*>|<link rel="alternate" hreflang="[^"]*"[^>]*>|<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
    ''
  );
  let block = headBlock(seo);
  if (isRootFallback) {
    block = block.replace(
      /<meta name="robots"[^>]*>/,
      '<meta name="robots" content="noindex, follow" />'
    );
  }
  out = out.replace('</head>', `    ${block}\n  </head>`);
  return out;
}

let generatedCount = 0;

routes.forEach(routeUrl => {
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

console.log(`🎉 SSG Prerendering COMPLETE! Successfully generated ${generatedCount} static DEC HTML pages with full <body> content!`);

// Generate international multilingual sitemap.xml with xhtml:link hreflang annotations
const today = new Date().toISOString().slice(0, 10);
const canonicalRoutes = routes.filter(r => r !== '/');
let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

canonicalRoutes.forEach(routeUrl => {
  const fullUrl = `https://dongfang.com${routeUrl}`;
  const suffix = routeUrl.replace(/^\/[a-z]{2}/, '');
  let priority = '0.8';
  let changefreq = 'weekly';
  
  if (languages.map(l => `/${l}`).includes(routeUrl)) {
    priority = '1.0';
    changefreq = 'daily';
  } else if (routeUrl.includes('/product/')) {
    priority = '0.9';
    changefreq = 'weekly';
  } else if (routeUrl.includes('/news/industry/')) {
    priority = '0.6';
    changefreq = 'monthly';
  }

  sitemapXml += `  <url>\n    <loc>${fullUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n`;
  languages.forEach(altLang => {
    sitemapXml += `    <xhtml:link rel="alternate" hreflang="${altLang}" href="https://dongfang.com/${altLang}${suffix}" />\n`;
  });
  sitemapXml += `    <xhtml:link rel="alternate" hreflang="x-default" href="https://dongfang.com/en${suffix}" />\n`;
  sitemapXml += `  </url>\n`;
});

sitemapXml += `</urlset>\n`;

const publicSitemapPath = path.join(__dirname, '../public/sitemap.xml');
const distSitemapPath = path.join(distDir, 'sitemap.xml');

fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf8');
fs.writeFileSync(distSitemapPath, sitemapXml, 'utf8');
console.log(`🗺️ Multilingual hreflang sitemap.xml generated with ${canonicalRoutes.length} canonical URLs for https://dongfang.com`);
