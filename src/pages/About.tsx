import { Award, Globe2, CheckCircle2 } from 'lucide-react';
import { useDecLocale } from '../locales/dec';
import {
  IMG_HYDRO,
  IMG_OFFSHORE_RIG,
  IMG_DONGSHU,
} from '../utils/productImages';

const STRENGTH_IMAGES = [IMG_HYDRO, IMG_OFFSHORE_RIG, IMG_DONGSHU];

export default function About() {
  const loc = useDecLocale();

  return (
    <div className="bg-white text-slate-900 font-sans">
      {/* Executive Page Header with Real Official DEC Wind Farm Photography */}
      <div className="relative bg-[#00234D] py-16 lg:py-24 text-white border-b border-white/10 overflow-hidden">
        <img
          src="/images/dec/dec-hero-official-wind.jpg"
          alt={loc.companyName}
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00204A]/52 via-[#00204A]/20 to-transparent rtl:bg-gradient-to-l" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[2px] w-8 bg-[#38BDF8]" />
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-200 font-semibold">
                  {loc.aboutPage.eyebrow}
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-5">
                {loc.aboutPage.title}
              </h1>
              <p className="text-slate-100 text-base sm:text-lg leading-relaxed">
                {loc.aboutPage.subtitle}
              </p>
            </div>

            <div className="ltr:border-l-2 rtl:border-r-2 border-[#38BDF8] ltr:pl-6 rtl:pr-6 shrink-0">
              <div className="font-mono text-3xl sm:text-4xl font-semibold text-white">100+ GW</div>
              <div className="text-xs uppercase tracking-wider text-sky-200 mt-1">
                {loc.aboutPage.annualOutputLabel}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="border-b border-slate-200 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {loc.aboutPage.stats.map((st, idx) => (
            <div
              key={idx}
              className={idx > 0 ? 'lg:ltr:border-l lg:rtl:border-r lg:border-slate-200 lg:ltr:pl-8 lg:rtl:pr-8' : ''}
            >
              <div className="font-mono text-3xl font-bold text-[#004EA2]">{st.value}</div>
              <div className="text-xs text-slate-600 font-medium mt-1">{st.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Core Strengths with Verified Industrial Photography */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-20">
            {loc.aboutPage.strengths.map((s, idx) => (
              <div key={idx} className="dec-card overflow-hidden flex flex-col group">
                <div className="h-52 w-full bg-slate-100 overflow-hidden relative">
                  <img
                    src={STRENGTH_IMAGES[idx] || IMG_HYDRO}
                    alt={s.title}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute bottom-3 ltr:left-3 rtl:right-3 bg-white/95 text-[#004EA2] font-mono text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wider shadow-sm">
                    {s.tag}
                  </span>
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[#071426] mb-3">{s.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Group Subsidiaries Matrix */}
          <div className="mb-20">
            <div className="mb-10">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-2">
                {loc.aboutPage.networkEyebrow}
              </p>
              <h2 className="text-3xl font-bold text-[#071426]">{loc.aboutPage.networkTitle}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {loc.aboutPage.subsidiaries.map((sub, idx) => (
                <div key={idx} className="dec-card p-6">
                  <span className="text-[10px] font-mono font-semibold text-[#004EA2] uppercase tracking-widest block mb-2">
                    {sub.cat}
                  </span>
                  <h4 className="text-sm font-bold text-[#071426] mb-2">{sub.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{sub.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Banner */}
          <div className="bg-gradient-to-r from-[#002F6C] to-[#004EA2] p-8 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">{loc.aboutPage.certTitle}</h3>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-blue-100 mt-3">
                {loc.aboutPage.certItems.map((cert, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-300" /> {cert}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0 text-sky-200">
              <Award className="w-10 h-10" />
              <Globe2 className="w-10 h-10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
