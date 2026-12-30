import React, { useState } from 'react';
import { X, Send, Loader2 } from 'lucide-react';
import { useDecLocale } from '../locales/dec';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export default function QuoteModal({ isOpen, onClose, productName }: QuoteModalProps) {
  const loc = useDecLocale();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('company', formData.company);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('message', formData.message);
      payload.append('productName', productName);
      payload.append('url', window.location.href);

      const response = await fetch('/api/quote', {
        method: 'POST',
        body: payload,
      });

      if (!response.ok) {
        throw new Error('Failed to send quote request');
      }

      setStatus('success');
      setFormData({ name: '', company: '', email: '', phone: '', message: '' });
    } catch {
      setStatus('error');
      setErrorMsg(loc.quoteModal.error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#002F6C]/60 backdrop-blur-sm">
      <div className="bg-white shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden relative">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#002F6C] text-white">
          <h3 className="text-base font-bold truncate pr-4">
            {loc.quoteModal.titlePrefix} — {productName}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label={loc.quoteModal.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <Send className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-[#071426] mb-2">{loc.quoteModal.successTitle}</h4>
              <p className="text-sm text-slate-600">{loc.quoteModal.successMsg}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 bg-[#004EA2] hover:bg-[#003D82] text-white px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                {loc.quoteModal.close}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  {loc.quoteModal.name}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2 border border-slate-300 text-sm focus:border-[#004EA2] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  {loc.quoteModal.company}
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2 border border-slate-300 text-sm focus:border-[#004EA2] outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                    {loc.quoteModal.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 border border-slate-300 text-sm focus:border-[#004EA2] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                    {loc.quoteModal.phone}
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2 border border-slate-300 text-sm focus:border-[#004EA2] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  {loc.quoteModal.message}
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2 border border-slate-300 text-sm focus:border-[#004EA2] outline-none resize-y"
                />
              </div>

              {errorMsg && (
                <div className="text-red-700 text-xs p-3 bg-red-50 border border-red-200">{errorMsg}</div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#004EA2] hover:bg-[#003D82] text-white font-semibold text-sm py-3 px-4 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{loc.quoteModal.submitting}</span>
                  </>
                ) : (
                  <span>{loc.quoteModal.submit}</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
