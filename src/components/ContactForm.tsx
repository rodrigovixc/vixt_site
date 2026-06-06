import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ContactFormProps {
  onOpenPolicy: (tab: 'legal' | 'privacy' | 'cookies') => void;
}

/**
 * ContactForm Component
 * Renders a compliant contact form in Spanish/English/Portuguese, adhering to GDPR (RGPD) regulations.
 */
export const ContactForm: React.FC<ContactFormProps> = ({ onOpenPolicy }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'sistema'
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) {
      setStatusMessage(t('contact.termsError'));
      setStatus('idle');
      return;
    }

    if (!formRef.current || !formRef.current.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }

    setStatus('sending');
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setStatusMessage(t('contact.successMsg'));
        setFormData({ name: '', email: '', service: 'sistema' });
        setAcceptedTerms(false);
      } else {
        setStatus('idle');
        setStatusMessage(data.message || t('contact.genericError'));
      }
    } catch (error) {
      console.error('Network error:', error);
      setStatus('idle');
      setStatusMessage(t('contact.netError'));
    }

    // Auto-clear feedback after 5 seconds if successful
    setTimeout(() => {
      setStatusMessage((prev) => (prev.includes(t('contact.success')) || prev.includes('Gracias') || prev.includes('Obrigado') ? '' : prev));
      setStatus((prev) => (prev === 'success' ? 'idle' : prev));
    }, 5000);
  };

  return (
    <section id="contato" className="py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center max-w-[600px] mx-auto mb-16 scroll-reveal">
          <h2 className="text-3xl md:text-4xl font-bold tracking-normal text-text-primary mb-4 animate-fade-in">{t('contact.title')}</h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed animate-fade-in">
            {t('contact.subtitle')}
          </p>
        </div>

        {/* Form Outer Frame */}
        <div className="max-w-[580px] mx-auto scroll-reveal">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="liquid-panel rounded-xl p-6 md:p-10 flex flex-col gap-6"
            noValidate
          >
            {/* Input Name */}
            <div className="flex flex-col gap-2 text-left animate-fade-in">
              <label htmlFor="name" className="text-xs font-semibold text-text-secondary tracking-normal">
                {t('contact.nameLabel')}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t('contact.namePlaceholder')}
                className="w-full font-sans bg-white/36 border border-white/60 rounded-lg px-4 py-3 text-sm text-text-primary outline-none transition-all duration-200 focus:bg-white/65 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 [&:user-valid]:border-[#27c93f] [&:user-invalid]:border-[#ff5f56]"
                required
              />
            </div>

            {/* Input Email */}
            <div className="flex flex-col gap-2 text-left animate-fade-in">
              <label htmlFor="email" className="text-xs font-semibold text-text-secondary tracking-normal">
                {t('contact.emailLabel')}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t('contact.emailPlaceholder')}
                className="w-full font-sans bg-white/36 border border-white/60 rounded-lg px-4 py-3 text-sm text-text-primary outline-none transition-all duration-200 focus:bg-white/65 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 [&:user-valid]:border-[#27c93f] [&:user-invalid]:border-[#ff5f56]"
                required
              />
            </div>

            {/* Input Service Select */}
            <div className="flex flex-col gap-2 text-left animate-fade-in">
              <label htmlFor="service" className="text-xs font-semibold text-text-secondary tracking-normal">
                {t('contact.serviceLabel')}
              </label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full font-sans bg-white/36 border border-white/60 rounded-lg pl-4 pr-10 py-3 text-sm text-text-primary outline-none transition-all duration-200 focus:bg-white/65 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 appearance-none cursor-pointer"
                  required
                >
                  <option value="site" className="bg-white text-text-primary">{t('contact.service.site')}</option>
                  <option value="sistema" className="bg-white text-text-primary">{t('contact.service.system')}</option>
                  <option value="consultoria" className="bg-white text-text-primary">{t('contact.service.consulting')}</option>
                  <option value="outros" className="bg-white text-text-primary">{t('contact.service.other')}</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="h-4 w-4 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* RGPD Consent Checkbox */}
            <div className="flex items-start gap-2.5 text-left mb-2 animate-fade-in">
              <input
                type="checkbox"
                id="gdpr-consent"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 cursor-pointer w-4 h-4 rounded border-white/60 bg-white/36 text-brand-blue focus:ring-brand-blue focus:ring-2 focus:ring-offset-2"
                required
              />
              <label htmlFor="gdpr-consent" className="text-[11px] leading-snug text-text-secondary cursor-pointer select-none">
                {t('contact.terms')}{' '}
                <button type="button" onClick={() => onOpenPolicy('privacy')} className="underline text-brand-blue hover:text-brand-blue-hover cursor-pointer bg-transparent border-none p-0 inline">
                  {t('contact.privacyPolicy')}
                </button>.
              </label>
            </div>

            {/* RGPD/LOPDGDD Legal Notice Layer */}
            <div className="bg-black/[0.02] border border-black/[0.04] rounded-lg p-4 text-[10px] text-text-tertiary leading-relaxed text-left select-none animate-fade-in">
              <p className="font-semibold mb-1 text-text-secondary">{t('contact.basicGDPR')}</p>
              <ul className="list-disc pl-4 flex flex-col gap-0.5">
                <li><strong>{t('contact.basicGDPR.resp')}</strong></li>
                <li><strong>{t('contact.basicGDPR.fin')}</strong></li>
                <li><strong>{t('contact.basicGDPR.leg')}</strong></li>
                <li><strong>{t('contact.basicGDPR.dest')}</strong></li>
                <li><strong>{t('contact.basicGDPR.rights')}{' '}</strong><button type="button" onClick={() => onOpenPolicy('privacy')} className="underline text-brand-blue cursor-pointer bg-transparent border-none p-0 inline">{t('contact.privacyPolicy')}</button>.</li>
              </ul>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'sending'}
              className={`w-full h-12 inline-flex items-center justify-center font-medium rounded-lg text-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                status === 'success'
                  ? 'bg-[#27c93f] text-white border border-[#27c93f]'
                  : 'liquid-button text-bg-primary border border-white/10 hover:scale-[1.01]'
              } disabled:opacity-75`}
            >
              {status === 'idle' && t('contact.submit')}
              {status === 'sending' && t('contact.sending')}
              {status === 'success' && t('contact.success')}
            </button>

            {/* Form Response Feedback */}
            {statusMessage && (
              <div className={`text-center text-sm font-semibold mt-2 animate-fade-in ${
                status === 'success' ? 'text-[#27c93f]' : 'text-[#ff5f56]'
              }`}>
                {statusMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
