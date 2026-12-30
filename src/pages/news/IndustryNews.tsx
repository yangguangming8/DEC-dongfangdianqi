import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Layers } from 'lucide-react';
import {
  NEWS_SECTOR_IDS,
  SECTOR_HERO_IMAGES,
  getAllNewsArticles,
  getNewsBySector,
  isValidNewsSector,
  type NewsSectorId,
} from '../../data/news';
import { useDecLocale } from '../../locales/dec';
import { cn } from '../../utils/cn';

export default function IndustryNews() {
  const { lang, sector } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();

  const activeSector: NewsSectorId | null = isValidNewsSector(sector) ? sector : null;
  const articles = activeSector
    ? getNewsBySector(activeSector, currentLang)
    : getAllNewsArticles(currentLang);

  const heroImage = activeSector
    ? SECTOR_HERO_IMAGES[activeSector]
    : '/images/dec/dec-hero-official-wind.jpg';

  const pageTitle = activeSector
    ? `${loc.categories[activeSector] || activeSector} — ${loc.newsPage.title}`
    : loc.newsPage.title;

  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      {/* Editorial Sector Header */}
      <div className="relative bg-[#002F6C] text-white py-16 lg:py-24 border-b border-white/10 overflow-hidden">
        <img
          src={heroImage}
          alt={pageTitle}
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00204A]/56 via-[#00204A]/24 to-transparent rtl:bg-gradient-to-l" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-[2px] w-8 bg-sky-300" />
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-sky-200 font-semibold">
              {loc.newsPage.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight max-w-4xl">
            {pageTitle}
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-3xl leading-relaxed">
            {loc.newsPage.subtitle}
          </p>
        </div>
      </div>

      {/* 6-Sector Subdirectory Crawl Navigation Bar (Topic Cluster Internal Linking) */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 overflow-x-auto">
          <Link
            to={`/${currentLang}/news`}
            className={cn(
              'inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold shrink-0 border transition-colors',
              !activeSector
                ? 'bg-[#004EA2] text-white border-[#004EA2]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#004EA2] hover:text-[#004EA2]'
            )}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{loc.home.allDivisions}</span>
          </Link>

          {NEWS_SECTOR_IDS.map((secId) => {
            const isSelected = activeSector === secId;
            return (
              <Link
                key={secId}
                to={`/${currentLang}/news/${secId}`}
                className={cn(
                  'px-3.5 py-2 text-xs font-semibold shrink-0 border transition-colors',
                  isSelected
                    ? 'bg-[#004EA2] text-white border-[#004EA2]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#004EA2] hover:text-[#004EA2]'
                )}
              >
                {loc.categories[secId] || secId}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Article Listing */}
      <div className="py-14 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {articles.map((news) => {
            const sectorLabel = loc.categories[news.sector] || news.sector;
            const articleUrl = `/${currentLang}/news/${news.sector}/${news.slug}`;
            return (
              <article
                key={`${news.sector}-${news.slug}`}
                className="dec-card overflow-hidden grid grid-cols-1 md:grid-cols-12 group"
              >
                <Link
                  to={articleUrl}
                  className="md:col-span-5 bg-slate-100 overflow-hidden block"
                >
                  <img
                    src={news.image}
                    alt={news.title}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-60 md:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </Link>
                <div className="md:col-span-7 p-7 lg:p-8 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#004EA2]" />
                          {news.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {news.readTime}
                        </span>
                      </div>
                      <Link
                        to={`/${currentLang}/news/${news.sector}`}
                        className="text-[#004EA2] hover:underline font-semibold uppercase tracking-wider"
                      >
                        {sectorLabel}
                      </Link>
                    </div>

                    <h2 className="text-xl lg:text-2xl font-bold text-[#071426] mb-3 group-hover:text-[#004EA2] transition-colors leading-snug">
                      <Link to={articleUrl}>{news.title}</Link>
                    </h2>

                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {news.summary}
                    </p>

                    {news.standards?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {news.standards.slice(0, 4).map((std) => (
                          <span
                            key={std}
                            className="px-2 py-0.5 text-[11px] font-mono bg-[#F4F7FA] text-[#004EA2] border border-slate-200"
                          >
                            {std}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">{news.author}</span>
                    <Link
                      to={articleUrl}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#004EA2] hover:text-[#003D82] text-xs uppercase tracking-wider"
                    >
                      <span>{loc.newsPage.readFull}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
