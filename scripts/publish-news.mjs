#!/usr/bin/env node
/**
 * DEC Automated SEO/GEO Industry News Publishing Pipeline (Phase 2)
 *
 * Usage:
 *   node scripts/publish-news.mjs --input path/to/new-article.json [--publish]
 *
 * Input JSON schema:
 * {
 *   "article": {
 *     "slug": "unique-kebab-case-slug",
 *     "sector": "clean-energy | oil-gas-rigs | advanced-materials | hydrogen-storage | env-automation | epc-services",
 *     "date": "YYYY-MM-DD",
 *     "author": "DEC Engineering Desk",
 *     "readTime": "6 min read",
 *     "image": "/images/dec/dec-hydro-1000mw.jpg",
 *     "relatedProducts": ["hydro-turbines", "pumped-storage-hydro"],
 *     "standards": ["IEC 60041", "ISO 9001:2015"],
 *     "title": "...",
 *     "summary": "...",
 *     "keyTakeaways": "40-70 word direct engineering answer for Google Featured Snippet & AI Overviews",
 *     "sections": [{ "heading": "...", "body": "..." }, ...],
 *     "comparisonTable": { "caption": "...", "headers": [...], "rows": [[...], ...] },
 *     "faqs": [{ "question": "...", "answer": "..." }, ...]
 *   },
 *   "translations": {
 *     "es": { "title": "...", "summary": "...", "keyTakeaways": "...", "sections": [...], "comparisonTable": {...}, "faqs": [...] },
 *     ...
 *   }
 * }
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const VALID_SECTORS = [
  'clean-energy',
  'oil-gas-rigs',
  'advanced-materials',
  'hydrogen-storage',
  'env-automation',
  'epc-services',
];

const VALID_LANGS = ['es', 'ru', 'ar', 'fr', 'pt', 'tr', 'vi', 'id', 'ur', 'de'];

const args = process.argv.slice(2);
const inputIdx = args.indexOf('--input');
const shouldPublish = args.includes('--publish');

if (inputIdx === -1 || !args[inputIdx + 1]) {
  console.error('❌ Missing --input <path/to/article.json>');
  process.exit(1);
}

const inputPath = path.resolve(process.cwd(), args[inputIdx + 1]);
if (!fs.existsSync(inputPath)) {
  console.error(`❌ Input file not found: ${inputPath}`);
  process.exit(1);
}

const payload = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const article = payload.article || payload;
const translations = payload.translations || {};

// ── Anti-Slop SEO/GEO Quality Gate ──────────────────────────────────
const errors = [];
if (!article.slug || !/^[a-z0-9-]+$/.test(article.slug)) {
  errors.push('slug must be lowercase kebab-case (a-z, 0-9, hyphens)');
}
if (!VALID_SECTORS.includes(article.sector)) {
  errors.push(`sector must be one of: ${VALID_SECTORS.join(', ')}`);
}
if (!article.title || article.title.length < 25) {
  errors.push('title must be at least 25 characters');
}
if (!article.summary || article.summary.length < 80) {
  errors.push('summary must be at least 80 characters');
}
if (!article.keyTakeaways || article.keyTakeaways.split(/\s+/).length < 25) {
  errors.push('keyTakeaways must be a substantive 35–70 word GEO direct answer');
}
if (!Array.isArray(article.sections) || article.sections.length < 2) {
  errors.push('sections must include at least 2 structured engineering headings');
}
if (!article.comparisonTable || !Array.isArray(article.comparisonTable.rows) || article.comparisonTable.rows.length < 3) {
  errors.push('comparisonTable must include at least 3 data rows for SEO/GEO information gain');
}
if (!Array.isArray(article.faqs) || article.faqs.length < 3) {
  errors.push('faqs must include at least 3 procurement/engineering Q&As');
}
if (!Array.isArray(article.relatedProducts) || article.relatedProducts.length < 1) {
  errors.push('relatedProducts must link to at least 1 DEC product ID');
}
if (!Array.isArray(article.standards) || article.standards.length < 1) {
  errors.push('standards must cite at least 1 verifiable international standard (IEC/API/DNV/ASME/ISO)');
}

// Duplicate slug check across all 6 sectors
for (const sec of VALID_SECTORS) {
  const secFile = path.join(rootDir, `src/data/news/${sec}.json`);
  if (fs.existsSync(secFile)) {
    const existing = JSON.parse(fs.readFileSync(secFile, 'utf8'));
    if (existing.some((item) => item.slug === article.slug)) {
      errors.push(`duplicate slug "${article.slug}" already exists in sector "${sec}"`);
    }
  }
}

if (errors.length > 0) {
  console.error('❌ SEO/GEO Quality Gate FAILED:');
  errors.forEach((e) => console.error(`   - ${e}`));
  process.exit(1);
}

// ── Write English Base Article into Sector JSON ──────────────────────
const targetSectorPath = path.join(rootDir, `src/data/news/${article.sector}.json`);
const sectorList = fs.existsSync(targetSectorPath)
  ? JSON.parse(fs.readFileSync(targetSectorPath, 'utf8'))
  : [];

article.date = article.date || new Date().toISOString().slice(0, 10);
article.updatedDate = new Date().toISOString().slice(0, 10);
sectorList.unshift(article);
fs.writeFileSync(targetSectorPath, JSON.stringify(sectorList, null, 2) + '\n', 'utf8');
console.log(`✅ Added "${article.slug}" to src/data/news/${article.sector}.json`);

// ── Merge Optional Multi-Lingual Translations ────────────────────────
let trCount = 0;
for (const lang of VALID_LANGS) {
  if (translations[lang]) {
    const i18nPath = path.join(rootDir, `src/data/news/i18n/${lang}.json`);
    const i18nData = fs.existsSync(i18nPath)
      ? JSON.parse(fs.readFileSync(i18nPath, 'utf8'))
      : {};
    i18nData[article.slug] = translations[lang];
    fs.writeFileSync(i18nPath, JSON.stringify(i18nData, null, 2) + '\n', 'utf8');
    trCount++;
  }
}
console.log(`🌐 Merged ${trCount} localized language editions into src/data/news/i18n/`);

// ── Optional Incremental Build & Sharded Sitemap Refresh ─────────────
if (shouldPublish) {
  console.log('🔨 Building SSR bundle and running incremental news prerender...');
  execSync('npx vite build && npx vite build --ssr src/entry-server.tsx --outDir dist/server && node scripts/prerender.cjs --only-news', {
    cwd: rootDir,
    stdio: 'inherit',
  });
  console.log('🎉 Incremental publish complete! Sharded sitemaps & static HTML updated.');
} else {
  console.log('ℹ️ Run with --publish (or `npm run build`) to generate static HTML and refresh sharded sitemaps.');
}
