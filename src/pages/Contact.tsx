import { MapPin, Mail, Clock, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { useDecLocale } from '../locales/dec';
import { IMG_HERO, IMG_HYDRO, IMG_DONGSHU } from '../utils/productImages';

const BASE_IMAGES = [IMG_HYDRO, IMG_DONGSHU, IMG_HERO];

export default function Contact() {
  const loc = useDecLocale();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      const form = e.currentTarget as HTMLFormElement;
      const fd = new FormData(form);

      const name = (fd.get('name') as string) || '';
      const email = (fd.get('email') as string) || '';
      const message = (fd.get('message') as string) || '';
      const company = (fd.get('company') as string) || '';
      const country = (fd.get('country') as string) || '';
      const product = (fd.get('product') as string) || '';

      const payload = new FormData();
      payload.append('name', name);
      payload.append('company', company);
      payload.append('email', email);
      payload.append('message', country ? `[Country: ${country}]\n${message}` : message);
      payload.append('productName', product || 'DEC Global Commercial Inquiry');
      payload.append('url', window.location.href);

      const response = await fetch('/api/quote', {
        method: 'POST',
        body: payload,
      });

      if (!response.ok) {
        throw new Error('Failed to send');
      }

      setIsSubmitted(true);
    } catch (err) {
      console.error('Quote submit error:', err);
      setErrorMsg(loc.contactPage.form.error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 font-sans min-h-screen">
      {/* Executive Page Header — Official Dongfang Corporate Blue */}
      <div className="relative bg-[#002F6C] py-16 lg:py-24 border-b border-white/10 overflow-hidden">
        <img
          src="/images/dec/dec-clean-coal.jpg"
          alt={loc.contactPage.title}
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
              {loc.contactPage.eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            {loc.contactPage.title}
          </h1>
          <p className="text-base sm:text-lg text-blue-100 max-w-3xl leading-relaxed">
            {loc.contactPage.subtitle}
          </p>
        </div>
      </div>

      <div className="py-16 lg:py-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-2">
                  {loc.contactPage.hqEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
                  {loc.companyName}
                </h2>
              </div>

              <div className="space-y-6 bg-white border border-slate-200 p-7">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#004EA2] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-[#071426] text-sm mb-1">
                      {loc.contactPage.hqLabel}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {loc.contactPage.hqAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5 border-t border-slate-100">
                  <Mail className="w-5 h-5 text-[#004EA2] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-[#071426] text-sm mb-1">
                      {loc.contactPage.emailLabel}
                    </h3>
                    <a
                      href="mailto:info@dec-electric.com"
                      className="text-sm text-[#004EA2] hover:text-[#003D82] font-semibold"
                      dir="ltr"
                    >
                      info@dec-electric.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5 border-t border-slate-100">
                  <Clock className="w-5 h-5 text-[#004EA2] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-[#071426] text-sm mb-1">
                      {loc.contactPage.commitLabel}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {loc.contactPage.commitDesc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#002F6C] to-[#004EA2] text-white p-7 border border-white/10">
                <h4 className="text-base font-bold text-white mb-2">
                  {loc.contactPage.fieldTitle}
                </h4>
                <p className="text-blue-100 text-xs sm:text-sm leading-relaxed mb-5">
                  {loc.contactPage.fieldDesc}
                </p>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono text-sky-200">
                  <span className="border border-white/25 px-2.5 py-1">ISO 9001:2015</span>
                  <span className="border border-white/25 px-2.5 py-1">API SPEC 4F / 7K</span>
                  <span className="border border-white/25 px-2.5 py-1">DNV GL</span>
                  <span className="border border-white/25 px-2.5 py-1">ASME III</span>
                </div>
              </div>
            </div>

            {/* Commercial RFQ Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 border border-slate-200 shadow-sm">
              <div className="mb-7 pb-5 border-b border-slate-100">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-1.5">
                  {loc.contactPage.rfqEyebrow}
                </p>
                <h2 className="text-2xl font-bold text-[#071426]">{loc.contactPage.rfqTitle}</h2>
              </div>

              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-8 text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                  <h3 className="text-xl font-bold mb-2">{loc.contactPage.successTitle}</h3>
                  <p className="text-sm text-emerald-800">{loc.contactPage.successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#004EA2] hover:underline cursor-pointer"
                  >
                    {loc.contactPage.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        {loc.contactPage.form.name}
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-2.5 border border-slate-300 text-sm focus:border-[#004EA2] outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        {loc.contactPage.form.company}
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        className="w-full px-4 py-2.5 border border-slate-300 text-sm focus:border-[#004EA2] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        {loc.contactPage.form.email}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-2.5 border border-slate-300 text-sm focus:border-[#004EA2] outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        {loc.contactPage.form.country}
                      </label>
                      <input
                        type="text"
                        id="country"
                        name="country"
                        required
                        className="w-full px-4 py-2.5 border border-slate-300 text-sm focus:border-[#004EA2] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="product" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                      {loc.contactPage.form.division}
                    </label>
                    <select
                      id="product"
                      name="product"
                      required
                      className="w-full px-4 py-2.5 border border-slate-300 text-sm focus:border-[#004EA2] outline-none bg-white"
                    >
                      <option value="">{loc.contactPage.form.selectPlaceholder}</option>
                      {loc.contactPage.form.divisions.map((div) => (
                        <option key={div.value} value={div.value}>
                          {div.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                      {loc.contactPage.form.message}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder={loc.contactPage.form.messagePlaceholder}
                      className="w-full px-4 py-2.5 border border-slate-300 text-sm focus:border-[#004EA2] outline-none resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <div className="text-red-700 text-xs font-medium p-3 bg-red-50 border border-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#004EA2] hover:bg-[#003D82] text-white font-semibold text-sm py-3.5 px-6 transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {isLoading ? loc.contactPage.form.submitting : loc.contactPage.form.submit}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-slate-500 text-center">
                    {loc.contactPage.form.confidentialNote}
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* DEC Global Manufacturing Bases */}
          <div className="mt-16 bg-white border border-slate-200 p-8 sm:p-10">
            <div className="mb-8">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#004EA2] font-semibold mb-2">
                {loc.contactPage.basesEyebrow}
              </p>
              <h3 className="text-2xl font-bold text-[#071426]">{loc.contactPage.basesTitle}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {loc.contactPage.bases.map((base, idx) => (
                <div key={idx} className="border border-slate-200 overflow-hidden">
                  <img
                    src={BASE_IMAGES[idx] || IMG_HERO}
                    alt={base.title}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-5">
                    <div className="font-mono text-xs text-[#004EA2] font-semibold mb-1">
                      {base.tag}
                    </div>
                    <h4 className="font-bold text-[#071426] text-sm mb-1">{base.title}</h4>
                    <p className="text-xs text-slate-600">{base.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
