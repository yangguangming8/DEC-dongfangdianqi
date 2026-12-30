import { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import { useDecLocale } from '../locales/dec';
import {
  IMG_HERO,
  IMG_HYDRO,
  IMG_RIG,
  IMG_DONGSHU,
  IMG_GAS,
  IMG_HYDROGEN,
} from '../utils/productImages';

const GALLERY_IMAGES = [IMG_HYDRO, IMG_HERO, IMG_RIG, IMG_DONGSHU, IMG_GAS, IMG_HYDROGEN];

export default function Gallery() {
  const loc = useDecLocale();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const items = loc.galleryPage.items.map((item, idx) => ({
    ...item,
    image: GALLERY_IMAGES[idx] || IMG_HERO,
  }));

  const selectedImg = selectedIdx !== null ? items[selectedIdx] : null;

  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <div className="relative bg-[#002F6C] text-white py-16 lg:py-24 border-b border-white/10 overflow-hidden">
        <img
          src="/images/dec/dec-gas-turbine.jpg"
          alt={loc.galleryPage.title}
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
              {loc.galleryPage.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            {loc.galleryPage.title}
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-3xl leading-relaxed">
            {loc.galleryPage.subtitle}
          </p>
        </div>
      </div>

      <div className="py-16 lg:py-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {items.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setSelectedIdx(idx)}
                className="dec-card overflow-hidden cursor-pointer group flex flex-col"
              >
                <div className="h-60 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#002F6C]/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ZoomIn className="w-7 h-7 text-white" />
                  </div>
                  <span className="absolute bottom-3 ltr:left-3 rtl:right-3 bg-white/95 text-[#071426] text-[10px] font-mono font-semibold px-2.5 py-1 uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <h3 className="font-bold text-[#071426] text-base mb-2 group-hover:text-[#004EA2] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedImg && (
        <div
          className="fixed inset-0 z-50 bg-[#071426]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="max-w-5xl w-full bg-white overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="absolute top-4 right-4 z-10 bg-[#071426]/80 hover:bg-[#071426] text-white p-2 cursor-pointer transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImg.image}
              alt={selectedImg.title}
              width={1344}
              height={756}
              decoding="async"
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6 border-t border-slate-200">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#004EA2] font-semibold">
                {selectedImg.category}
              </span>
              <h3 className="text-lg font-bold text-[#071426] mt-1">{selectedImg.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{selectedImg.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
