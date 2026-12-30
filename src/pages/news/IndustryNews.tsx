import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import newsList from '../../data/industry-news.json';
import { useDecLocale } from '../../locales/dec';

export default function IndustryNews() {
  const { lang } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();

  const sortedNews = [...newsList]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((base) => {
      const tr = loc.newsPage.articles.find((a) => a.id === base.id);
      return {
        ...base,
        title: tr?.title || base.title,
        summary: tr?.summary || base.summary,
        category: tr?.category || base.category,
      };
    });

  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      <div className="relative bg-[#002F6C] text-white py-16 lg:py-24 border-b border-white/10 overflow-hidden">
        <img
          src="/images/dec/dec-hero-official-wind.jpg"
          alt={loc.newsPage.title}
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00204A]/52 via-[#00204A]/20 to-transparent rtl:bg-gradient-to-l" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-[2px] w-8 bg-sky-300" />
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-200 font-semibold">
              {loc.newsPage.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            {loc.newsPage.title}
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-3xl leading-relaxed">
            {loc.newsPage.subtitle}
          </p>
        </div>
      </div>

      <div className="py-16 lg:py-24 bg-[#F4F7FA]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {sortedNews.map((news) => (
            <article
              key={news.id}
              className="dec-card overflow-hidden grid grid-cols-1 md:grid-cols-12 group"
            >
              <div className="md:col-span-4 bg-slate-100 overflow-hidden">
                <img
                  src={news.image}
                  alt={news.title}
                  width={1344}
                  height={756}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-56 md:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="md:col-span-8 p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#004EA2]" />
                      {news.date}
                    </span>
                    <span className="text-[#004EA2] font-semibold uppercase tracking-wider">
                      {news.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#071426] mb-3 group-hover:text-[#004EA2] transition-colors">
                    <Link to={`/${currentLang}/news/industry/${news.id}`}>{news.title}</Link>
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">{news.summary}</p>
                </div>
                <Link
                  to={`/${currentLang}/news/industry/${news.id}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#004EA2] hover:text-[#003D82] text-xs uppercase tracking-wider"
                >
                  <span>{loc.newsPage.readFull}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
