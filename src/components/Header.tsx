import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, Mail, ArrowUpRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '../utils/cn';
import { productMenu } from '../data/productMenu';
import { NEWS_SECTOR_IDS } from '../data/news';
import { getDecProductData } from '../data/decProductsData';
import { LANGUAGES } from '../locales';
import { useDecLocale } from '../locales/dec';

export default function Header() {
  const { lang } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: loc.header.nav.home, path: `/${currentLang}` },
    { name: loc.header.nav.about, path: `/${currentLang}/about` },
    { name: loc.header.nav.products, path: `/${currentLang}/products` },
    { name: loc.header.nav.cases, path: `/${currentLang}/cases` },
    { name: loc.header.nav.news, path: `/${currentLang}/news` },
    { name: loc.header.nav.gallery, path: `/${currentLang}/gallery` },
    { name: loc.header.nav.contact, path: `/${currentLang}/contact` },
  ];

  const changeLanguage = (newLang: string) => {
    setIsLangOpen(false);
    if (newLang === currentLang) return;
    const newPath = location.pathname.replace(`/${currentLang}`, `/${newLang}`);
    navigate(newPath);
  };

  return (
    <div className="w-full flex flex-col font-sans sticky top-0 z-40">
      {/* Executive Corporate Utility Bar — Official Dongfang Corporate Blue */}
      <div className="bg-[#002F6C] text-blue-100 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex justify-between items-center text-[11px] tracking-wide">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-white tracking-wider uppercase truncate max-w-[240px] sm:max-w-none">
              {loc.companyName}
            </span>
            <span className="hidden md:inline text-blue-300/60">|</span>
            <span className="hidden md:inline text-blue-100/80 font-mono" dir="ltr">
              HKEX: 1072 · SSE: 600875
            </span>
            <span className="hidden lg:inline text-blue-300/60">|</span>
            <a
              href="mailto:info@dec-electric.com"
              className="hidden lg:inline-flex items-center gap-1.5 text-blue-100 hover:text-white transition-colors"
              dir="ltr"
            >
              <Mail className="w-3 h-3 text-sky-300" />
              info@dec-electric.com
            </a>
          </div>

          <div className="flex items-center gap-4">
            {/* 11-Language Selector */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setIsLangOpen((prev) => !prev)}
                className="flex items-center gap-1.5 py-1 text-slate-200 hover:text-white font-medium transition-colors cursor-pointer"
                aria-expanded={isLangOpen}
              >
                <Globe className="w-3.5 h-3.5 text-[#0095D9]" />
                <span>{LANGUAGES.find((l) => l.code === currentLang)?.label || 'English'}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isLangOpen && (
                <div className="absolute top-full ltr:right-0 rtl:left-0 mt-1.5 w-52 bg-white border border-slate-200 shadow-xl py-1.5 z-50 text-slate-800">
                  <div className="px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-400 border-b border-slate-100">
                    {loc.header.globalEdition}
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {LANGUAGES.map((l) => (
                      <button
                        type="button"
                        key={l.code}
                        onClick={() => changeLanguage(l.code)}
                        className={cn(
                          'flex items-center justify-between w-full text-start px-3.5 py-2 text-xs hover:bg-[#F4F7FA] hover:text-[#004EA2] transition-colors cursor-pointer',
                          l.code === currentLang && 'bg-[#F4F7FA] font-semibold text-[#004EA2]'
                        )}
                      >
                        <span>{l.label}</span>
                        <span className="text-[10px] font-mono uppercase text-slate-400">{l.code}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to={`/${currentLang}/contact`}
              className="hidden sm:inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors ltr:border-l rtl:border-r border-white/15 ltr:pl-4 rtl:pr-4"
            >
              <span>{loc.header.epcDesk}</span>
              <ArrowUpRight className="w-3 h-3 text-[#0095D9]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Architectural Navigation Bar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_2px_rgba(7,20,38,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          {/* Corporate Wordmark */}
          <Link to={`/${currentLang}`} className="flex items-center gap-3.5 group shrink-0">
            <div className="w-11 h-11 bg-[#004EA2] text-white flex items-center justify-center font-extrabold text-lg tracking-tight group-hover:bg-[#003D82] transition-colors">
              DEC
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base sm:text-lg tracking-tight text-[#071426] leading-none">
                {loc.brandTitle}
              </span>
              <span className="text-[10px] tracking-[0.12em] text-slate-500 font-semibold uppercase mt-1">
                {loc.brandSubtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold text-slate-700 whitespace-nowrap">
            <Link
              to={`/${currentLang}`}
              className={cn(
                'py-7 border-b-2 border-transparent hover:text-[#004EA2] transition-colors',
                location.pathname === `/${currentLang}` && 'text-[#004EA2] border-[#004EA2]'
              )}
            >
              {loc.header.nav.home}
            </Link>

            <Link
              to={`/${currentLang}/about`}
              className={cn(
                'py-7 border-b-2 border-transparent hover:text-[#004EA2] transition-colors',
                location.pathname === `/${currentLang}/about` && 'text-[#004EA2] border-[#004EA2]'
              )}
            >
              {loc.header.nav.about}
            </Link>

            {/* Enterprise Mega Menu */}
            <div className="group relative">
              <Link
                to={`/${currentLang}/products`}
                className={cn(
                  'flex items-center gap-1 py-7 border-b-2 border-transparent hover:text-[#004EA2] transition-colors',
                  location.pathname.startsWith(`/${currentLang}/product`) && 'text-[#004EA2] border-[#004EA2]'
                )}
              >
                <span>{loc.header.nav.products}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 transition-transform group-hover:rotate-180 group-hover:text-[#004EA2]" />
              </Link>

              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[820px] pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-white border border-slate-200 shadow-2xl p-7">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-widest text-[#004EA2] font-semibold">
                        {loc.header.megaEyebrow}
                      </p>
                      <p className="text-sm font-bold text-[#071426]">{loc.header.megaTitle}</p>
                    </div>
                    <Link
                      to={`/${currentLang}/products`}
                      className="text-xs font-semibold text-[#004EA2] hover:text-[#003D82] inline-flex items-center gap-1"
                    >
                      {loc.header.viewAllEquipment} <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                    {productMenu.map((cat) => (
                      <div key={cat.id} className="space-y-2">
                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#071426] pb-1.5 border-b border-slate-100">
                          {loc.categories[cat.id] || cat.name}
                        </h4>
                        <ul className="space-y-1">
                          {cat.items.map((item) => {
                            const pData = getDecProductData(item.id, currentLang);
                            return (
                              <li key={item.id}>
                                <Link
                                  to={`/${currentLang}/product/${item.id}`}
                                  className="text-xs text-slate-600 hover:text-[#004EA2] hover:bg-[#F4F7FA] px-2 py-1.5 block transition-colors truncate"
                                >
                                  {pData.name}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              to={`/${currentLang}/cases`}
              className={cn(
                'py-7 border-b-2 border-transparent hover:text-[#004EA2] transition-colors',
                location.pathname === `/${currentLang}/cases` && 'text-[#004EA2] border-[#004EA2]'
              )}
            >
              {loc.header.nav.cases}
            </Link>

            {/* 6-Sector Industry News Dropdown */}
            <div className="group relative">
              <Link
                to={`/${currentLang}/news`}
                className={cn(
                  'flex items-center gap-1 py-7 border-b-2 border-transparent hover:text-[#004EA2] transition-colors',
                  location.pathname.startsWith(`/${currentLang}/news`) && 'text-[#004EA2] border-[#004EA2]'
                )}
              >
                <span>{loc.header.nav.news}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 transition-transform group-hover:rotate-180 group-hover:text-[#004EA2]" />
              </Link>

              <div className="absolute top-full ltr:left-0 rtl:right-0 w-72 pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-white border border-slate-200 shadow-2xl py-2">
                  <Link
                    to={`/${currentLang}/news`}
                    className="block px-4 py-2.5 text-xs font-bold text-[#004EA2] border-b border-slate-100 hover:bg-[#F4F7FA]"
                  >
                    {loc.newsPage.title}
                  </Link>
                  {NEWS_SECTOR_IDS.map((secId) => (
                    <Link
                      key={secId}
                      to={`/${currentLang}/news/${secId}`}
                      className="block px-4 py-2.5 text-xs text-slate-700 hover:text-[#004EA2] hover:bg-[#F4F7FA] transition-colors"
                    >
                      {loc.categories[secId] || secId}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to={`/${currentLang}/gallery`}
              className={cn(
                'py-7 border-b-2 border-transparent hover:text-[#004EA2] transition-colors',
                location.pathname === `/${currentLang}/gallery` && 'text-[#004EA2] border-[#004EA2]'
              )}
            >
              {loc.header.nav.gallery}
            </Link>

            <Link
              to={`/${currentLang}/contact`}
              className={cn(
                'py-7 border-b-2 border-transparent hover:text-[#004EA2] transition-colors',
                location.pathname === `/${currentLang}/contact` && 'text-[#004EA2] border-[#004EA2]'
              )}
            >
              {loc.header.nav.contact}
            </Link>
          </nav>

          {/* Primary Executive CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={`/${currentLang}/contact`}
              className="hidden sm:inline-flex items-center gap-2 bg-[#004EA2] hover:bg-[#003D82] text-white px-4 xl:px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
            >
              <span>{loc.header.requestQuotation}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-slate-700 hover:text-[#004EA2] p-2 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl p-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={cn(
                'block px-4 py-3 text-sm font-semibold transition-colors',
                location.pathname === link.path
                  ? 'bg-[#F4F7FA] text-[#004EA2] ltr:border-l-2 rtl:border-r-2 border-[#004EA2]'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-100">
            <Link
              to={`/${currentLang}/contact`}
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center bg-[#004EA2] text-white py-3 font-semibold text-xs uppercase tracking-wider"
            >
              {loc.header.requestQuotation}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
