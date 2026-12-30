import cleanEnergyNews from './clean-energy.json';
import oilGasNews from './oil-gas-rigs.json';
import advancedMaterialsNews from './advanced-materials.json';
import hydrogenStorageNews from './hydrogen-storage.json';
import envAutomationNews from './env-automation.json';
import epcServicesNews from './epc-services.json';

import esNews from './i18n/es.json';
import ruNews from './i18n/ru.json';
import arNews from './i18n/ar.json';
import frNews from './i18n/fr.json';
import ptNews from './i18n/pt.json';
import trNews from './i18n/tr.json';
import viNews from './i18n/vi.json';
import idNews from './i18n/id.json';
import urNews from './i18n/ur.json';
import deNews from './i18n/de.json';

import {
  NEWS_SECTOR_IDS,
  SECTOR_HERO_IMAGES,
  type GeoNewsArticle,
  type GeoNewsArticleTranslation,
  type NewsSectorId,
} from './types';

export { NEWS_SECTOR_IDS, SECTOR_HERO_IMAGES };
export type { GeoNewsArticle, GeoNewsArticleTranslation, NewsSectorId };

const SECTOR_NEWS_MAP: Record<NewsSectorId, GeoNewsArticle[]> = {
  'clean-energy': cleanEnergyNews as GeoNewsArticle[],
  'oil-gas-rigs': oilGasNews as GeoNewsArticle[],
  'advanced-materials': advancedMaterialsNews as GeoNewsArticle[],
  'hydrogen-storage': hydrogenStorageNews as GeoNewsArticle[],
  'env-automation': envAutomationNews as GeoNewsArticle[],
  'epc-services': epcServicesNews as GeoNewsArticle[],
};

const NEWS_I18N_MAP: Record<string, Record<string, GeoNewsArticleTranslation>> = {
  es: esNews as Record<string, GeoNewsArticleTranslation>,
  ru: ruNews as Record<string, GeoNewsArticleTranslation>,
  ar: arNews as Record<string, GeoNewsArticleTranslation>,
  fr: frNews as Record<string, GeoNewsArticleTranslation>,
  pt: ptNews as Record<string, GeoNewsArticleTranslation>,
  tr: trNews as Record<string, GeoNewsArticleTranslation>,
  vi: viNews as Record<string, GeoNewsArticleTranslation>,
  id: idNews as Record<string, GeoNewsArticleTranslation>,
  ur: urNews as Record<string, GeoNewsArticleTranslation>,
  de: deNews as Record<string, GeoNewsArticleTranslation>,
};

export function isValidNewsSector(sector: string | undefined): sector is NewsSectorId {
  return Boolean(sector && (NEWS_SECTOR_IDS as string[]).includes(sector));
}

function localizeArticle(base: GeoNewsArticle, lang: string): GeoNewsArticle {
  if (lang === 'en') return base;
  const tr = NEWS_I18N_MAP[lang]?.[base.slug];
  if (!tr) return base;
  return {
    ...base,
    title: tr.title || base.title,
    summary: tr.summary || base.summary,
    keyTakeaways: tr.keyTakeaways || base.keyTakeaways,
    sections: tr.sections?.length ? tr.sections : base.sections,
    comparisonTable: tr.comparisonTable || base.comparisonTable,
    faqs: tr.faqs?.length ? tr.faqs : base.faqs,
  };
}

export function getAllNewsArticles(lang = 'en'): GeoNewsArticle[] {
  const all = NEWS_SECTOR_IDS.flatMap((sector) => SECTOR_NEWS_MAP[sector] || []);
  return all
    .map((a) => localizeArticle(a, lang))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getNewsBySector(sector: NewsSectorId, lang = 'en'): GeoNewsArticle[] {
  const list = SECTOR_NEWS_MAP[sector] || [];
  return list
    .map((a) => localizeArticle(a, lang))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getNewsArticle(sector: NewsSectorId, slug: string, lang = 'en'): GeoNewsArticle | null {
  const found = (SECTOR_NEWS_MAP[sector] || []).find((a) => a.slug === slug);
  return found ? localizeArticle(found, lang) : null;
}

export function findNewsBySlug(slug: string, lang = 'en'): GeoNewsArticle | null {
  for (const sector of NEWS_SECTOR_IDS) {
    const found = (SECTOR_NEWS_MAP[sector] || []).find((a) => a.slug === slug);
    if (found) return localizeArticle(found, lang);
  }
  return null;
}
