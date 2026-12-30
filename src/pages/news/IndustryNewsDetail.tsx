import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import {
  findNewsBySlug,
  getNewsArticle,
  isValidNewsSector,
} from '../../data/news';
import { getDecProductData } from '../../data/decProductsData';
import { getProductImage } from '../../utils/productImages';
import { useDecLocale } from '../../locales/dec';

export default function IndustryNewsDetail() {
  const { lang, sector, slug, id } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();

  const targetSlug = slug || id || '';
  const article =
    isValidNewsSector(sector) && targetSlug
      ? getNewsArticle(sector, targetSlug, currentLang)
      : findNewsBySlug(targetSlug, currentLang);

  if (!article) {
    return (
      <div className="bg-white min-h-[60vh] flex flex-col items-center justify-center text-center px-4 text-[#071426] font-sans">
        <h1 className="text-3xl font-bold mb-4">{loc.newsPage.notFound}</h1>
        <Link
          to={`/${currentLang}/news`}
          className="text-[#004EA2] font-semibold hover:underline"
        >
          {loc.newsPage.backToNews}
        </Link>
      </div>
    );
  }

  const sectorLabel = loc.categories[article.sector] || article.sector;
  const relatedEquipment = (article.relatedProducts || []).map((prodId) => ({
    id: prodId,
    data: getDecProductData(prodId, currentLang),
    image: getProductImage(prodId),
  }));

  return (
    <div className="bg-[#F4F7FA] text-slate-900 font-sans min-h-screen py-10 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Structured Breadcrumb Trail */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6"
        >
          <Link to={`/${currentLang}`} className="hover:text-[#004EA2]">
            {loc.header.nav.home}
          </Link>
          <span>/</span>
          <Link to={`/${currentLang}/news`} className="hover:text-[#004EA2]">
            {loc.header.nav.news}
          </Link>
          <span>/</span>
          <Link
            to={`/${currentLang}/news/${article.sector}`}
            className="text-[#004EA2] font-semibold hover:underline"
          >
            {sectorLabel}
          </Link>
        </nav>

        <article className="bg-white border border-slate-200 overflow-hidden shadow-[0_8px_30px_rgba(7,20,38,0.04)]">
          {/* Article Hero Photo */}
          {article.image && (
            <img
              src={article.image}
              alt={article.title}
              width={1344}
              height={756}
              decoding="async"
              fetchPriority="high"
              className="w-full h-72 sm:h-[400px] object-cover"
            />
          )}

          <div className="p-7 sm:p-10 lg:p-12">
            {/* Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-500 mb-5 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#004EA2]" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {article.readTime}
                </span>
                <span className="text-slate-600 font-sans font-medium">{article.author}</span>
              </div>
              <Link
                to={`/${currentLang}/news/${article.sector}`}
                className="text-[#004EA2] hover:underline font-semibold uppercase tracking-wider"
              >
                {sectorLabel}
              </Link>
            </div>

            {/* H1 Headline */}
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#071426] mb-5 leading-tight tracking-tight">
              {article.title}
            </h1>

            {/* Standards Badges */}
            {article.standards?.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-7">
                <ShieldCheck className="w-4 h-4 text-[#004EA2]" />
                {article.standards.map((std) => (
                  <span
                    key={std}
                    className="px-2.5 py-0.5 text-xs font-mono bg-[#F4F7FA] text-[#004EA2] border border-slate-200 font-medium"
                  >
                    {std}
                  </span>
                ))}
              </div>
            )}

            {/* GEO Executive Summary / Direct Answer Box (40-60 Words for AI Overview & Featured Snippet) */}
            {article.keyTakeaways && (
              <section className="bg-[#F4F7FA] ltr:border-l-4 rtl:border-r-4 border-[#004EA2] p-6 mb-8">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#004EA2] font-bold mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>KEY ENGINEERING TAKEAWAY</span>
                </div>
                <p className="text-sm sm:text-base text-[#071426] font-medium leading-relaxed">
                  {article.keyTakeaways}
                </p>
              </section>
            )}

            {/* Lead Summary */}
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              {article.summary}
            </p>

            {/* Structured Engineering Sections */}
            <div className="space-y-8 mb-10">
              {article.sections.map((sec, idx) => (
                <section key={idx}>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#071426] mb-3 tracking-tight">
                    {sec.heading}
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base">{sec.body}</p>
                </section>
              ))}
            </div>

            {/* Technical Benchmark Comparison Table (High Information Gain for SEO & GEO) */}
            {article.comparisonTable && (
              <section className="mb-10">
                <h2 className="text-lg sm:text-xl font-bold text-[#071426] mb-4">
                  {article.comparisonTable.caption}
                </h2>
                <div className="overflow-x-auto border border-slate-200">
                  <table className="w-full text-sm text-start border-collapse">
                    <thead>
                      <tr className="bg-[#002F6C] text-white">
                        {article.comparisonTable.headers.map((header, i) => (
                          <th
                            key={i}
                            className="px-4 py-3 font-semibold text-xs uppercase tracking-wider text-start"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#F4F7FA]/70'}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0
                                  ? 'font-semibold text-[#071426]'
                                  : cIdx === 1
                                    ? 'font-medium text-[#004EA2]'
                                    : 'text-slate-600'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Procurement & Engineering FAQ Section (Synced with FAQPage JSON-LD) */}
            {article.faqs?.length > 0 && (
              <section className="mb-10 pt-8 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-5">
                  <HelpCircle className="w-5 h-5 text-[#004EA2]" />
                  <h2 className="text-xl font-bold text-[#071426]">
                    {loc.productDetail.faqTitle}
                  </h2>
                </div>
                <div className="space-y-4">
                  {article.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="bg-[#F4F7FA] border border-slate-200 p-5"
                    >
                      <h3 className="text-base font-bold text-[#071426] mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Related DEC Equipment Topic-Cluster Internal Links */}
            {relatedEquipment.length > 0 && (
              <section className="pt-8 border-t border-slate-200 mb-10">
                <h2 className="text-xl font-bold text-[#071426] mb-5">
                  {loc.productDetail.relatedTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {relatedEquipment.map((item) => (
                    <Link
                      key={item.id}
                      to={`/${currentLang}/product/${item.id}`}
                      className="dec-card overflow-hidden group flex flex-col"
                    >
                      <div className="h-36 bg-slate-100 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.data.name}
                          width={1344}
                          height={756}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                        <h3 className="text-sm font-bold text-[#071426] group-hover:text-[#004EA2] transition-colors line-clamp-2 mb-2">
                          {item.data.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#004EA2]">
                          {loc.home.detailsLabel}
                          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Commercial RFQ Conversion Bar */}
            <div className="bg-[#002F6C] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-sky-300 mb-1">
                  {loc.companyName}
                </p>
                <p className="text-lg font-bold">{loc.home.ctaQuote}</p>
              </div>
              <Link
                to={`/${currentLang}/contact`}
                className="inline-flex items-center justify-center gap-2 bg-white text-[#004EA2] hover:bg-blue-50 px-6 py-3 text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
              >
                <span>{loc.header.requestQuotation}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </article>

        <div className="mt-8">
          <Link
            to={`/${currentLang}/news/${article.sector}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#004EA2] hover:text-[#003D82] uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {loc.newsPage.backToNews}
          </Link>
        </div>
      </div>
    </div>
  );
}
