import { useParams } from 'react-router-dom';
import type { DecLocale } from './types';
import { decEn } from './en';
import { decEs } from './es';
import { decRu } from './ru';
import { decAr } from './ar';
import { decFr } from './fr';
import { decPt } from './pt';
import { decTr } from './tr';
import { decVi } from './vi';
import { decId } from './id';
import { decUr } from './ur';
import { decDe } from './de';

export type { DecLocale, DecProductTranslation, DecCaseTranslation, DecNewsTranslation } from './types';

export const DEC_LOCALES: Record<string, DecLocale> = {
  en: decEn,
  es: decEs,
  ru: decRu,
  ar: decAr,
  fr: decFr,
  pt: decPt,
  tr: decTr,
  vi: decVi,
  id: decId,
  ur: decUr,
  de: decDe,
};

export function getDecLocale(lang?: string): DecLocale {
  if (lang && DEC_LOCALES[lang]) return DEC_LOCALES[lang];
  return decEn;
}

export function useDecLocale(): DecLocale {
  const { lang } = useParams();
  return getDecLocale(lang);
}
