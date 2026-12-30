import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getProductImage } from '../utils/productImages';
import { productMenu } from '../data/productMenu';
import { getDecProductData } from '../data/decProductsData';
import { useDecLocale } from '../locales/dec';

export default function Products() {
  const { lang } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();

  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      {/* Executive Page Header — Official Dongfang Blue + Real Equipment Photography */}
      <div className="relative bg-[#002F6C] text-white py-16 lg:py-24 border-b border-white/10 overflow-hidden">
        <img
          src="/images/dec/dec-hydro-1000mw.jpg"
          alt={loc.productsPage.title}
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
              {loc.productsPage.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {loc.productsPage.title}
          </h1>
          <p className="text-base sm:text-lg text-blue-100 max-w-3xl leading-relaxed">
            {loc.productsPage.subtitle}
          </p>
        </div>
      </div>

      <div className="py-16 lg:py-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {productMenu.map((cat, catIdx) => (
            <section key={cat.id}>
              <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-slate-200">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-semibold text-[#004EA2]">
                    {String(catIdx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-2xl font-bold text-[#071426]">
                    {loc.categories[cat.id] || cat.name}
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  {cat.items.length} {loc.productsPage.solutionsUnit}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {cat.items.map((item) => {
                  const pData = getDecProductData(item.id, currentLang);
                  const imgSrc = getProductImage(item.id);

                  return (
                    <Link
                      to={`/${currentLang}/product/${item.id}`}
                      key={item.id}
                      className="dec-card overflow-hidden group flex flex-col"
                    >
                      <div className="h-52 w-full overflow-hidden bg-slate-100 relative">
                        <img
                          src={imgSrc}
                          alt={pData.name}
                          width={1344}
                          height={756}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-base font-bold text-[#071426] mb-2 group-hover:text-[#004EA2] transition-colors">
                          {pData.name}
                        </h3>

                        {item.models && item.models.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {item.models.map((m) => (
                              <span
                                key={m}
                                className="text-[10px] font-mono font-medium px-2 py-0.5 bg-[#F4F7FA] text-slate-700 border border-slate-200"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        )}

                        <p className="text-slate-600 text-xs leading-relaxed mb-6 line-clamp-2 flex-1">
                          {pData.description}
                        </p>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#004EA2]">
                          <span>{loc.productsPage.viewSpecs}</span>
                          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
