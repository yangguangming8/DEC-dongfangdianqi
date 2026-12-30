import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import newsList from '../../data/industry-news.json';
import { useDecLocale } from '../../locales/dec';

export default function IndustryNewsDetail() {
  const { lang, id } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();
  const baseArticle = newsList.find((n) => n.id === id);

  if (!baseArticle) {
    return (
      <div className="bg-white min-h-[60vh] flex flex-col items-center justify-center text-center px-4 text-[#071426] font-sans">
        <h1 className="text-3xl font-bold mb-4">{loc.newsPage.notFound}</h1>
        <Link
          to={`/${currentLang}/news/industry`}
          className="text-[#004EA2] font-semibold hover:underline"
        >
          {loc.newsPage.backToNews}
        </Link>
      </div>
    );
  }

  const tr = loc.newsPage.articles.find((a) => a.id === baseArticle.id);
  const article = {
    ...baseArticle,
    title: tr?.title || baseArticle.title,
    summary: tr?.summary || baseArticle.summary,
    content: tr?.content || baseArticle.content,
    category: tr?.category || baseArticle.category,
  };

  return (
    <div className="bg-[#F4F7FA] text-slate-900 font-sans min-h-screen py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to={`/${currentLang}/news/industry`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#004EA2] hover:text-[#003D82] mb-6 uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          {loc.newsPage.backToNews}
        </Link>

        <article className="bg-white border border-slate-200 overflow-hidden">
          {article.image && (
            <img
              src={article.image}
              alt={article.title}
              width={1344}
              height={756}
              decoding="async"
              fetchPriority="high"
              className="w-full h-72 sm:h-96 object-cover"
            />
          )}
          <div className="p-8 md:p-12">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-5 pb-4 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#004EA2]" />
                {article.date}
              </span>
              <span className="text-[#004EA2] font-semibold uppercase tracking-wider">
                {article.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#071426] mb-6 leading-tight">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg font-medium text-slate-700 leading-relaxed mb-6">
              {article.summary}
            </p>

            <div className="text-slate-600 leading-relaxed space-y-5 text-base">
              {article.content.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
