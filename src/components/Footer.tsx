import { Link, useParams } from 'react-router-dom';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { useDecLocale } from '../locales/dec';

export default function Footer() {
  const { lang } = useParams();
  const currentLang = lang || 'en';
  const loc = useDecLocale();

  return (
    <footer className="bg-[#002F6C] text-blue-100/85 font-sans border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Corporate Brand Summary */}
          <div className="md:col-span-4">
            <Link to={`/${currentLang}`} className="inline-flex items-center gap-3.5 mb-6 group">
              <div className="w-10 h-10 bg-[#004EA2] text-white flex items-center justify-center font-extrabold text-base tracking-tight">
                DEC
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-base tracking-tight leading-none">
                  {loc.brandTitle}
                </span>
                <span className="text-slate-400 text-[10px] tracking-[0.12em] font-semibold uppercase mt-1">
                  {loc.companyName}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">{loc.footer.tagline}</p>
            <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-4 text-[11px] font-mono text-slate-400" dir="ltr">
              <span>HKEX: 1072</span>
              <span className="text-slate-600">·</span>
              <span>SSE: 600875</span>
              <span className="text-slate-600">·</span>
              <span>EST. 1958</span>
            </div>
          </div>

          {/* Core Divisions */}
          <div className="md:col-span-3">
            <h3 className="text-white font-semibold mb-5 text-xs uppercase tracking-[0.12em]">
              {loc.footer.coreDivisions}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link to={`/${currentLang}/product/hydro-turbines`} className="hover:text-white transition-colors">
                  {loc.footer.divLinks.hydroWind}
                </Link>
              </li>
              <li>
                <Link to={`/${currentLang}/product/gas-turbines`} className="hover:text-white transition-colors">
                  {loc.footer.divLinks.gasTurbines}
                </Link>
              </li>
              <li>
                <Link to={`/${currentLang}/product/land-drilling-rigs`} className="hover:text-white transition-colors">
                  {loc.footer.divLinks.honghuaRigs}
                </Link>
              </li>
              <li>
                <Link to={`/${currentLang}/product/wind-blade-resins`} className="hover:text-white transition-colors">
                  {loc.footer.divLinks.dongshuMaterials}
                </Link>
              </li>
              <li>
                <Link to={`/${currentLang}/product/hydrogen-fuel-cells`} className="hover:text-white transition-colors">
                  {loc.footer.divLinks.hydrogenBess}
                </Link>
              </li>
            </ul>
          </div>

          {/* Enterprise Links */}
          <div className="md:col-span-2">
            <h3 className="text-white font-semibold mb-5 text-xs uppercase tracking-[0.12em]">
              {loc.footer.enterprise}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link to={`/${currentLang}/about`} className="hover:text-white transition-colors">
                  {loc.footer.entLinks.subsidiaries}
                </Link>
              </li>
              <li>
                <Link to={`/${currentLang}/cases`} className="hover:text-white transition-colors">
                  {loc.footer.entLinks.cases}
                </Link>
              </li>
              <li>
                <Link to={`/${currentLang}/gallery`} className="hover:text-white transition-colors">
                  {loc.footer.entLinks.gallery}
                </Link>
              </li>
              <li>
                <Link to={`/${currentLang}/news/industry`} className="hover:text-white transition-colors">
                  {loc.footer.entLinks.news}
                </Link>
              </li>
              <li>
                <Link to={`/${currentLang}/contact`} className="hover:text-white transition-colors">
                  {loc.footer.entLinks.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Global Headquarters */}
          <div className="md:col-span-3">
            <h3 className="text-white font-semibold mb-5 text-xs uppercase tracking-[0.12em]">
              {loc.footer.headquarters}
            </h3>
            <address className="not-italic text-sm space-y-3 text-slate-400">
              <p className="font-semibold text-white">{loc.companyName}</p>
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#0095D9] shrink-0 mt-0.5" />
                <span>{loc.footer.hqAddress}</span>
              </p>
              <p className="pt-1">
                <a
                  href="mailto:intl@dongfang.com"
                  className="inline-flex items-center gap-2 text-white hover:text-[#0095D9] font-medium transition-colors"
                  dir="ltr"
                >
                  <Mail className="w-4 h-4 text-[#0095D9]" />
                  <span>intl@dongfang.com</span>
                </a>
              </p>
              <div className="pt-2">
                <Link
                  to={`/${currentLang}/contact`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095D9] hover:text-white transition-colors uppercase tracking-wider"
                >
                  <span>{loc.footer.submitInquiry}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* Accreditations & Copyright Rail */}
      <div className="border-t border-white/10 bg-[#002454]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-mono text-blue-200/80">
          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 uppercase tracking-wider">
            {loc.footer.certs.map((c, idx) => (
              <span key={idx}>{c}</span>
            ))}
          </div>
          <div className="text-blue-200/65">
            &copy; {new Date().getFullYear()} {loc.footer.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
}
