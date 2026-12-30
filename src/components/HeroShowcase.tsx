import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import HeroWebGLCanvas, { type HeroSceneId } from './HeroWebGLCanvas';

export interface HeroSceneItem {
  tag: string;
  metric: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLink: string;
}

interface HeroShowcaseProps {
  scenes: HeroSceneItem[];
  kpis: { value: string; label: string }[];
  ctaQuoteLabel: string;
  ctaCatalogLabel: string;
  quoteLink: string;
}

const SLIDE_DURATION_MS = 6000;
const SCENE_IDS: HeroSceneId[] = [
  'wind',
  'hydro',
  'solar',
  'oilgas',
  'materials',
  'hydrogen',
  'epc',
];

const FALLBACK_TAGS: Record<HeroSceneId, string> = {
  wind: 'Wind Power',
  hydro: '1000MW Hydro',
  solar: 'Solar PV & CSP',
  oilgas: 'Honghua Oil & Gas',
  materials: 'Dongshu New Materials',
  hydrogen: 'Hydrogen & Storage',
  epc: 'DEC Global EPC',
};

export default function HeroShowcase({
  scenes,
  kpis,
  ctaQuoteLabel,
  ctaCatalogLabel,
  quoteLink,
}: HeroShowcaseProps) {
  const { lang } = useParams();
  const isRtl = lang === 'ar' || lang === 'ur';
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideDefs = SCENE_IDS.map((id, idx) => ({
    id,
    tag: scenes[idx]?.tag || FALLBACK_TAGS[id],
    metric: scenes[idx]?.metric || '',
    eyebrow: scenes[idx]?.eyebrow || '',
    title: scenes[idx]?.title || '',
    subtitle: scenes[idx]?.subtitle || '',
    ctaLink: scenes[idx]?.ctaLink || `/${lang || 'en'}/products`,
  }));

  const currentSlide = slideDefs[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideDefs.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, slideDefs.length]);

  return (
    <section
      className="relative bg-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Bleed Sunlit 4K Cinema-Motion Hero Stage */}
      <div className="relative min-h-[560px] lg:min-h-[620px] flex flex-col justify-center bg-[#003570] text-white overflow-hidden">
        {/* Live 4K WebGL Optical-Motion Photography Canvas */}
        <HeroWebGLCanvas activeScene={currentSlide.id} isRtl={isRtl} />

        {/* Light Editorial Dongfang Blue Scrim (Preserves Full Vivid Clarity of Real DEC Photography) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#00234D]/66 via-[#00336E]/26 to-transparent rtl:bg-gradient-to-l pointer-events-none z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#00234D]/24 via-transparent to-transparent pointer-events-none z-[1]" />

        {/* Synchronized Per-Industry Headline & CTA Content */}
        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 lg:pt-24 lg:pb-12">
            <div key={currentSlide.id} className="max-w-2xl animate-hero-copy">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-[2px] w-10 bg-[#38BDF8]" />
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-200 font-semibold">
                  {currentSlide.eyebrow}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-white mb-6 drop-shadow-[0_2px_12px_rgba(0,25,60,0.32)]">
                {currentSlide.title}
              </h1>

              <p className="text-base sm:text-lg text-white/92 leading-relaxed max-w-xl mb-9 font-normal drop-shadow-[0_1px_6px_rgba(0,20,50,0.28)]">
                {currentSlide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to={quoteLink}
                  className="inline-flex items-center gap-2.5 bg-[#004EA2] hover:bg-[#003D82] text-white px-7 py-4 text-sm font-semibold tracking-wide shadow-lg shadow-[#00234D]/25 transition-colors"
                >
                  <span>{ctaQuoteLabel}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>

                <Link
                  to={currentSlide.ctaLink}
                  className="inline-flex items-center gap-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/45 px-7 py-4 text-sm font-semibold tracking-wide backdrop-blur-md transition-colors"
                >
                  <span>{ctaCatalogLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Glass Multi-Industry Scene Switcher (Expands active industry name cleanly) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 flex justify-end">
          <div className="inline-flex items-center gap-1 bg-[#00234D]/68 backdrop-blur-md border border-white/20 p-1 max-w-full overflow-x-auto">
            {slideDefs.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  title={slide.tag}
                  aria-label={slide.tag}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative px-3 py-2 text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                    isActive
                      ? 'bg-white text-[#004EA2] shadow-sm px-4'
                      : 'text-white/80 hover:text-white hover:bg-white/12'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-80">0{idx + 1}</span>
                  {isActive && (
                    <span className="max-w-[180px] sm:max-w-[240px] truncate">{slide.tag}</span>
                  )}
                  {isActive && !isPaused && (
                    <span
                      key={`prog-${activeIndex}`}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#004EA2] animate-slide-progress"
                      style={{ animationDuration: `${SLIDE_DURATION_MS}ms` }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Crisp Elevated Architectural White KPI Strip (Pure Dongfang VI) */}
      <div className="bg-white border-b border-slate-200 shadow-[0_8px_30px_rgba(7,20,38,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {kpis.map((kpi, idx) => (
            <div
              key={idx}
              className={
                idx > 0
                  ? 'lg:ltr:border-l lg:rtl:border-r lg:border-slate-200 lg:ltr:pl-8 lg:rtl:pr-8'
                  : ''
              }
            >
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#004EA2] tracking-tight">
                {kpi.value}
              </div>
              <div className="text-xs text-slate-600 mt-1 font-medium">{kpi.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
