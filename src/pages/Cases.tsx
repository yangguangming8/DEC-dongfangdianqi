import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useDecLocale } from '../locales/dec';
import {
  IMG_HERO,
  IMG_HYDRO,
  IMG_RIG,
  IMG_DONGSHU,
  IMG_GAS,
  IMG_CLEAN_COAL,
  IMG_DUYEN_HAI,
} from '../utils/productImages';

const CASE_META: Record<string, { category: string; year: string; image: string }> = {
  'port-qasim-coal-epc': { category: 'thermal-gas', year: '2018', image: IMG_CLEAN_COAL },
  'gibe-iii-hydro-station': { category: 'hydro', year: '2016', image: IMG_HYDRO },
  'duyen-hai-power-epc': { category: 'thermal-gas', year: '2015', image: IMG_DUYEN_HAI },
  'honghua-middle-east-rigs': { category: 'oil-gas', year: '2022', image: IMG_RIG },
  'dongshu-offshore-wind-blades': { category: 'materials-storage', year: '2023', image: IMG_DONGSHU },
  'uzbekistan-navoi-gas-plant': { category: 'thermal-gas', year: '2020', image: IMG_GAS },
};

export default function Cases() {
  const { lang } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const casesWithMeta = loc.casesPage.cases.map((c) => ({
    ...c,
    ...(CASE_META[c.id] || { category: 'thermal-gas', year: '2023', image: IMG_HERO }),
  }));

  const filteredCases =
    activeFilter === 'all'
      ? casesWithMeta
      : casesWithMeta.filter((c) => c.category === activeFilter);

  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <div className="relative bg-[#002F6C] text-white py-16 lg:py-24 border-b border-white/10 overflow-hidden">
        <img
          src="/images/dec/dec-clean-coal.jpg"
          alt={loc.casesPage.title}
          width={1344}
          height={756}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00204A]/52 via-[#00204A]/20 to-transparent rtl:bg-gradient-to-l" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-[2px] w-8 bg-sky-300" />
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-200 font-semibold">
              {loc.casesPage.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            {loc.casesPage.title}
          </h1>
          <p className="text-base sm:text-lg text-blue-100 max-w-3xl leading-relaxed">
            {loc.casesPage.subtitle}
          </p>
        </div>
      </div>

      <div className="py-16 lg:py-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-slate-200">
            {loc.casesPage.filters.map((f) => (
              <button
                type="button"
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-[#004EA2] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#004EA2] hover:text-[#004EA2]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCases.map((item) => (
              <div key={item.id} className="dec-card overflow-hidden flex flex-col group">
                <div className="h-64 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-3 ltr:left-3 rtl:right-3 flex gap-2 flex-wrap">
                    <span className="bg-[#002F6C]/90 text-white text-[10px] font-mono font-semibold px-2.5 py-1 uppercase tracking-wider">
                      {item.country}
                    </span>
                    <span className="bg-white/95 text-[#071426] text-[10px] font-mono font-semibold px-2.5 py-1">
                      {item.capacity}
                    </span>
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#004EA2] mb-2 uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" /> {item.region} · {item.year}
                  </div>

                  <h3 className="text-xl font-bold text-[#071426] mb-3 group-hover:text-[#004EA2] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{item.description}</p>

                  <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                    <div className="text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      {loc.casesPage.highlightsLabel}
                    </div>
                    {item.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#004EA2] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 gap-4">
                    <span>
                      {loc.casesPage.clientLabel}:{' '}
                      <strong className="text-[#071426]">{item.client}</strong>
                    </span>
                    <Link
                      to={`/${currentLang}/contact`}
                      className="text-[#004EA2] font-semibold hover:text-[#003D82] inline-flex items-center gap-1 shrink-0"
                    >
                      {loc.casesPage.inquireSimilar}{' '}
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
