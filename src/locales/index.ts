import { en } from './en';
import { ru } from './ru';
import { ar } from './ar';
import { fr } from './fr';
import { es } from './es';
import { pt } from './pt';
import { tr } from './tr';
import { vi } from './vi';
import { id } from './id';
import { ur } from './ur';
import { de } from './de';

export const resources = {
  en: { translation: en },
  es: { translation: es },
  ru: { translation: ru },
  ar: { translation: ar },
  fr: { translation: fr },
  pt: { translation: pt },
  tr: { translation: tr },
  vi: { translation: vi },
  id: { translation: id },
  ur: { translation: ur },
  de: { translation: de },
};

export const LANGUAGES = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'ru', label: 'Русский', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'pt', label: 'Português', dir: 'ltr' },
  { code: 'tr', label: 'Türkçe', dir: 'ltr' },
  { code: 'vi', label: 'Tiếng Việt', dir: 'ltr' },
  { code: 'id', label: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'ur', label: 'اردو', dir: 'rtl' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
];
