import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { productMenu } from '../data/productMenu';
import { getDecProductData } from '../data/decProductsData';
import { useDecLocale } from '../locales/dec';
import HeroShowcase from '../components/HeroShowcase';
import {
  IMG_HERO,
  IMG_HYDRO,
  IMG_RIG,
  IMG_DONGSHU,
  IMG_GAS,
  IMG_HYDROGEN,
  getProductImage,
} from '../utils/productImages';

const PILLAR_IMAGES = [IMG_HYDRO, IMG_GAS, IMG_RIG, IMG_DONGSHU, IMG_HYDROGEN, IMG_HERO];

export default function Home() {
  const { lang } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const allProductsWithCat = productMenu.flatMap((cat) =>
    cat.items.map((item) => ({
      ...item,
      catId: cat.id,
      catName: loc.categories[cat.id] || cat.name,
    }))
  );

  const displayedProducts =
    activeCategory === 'all'
      ? allProductsWithCat
      : allProductsWithCat.filter((p) => p.catId === activeCategory);

  const heroSlidesData = loc.home.heroSlides;
  const heroScenes = [
    {
      tag: loc.home.kpis[1]?.label || 'DEC Wind Power',
      metric: loc.home.kpis[1]?.value || '18–26 MW',
      eyebrow: heroSlidesData?.[0]?.eyebrow || loc.home.heroEyebrow,
      title: heroSlidesData?.[0]?.title || loc.home.heroTitle,
      subtitle: heroSlidesData?.[0]?.subtitle || loc.home.heroSubtitle,
      ctaLink: `/${currentLang}/product/wind-turbines`,
    },
    {
      tag: loc.home.kpis[0]?.label || '1000MW Hydro',
      metric: loc.home.kpis[0]?.value || '1,000 MW',
      eyebrow: heroSlidesData?.[1]?.eyebrow || loc.home.heroEyebrow,
      title: heroSlidesData?.[1]?.title || loc.home.heroTitle,
      subtitle: heroSlidesData?.[1]?.subtitle || loc.home.heroSubtitle,
      ctaLink: `/${currentLang}/product/hydro-turbines`,
    },
    {
      tag: loc.products['solar-csp-power']?.name || 'Solar PV & CSP',
      metric: '50–100 MW',
      eyebrow: heroSlidesData?.[2]?.eyebrow || loc.home.heroEyebrow,
      title: heroSlidesData?.[2]?.title || loc.home.heroTitle,
      subtitle: heroSlidesData?.[2]?.subtitle || loc.home.heroSubtitle,
      ctaLink: `/${currentLang}/product/solar-csp-power`,
    },
    {
      tag: loc.home.pillars[2]?.division || 'Honghua Oil & Gas',
      metric: loc.home.pillars[2]?.metric || 'API 4F/7K',
      eyebrow: heroSlidesData?.[3]?.eyebrow || loc.home.heroEyebrow,
      title: heroSlidesData?.[3]?.title || loc.home.heroTitle,
      subtitle: heroSlidesData?.[3]?.subtitle || loc.home.heroSubtitle,
      ctaLink: `/${currentLang}/product/offshore-drilling-packages`,
    },
    {
      tag: loc.home.pillars[3]?.division || 'Dongshu New Materials',
      metric: loc.home.pillars[3]?.metric || 'DNV GL',
      eyebrow: heroSlidesData?.[4]?.eyebrow || loc.home.heroEyebrow,
      title: heroSlidesData?.[4]?.title || loc.home.heroTitle,
      subtitle: heroSlidesData?.[4]?.subtitle || loc.home.heroSubtitle,
      ctaLink: `/${currentLang}/product/wind-blade-resins`,
    },
    {
      tag: loc.home.pillars[4]?.division || 'Hydrogen & Storage',
      metric: loc.home.pillars[4]?.metric || '2000 Nm³/h',
      eyebrow: heroSlidesData?.[5]?.eyebrow || loc.home.heroEyebrow,
      title: heroSlidesData?.[5]?.title || loc.home.heroTitle,
      subtitle: heroSlidesData?.[5]?.subtitle || loc.home.heroSubtitle,
      ctaLink: `/${currentLang}/product/water-electrolyzers`,
    },
    {
      tag: loc.home.pillars[5]?.division || 'DEC Global EPC',
      metric: loc.home.pillars[5]?.metric || '80+ Nations',
      eyebrow: heroSlidesData?.[6]?.eyebrow || loc.home.heroEyebrow,
      title: heroSlidesData?.[6]?.title || loc.home.heroTitle,
      subtitle: heroSlidesData?.[6]?.subtitle || loc.home.heroSubtitle,
      ctaLink: `/${currentLang}/cases`,
    },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* 1. Official Real-Photo 4K Cinema-Motion Hero Showcase + Architectural White KPI Strip */}
      <HeroShowcase
        scenes={heroScenes}
        kpis={loc.home.kpis}
        ctaQuoteLabel={loc.home.ctaQuote}
        ctaCatalogLabel={loc.home.ctaCatalog}
        quoteLink={`/${currentLang}/contact`}
      />

      {/* 2. Six Strategic Business Divisions */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-3">
                {loc.home.pillarsEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071426] tracking-tight">
                {loc.home.pillarsTitle}
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              {loc.home.pillarsDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {loc.home.pillars.map((pillar, idx) => (
              <Link
                key={pillar.index}
                to={`/${currentLang}/${pillar.linkSlug}`}
                className="dec-card group flex flex-col overflow-hidden"
              >
                <div className="h-52 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={PILLAR_IMAGES[idx] || IMG_HERO}
                    alt={pillar.title}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 ltr:left-3 rtl:right-3 bg-[#002F6C]/90 text-white font-mono text-[11px] px-2.5 py-1 tracking-wider">
                    {pillar.index}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#004EA2] font-semibold mb-2">
                    {pillar.division}
                  </span>
                  <h3 className="text-lg font-bold text-[#071426] mb-2.5 group-hover:text-[#004EA2] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                    {pillar.summary}
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                    <span className="font-mono text-slate-500">{pillar.metric}</span>
                    <span className="inline-flex items-center gap-1 text-[#004EA2]">
                      {loc.home.detailsLabel} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Equipment & Materials Catalog Showcase */}
      <section id="products" className="py-20 lg:py-28 bg-[#F4F7FA] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-3">
                {loc.home.catalogEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071426] tracking-tight">
                {loc.home.catalogTitle}
              </h2>
            </div>
            <Link
              to={`/${currentLang}/products`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#004EA2] hover:text-[#003D82] transition-colors"
            >
              <span>{loc.home.viewCompleteCatalog}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-slate-200">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#004EA2] text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#004EA2] hover:text-[#004EA2]'
              }`}
            >
              {loc.home.allDivisions} ({allProductsWithCat.length})
            </button>
            {productMenu.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#004EA2] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#004EA2] hover:text-[#004EA2]'
                }`}
              >
                {loc.categories[cat.id] || cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayedProducts.map((product) => {
              const pData = getDecProductData(product.id, currentLang);
              const itemImg = getProductImage(product.id);

              return (
                <Link
                  to={`/${currentLang}/product/${product.id}`}
                  key={product.id}
                  className="dec-card flex flex-col overflow-hidden group"
                >
                  <div className="h-52 w-full overflow-hidden bg-slate-100 relative">
                    <img
                      src={itemImg}
                      alt={pData.name}
                      width={1344}
                      height={756}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute bottom-3 ltr:left-3 rtl:right-3 bg-white/95 text-[#071426] text-[10px] font-mono font-semibold px-2.5 py-1 uppercase tracking-wider shadow-sm max-w-[90%] truncate">
                      {product.catName}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-base font-bold text-[#071426] mb-2 group-hover:text-[#004EA2] transition-colors line-clamp-2">
                      {pData.name}
                    </h3>

                    {pData.description && (
                      <p className="text-slate-600 text-xs leading-relaxed mb-5 line-clamp-3 flex-1">
                        {pData.description}
                      </p>
                    )}

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#004EA2]">
                      <span>{loc.home.techSpecs}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DEC Group 22 Subsidiaries Executive Band — Official Dongfang Corporate Blue */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#002F6C] via-[#003E85] to-[#004EA2] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-sky-200 font-semibold mb-3">
                {loc.home.subsidiariesEyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {loc.home.subsidiariesTitle}
              </h2>
            </div>
            <Link
              to={`/${currentLang}/about`}
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider transition-colors self-start lg:self-auto"
            >
              <span>{loc.home.exploreAllEntities}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {loc.home.keySubsidiaries.map((sub, idx) => (
              <div key={idx} className="dec-card-corporate p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-sky-200 block mb-2">
                    {sub.tag}
                  </span>
                  <h4 className="font-bold text-white text-sm mb-2 leading-snug">{sub.name}</h4>
                  <p className="text-xs text-blue-100/85 leading-relaxed">{sub.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Global Standards & Commercial Inquiry Band */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F4F7FA] border border-slate-200 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-3">
                {loc.home.ctaEyebrow}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#071426] tracking-tight mb-4">
                {loc.home.ctaTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {loc.home.ctaDesc}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-700">
                {loc.aboutPage.certItems.map((cert, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#004EA2]" /> {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                to={`/${currentLang}/contact`}
                className="inline-flex items-center justify-center gap-2.5 bg-[#004EA2] hover:bg-[#003D82] text-white px-8 py-4 text-sm font-semibold tracking-wide transition-colors w-full sm:w-auto lg:w-72"
              >
                <span>{loc.home.submitRfq}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <Link
                to={`/${currentLang}/cases`}
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-50 text-[#071426] border border-slate-300 px-8 py-4 text-sm font-semibold tracking-wide transition-colors w-full sm:w-auto lg:w-72"
              >
                <span>{loc.home.viewCases}</span>
                <ArrowUpRight className="w-4 h-4 text-[#004EA2]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
