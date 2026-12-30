// Aggregated product FAQs keyed by i18n language code.
// English lives in productFaqs.ts; each locale adds its own translated file
// (productFaqs.ru.ts etc.). ProductDetail picks by the active `lang` param
// and falls back to English when a locale file is absent.
import { productFaqs as en } from './productFaqs';
import { productFaqs as ru } from './productFaqs.ru';
import { productFaqs as ar } from './productFaqs.ar';
import { productFaqs as fr } from './productFaqs.fr';
import { productFaqs as es } from './productFaqs.es';
import { productFaqs as pt } from './productFaqs.pt';
import { productFaqs as tr } from './productFaqs.tr';

export type ProductFaqSet = Record<string, { q: string; a: string }[]>;

export const productFaqsByLang: Record<string, ProductFaqSet> = {
  en,
  ru,
  ar,
  fr,
  es,
  pt,
  tr,
};

