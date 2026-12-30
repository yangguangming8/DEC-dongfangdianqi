export interface DecProductTranslation {
  name: string;
  subtitle: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  applications: string[];
}

export interface DecCaseTranslation {
  id: string;
  title: string;
  country: string;
  region: string;
  capacity: string;
  client: string;
  description: string;
  highlights: string[];
}

export interface DecNewsTranslation {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
}

export interface DecLocale {
  langName: string;
  companyName: string;
  brandTitle: string;
  brandSubtitle: string;
  header: {
    epcDesk: string;
    globalEdition: string;
    requestQuotation: string;
    megaEyebrow: string;
    megaTitle: string;
    viewAllEquipment: string;
    nav: {
      home: string;
      about: string;
      products: string;
      cases: string;
      gallery: string;
      news: string;
      contact: string;
    };
  };
  footer: {
    tagline: string;
    coreDivisions: string;
    enterprise: string;
    headquarters: string;
    hqAddress: string;
    submitInquiry: string;
    divLinks: {
      hydroWind: string;
      gasTurbines: string;
      honghuaRigs: string;
      dongshuMaterials: string;
      hydrogenBess: string;
    };
    entLinks: {
      subsidiaries: string;
      cases: string;
      gallery: string;
      news: string;
      contact: string;
    };
    certs: string[];
    copyright: string;
  };
  chat: {
    title: string;
    subtitle: string;
    triggerLabel: string;
    welcome: string;
    placeholder: string;
    fallbackReply: string;
    leadCaptured: string;
    busyError: string;
  };
  categories: Record<string, string>;
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroSlides?: {
      eyebrow: string;
      title: string;
      subtitle: string;
    }[];
    ctaQuote: string;
    ctaCatalog: string;
    kpis: { value: string; label: string }[];
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsDesc: string;
    detailsLabel: string;
    pillars: {
      index: string;
      division: string;
      title: string;
      summary: string;
      metric: string;
      linkSlug: string;
    }[];
    catalogEyebrow: string;
    catalogTitle: string;
    viewCompleteCatalog: string;
    allDivisions: string;
    techSpecs: string;
    subsidiariesEyebrow: string;
    subsidiariesTitle: string;
    exploreAllEntities: string;
    keySubsidiaries: { tag: string; name: string; desc: string }[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaDesc: string;
    submitRfq: string;
    viewCases: string;
  };
  productsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    solutionsUnit: string;
    viewSpecs: string;
  };
  productDetail: {
    allEquipment: string;
    zoom: string;
    requestQuote: string;
    contactDesk: string;
    tabs: {
      specs: string;
      features: string;
      applications: string;
      support: string;
    };
    specMatrixTitle: string;
    featuresTitle: string;
    appsTitle: string;
    supportCards: { title: string; desc: string }[];
    faqEyebrow: string;
    faqTitle: string;
    faqTemplates: { q: string; a: string }[];
    relatedTitle: string;
    viewAll: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    annualOutputLabel: string;
    stats: { value: string; label: string }[];
    strengths: { tag: string; title: string; desc: string }[];
    networkEyebrow: string;
    networkTitle: string;
    subsidiaries: { cat: string; name: string; desc: string }[];
    certTitle: string;
    certItems: string[];
  };
  casesPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { id: string; label: string }[];
    highlightsLabel: string;
    clientLabel: string;
    inquireSimilar: string;
    cases: DecCaseTranslation[];
  };
  galleryPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { id: string; title: string; category: string; desc: string }[];
  };
  newsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readFull: string;
    backToNews: string;
    notFound: string;
    articles: DecNewsTranslation[];
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hqEyebrow: string;
    hqLabel: string;
    hqAddress: string;
    emailLabel: string;
    commitLabel: string;
    commitDesc: string;
    fieldTitle: string;
    fieldDesc: string;
    rfqEyebrow: string;
    rfqTitle: string;
    successTitle: string;
    successMsg: string;
    sendAnother: string;
    form: {
      name: string;
      company: string;
      email: string;
      country: string;
      division: string;
      selectPlaceholder: string;
      divisions: { value: string; label: string }[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      error: string;
      confidentialNote: string;
    };
    basesEyebrow: string;
    basesTitle: string;
    bases: { tag: string; title: string; desc: string }[];
  };
  quoteModal: {
    titlePrefix: string;
    successTitle: string;
    successMsg: string;
    close: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    message: string;
    submit: string;
    submitting: string;
    error: string;
  };
  seo: {
    homeTitle: string;
    homeDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    productsTitle: string;
    productsDesc: string;
    casesTitle: string;
    casesDesc: string;
    galleryTitle: string;
    galleryDesc: string;
    contactTitle: string;
    contactDesc: string;
    newsTitle: string;
    newsDesc: string;
  };
  products: Record<string, DecProductTranslation>;
}
