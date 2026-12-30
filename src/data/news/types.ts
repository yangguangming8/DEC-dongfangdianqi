export type NewsSectorId =
  | 'clean-energy'
  | 'oil-gas-rigs'
  | 'advanced-materials'
  | 'hydrogen-storage'
  | 'env-automation'
  | 'epc-services';

export interface NewsComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface NewsFaqItem {
  question: string;
  answer: string;
}

export interface NewsSection {
  heading: string;
  body: string;
}

export interface GeoNewsArticle {
  slug: string;
  sector: NewsSectorId;
  date: string;
  updatedDate?: string;
  author: string;
  readTime: string;
  image: string;
  relatedProducts: string[];
  standards: string[];
  title: string;
  summary: string;
  keyTakeaways: string;
  sections: NewsSection[];
  comparisonTable: NewsComparisonTable;
  faqs: NewsFaqItem[];
}

export interface GeoNewsArticleTranslation {
  title: string;
  summary: string;
  keyTakeaways: string;
  sections: NewsSection[];
  comparisonTable: NewsComparisonTable;
  faqs: NewsFaqItem[];
}

export const NEWS_SECTOR_IDS: NewsSectorId[] = [
  'clean-energy',
  'oil-gas-rigs',
  'advanced-materials',
  'hydrogen-storage',
  'env-automation',
  'epc-services',
];

export const SECTOR_HERO_IMAGES: Record<NewsSectorId, string> = {
  'clean-energy': '/images/dec/dec-hydro-1000mw.jpg',
  'oil-gas-rigs': '/images/dec/dec-offshore-rig.jpg',
  'advanced-materials': '/images/dec/dec-dongshu-materials.jpg',
  'hydrogen-storage': '/images/dec/dec-hydrogen-bess.jpg',
  'env-automation': '/images/dec/dec-hv-vfd.jpg',
  'epc-services': '/images/dec/dec-clean-coal.jpg',
};
