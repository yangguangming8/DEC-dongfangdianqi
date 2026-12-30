import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ShieldCheck,
  Globe2,
  Wrench,
  Layers,
} from 'lucide-react';
import { productImages, productGalleries, getProductImage } from '../utils/productImages';
import QuoteModal from '../components/QuoteModal';
import { getDecProductData } from '../data/decProductsData';
import { productMenu } from '../data/productMenu';
import { useDecLocale } from '../locales/dec';

export default function ProductDetail() {
  const { id, lang } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'applications' | 'support'>('specs');
  const productId = id || 'hydro-turbines';

  const data = getDecProductData(productId, currentLang);
  const title = data.name;

  const specEntries = Object.entries(data.specs || {});
  const features = data.features || [];
  const applications = data.applications || [];

  const gallery = productGalleries[productId] || [];
  const mainImageSrc = getProductImage(productId);
  const mediaList =
    gallery.length > 0
      ? gallery
      : [{ src: mainImageSrc, label: title, type: 'image' as const }];

  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    setActiveImgIndex(0);
    setActiveTab('specs');
  }, [productId]);

  const currentMedia = mediaList[activeImgIndex] || mediaList[0];

  const handlePrevImage = useCallback(() => {
    setActiveImgIndex((prev) => (prev === 0 ? mediaList.length - 1 : prev - 1));
  }, [mediaList.length]);

  const handleNextImage = useCallback(() => {
    setActiveImgIndex((prev) => (prev === mediaList.length - 1 ? 0 : prev + 1));
  }, [mediaList.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (isLightboxOpen) {
        if (e.key === 'ArrowLeft') handlePrevImage();
        if (e.key === 'ArrowRight') handleNextImage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, handlePrevImage, handleNextImage]);

  const relatedProducts = productMenu
    .flatMap((cat) =>
      cat.items.map((item) => ({
        ...item,
        catName: loc.categories[cat.id] || cat.name,
      }))
    )
    .filter((item) => item.id !== productId)
    .slice(0, 4)
    .map((item) => {
      const itemData = getDecProductData(item.id, currentLang);
      return {
        id: item.id,
        name: itemData.name,
        catName: item.catName,
        img: productImages[item.id] || getProductImage(item.id),
      };
    });

  const faqs = loc.productDetail.faqTemplates.map((tpl) => ({
    q: tpl.q.replace(/\{title\}/g, title),
    a: tpl.a.replace(/\{title\}/g, title),
  }));

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const supportIcons = [Globe2, Wrench, ShieldCheck];

  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-500">
            <Link to={`/${currentLang}`} className="hover:text-[#004EA2]">
              {loc.header.nav.home}
            </Link>
            <span>/</span>
            <Link to={`/${currentLang}/products`} className="hover:text-[#004EA2]">
              {loc.header.nav.products}
            </Link>
            <span>/</span>
            <span className="text-[#071426] font-semibold truncate max-w-[260px] sm:max-w-none">
              {title}
            </span>
          </div>
          <Link
            to={`/${currentLang}/products`}
            className="hidden sm:inline-flex items-center gap-1.5 text-[#004EA2] font-semibold hover:text-[#003D82]"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" /> {loc.productDetail.allEquipment}
          </Link>
        </div>
      </div>

      {/* Product Hero Split */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: High-Resolution Photography Gallery */}
          <div className="lg:col-span-6">
            <div
              onClick={() => setIsLightboxOpen(true)}
              className="relative bg-slate-100 border border-slate-200 overflow-hidden cursor-pointer group aspect-[16/10]"
            >
              <img
                src={currentMedia.src}
                alt={title}
                width={1344}
                height={756}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute bottom-3 ltr:right-3 rtl:left-3 bg-[#071426]/85 text-white px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5" /> {loc.productDetail.zoom}
              </div>
              {mediaList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevImage();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#071426]/80 hover:bg-[#071426] text-white p-2 cursor-pointer"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextImage();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#071426]/80 hover:bg-[#071426] text-white p-2 cursor-pointer"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {mediaList.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-3">
                {mediaList.map((m, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    className={`border overflow-hidden aspect-[16/10] cursor-pointer ${
                      idx === activeImgIndex
                        ? 'border-[#004EA2] ring-1 ring-[#004EA2]'
                        : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={m.src} alt={title} width={220} height={140} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Executive Product Summary */}
          <div className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-3">
              {loc.companyName}
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#071426] tracking-tight leading-tight mb-4">
              {title}
            </h1>
            {data.subtitle && (
              <p className="text-sm sm:text-base font-medium text-[#004EA2] mb-4">
                {data.subtitle}
              </p>
            )}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
              {data.description}
            </p>

            {specEntries.length > 0 && (
              <div className="grid grid-cols-2 gap-3 mb-8 p-5 bg-[#F4F7FA] border border-slate-200">
                {specEntries.slice(0, 4).map(([k, v]) => (
                  <div key={k}>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      {k}
                    </div>
                    <div className="text-sm font-bold text-[#071426] mt-0.5">{v}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setIsQuoteModalOpen(true)}
                className="inline-flex items-center gap-2 bg-[#004EA2] hover:bg-[#003D82] text-white px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors cursor-pointer"
              >
                <span>{loc.productDetail.requestQuote}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <Link
                to={`/${currentLang}/contact`}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#071426] border border-slate-300 px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors"
              >
                <span>{loc.productDetail.contactDesk}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Engineering Tabs */}
      <section className="py-16 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap border-b border-slate-200 mb-8 gap-2">
            {[
              { id: 'specs', label: loc.productDetail.tabs.specs },
              { id: 'features', label: loc.productDetail.tabs.features },
              { id: 'applications', label: loc.productDetail.tabs.applications },
              { id: 'support', label: loc.productDetail.tabs.support },
            ].map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[#004EA2] text-[#004EA2] bg-white'
                    : 'border-transparent text-slate-600 hover:text-[#071426]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-white border border-slate-200 p-7 sm:p-10">
            {activeTab === 'specs' && (
              <div>
                <h2 className="text-xl font-bold text-[#071426] mb-6">
                  {loc.productDetail.specMatrixTitle}
                </h2>
                <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                  {specEntries.map(([label, value]) => (
                    <div
                      key={label}
                      className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm"
                    >
                      <div className="font-mono text-xs uppercase tracking-wider text-slate-500 font-semibold">
                        {label}
                      </div>
                      <div className="sm:col-span-2 font-semibold text-[#071426]">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div>
                <h2 className="text-xl font-bold text-[#071426] mb-6">
                  {loc.productDetail.featuresTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 bg-[#F4F7FA] border border-slate-200"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#004EA2] shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div>
                <h2 className="text-xl font-bold text-[#071426] mb-6">
                  {loc.productDetail.appsTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {applications.map((app, i) => (
                    <div key={i} className="p-5 bg-[#F4F7FA] border border-slate-200">
                      <Layers className="w-5 h-5 text-[#004EA2] mb-3" />
                      <p className="text-sm font-semibold text-[#071426] leading-relaxed">{app}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'support' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {loc.productDetail.supportCards.map((card, i) => {
                  const Icon = supportIcons[i] || Globe2;
                  return (
                    <div key={i} className="p-6 bg-[#F4F7FA] border border-slate-200">
                      <Icon className="w-6 h-6 text-[#004EA2] mb-3" />
                      <h3 className="font-bold text-[#071426] mb-2">{card.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Technical FAQ Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-2">
            {loc.productDetail.faqEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071426] mb-8">
            {loc.productDetail.faqTitle}
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-slate-200 p-6 bg-[#F4F7FA]">
                <h3 className="text-sm sm:text-base font-bold text-[#071426] mb-2">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related DEC Equipment */}
      <section className="py-16 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[#071426]">{loc.productDetail.relatedTitle}</h2>
            <Link
              to={`/${currentLang}/products`}
              className="text-xs font-semibold text-[#004EA2] hover:text-[#003D82] inline-flex items-center gap-1"
            >
              {loc.productDetail.viewAll} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rp) => (
              <Link
                key={rp.id}
                to={`/${currentLang}/product/${rp.id}`}
                className="dec-card overflow-hidden flex flex-col group"
              >
                <div className="h-40 bg-slate-100 overflow-hidden">
                  <img
                    src={rp.img}
                    alt={rp.name}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#004EA2] mb-1 truncate">
                    {rp.catName}
                  </span>
                  <h3 className="text-sm font-bold text-[#071426] group-hover:text-[#004EA2] line-clamp-2">
                    {rp.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#071426]/95 flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-5 right-5 text-white bg-white/10 hover:bg-white/20 p-2 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={currentMedia.src}
            alt={title}
            width={1344}
            height={756}
            decoding="async"
            className="max-w-[92vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        productName={title}
      />
    </div>
  );
}
