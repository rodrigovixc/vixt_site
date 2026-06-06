import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DashboardMockup } from './components/DashboardMockup';
import { Pillars } from './components/Pillars';
import { Solutions } from './components/Solutions';
import { Philosophy } from './components/Philosophy';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { PoliciesModal } from './components/PoliciesModal';
import type { PolicyTab } from './components/PoliciesModal';
import { useLanguage } from './context/LanguageContext';

/**
 * App Main Component
 * Assembles the premium landing page, binding global scroll observers and compliance layers.
 */
function App() {
  const { t } = useLanguage();
  const [showCookies, setShowCookies] = useState(false);
  const [openPolicy, setOpenPolicy] = useState<PolicyTab | null>(null);

  useEffect(() => {
    // Check if cookie consent was already registered
    const consent = localStorage.getItem('vixt-cookies-consent');
    if (!consent) {
      setShowCookies(true);
    }

    // Fallback for scroll reveal animations in browsers without native scroll-timeline support (e.g. Firefox)
    if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
      const revealCallback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      };

      const observer = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
      });

      document.querySelectorAll('.scroll-reveal').forEach((el) => {
        observer.observe(el);
      });
    }
  }, []);

  const handleCookieConsent = (accepted: boolean) => {
    localStorage.setItem('vixt-cookies-consent', accepted ? 'accepted' : 'rejected');
    setShowCookies(false);
  };

  return (
    <div className="liquid-page min-h-screen flex flex-col font-sans antialiased text-text-primary selection:bg-brand-blue/10 selection:text-brand-blue">
      {/* Dynamic Header */}
      <Header />

      <main className="flex-grow pt-[92px]">
        {/* Hero Area */}
        <Hero />

        {/* Dynamic Uptime / Latency metrics dashboard */}
        <DashboardMockup />

        {/* Partners Strip */}
        <section className="py-12" aria-label="Clientes e Parceiros">
          <div className="max-w-[1120px] mx-auto px-6">
            <div className="liquid-card rounded-xl px-12 py-6 flex flex-wrap justify-around items-center gap-10 opacity-75 select-none">
              <span className="text-base font-extrabold tracking-widest text-text-primary uppercase">Factory Soccer</span>
              <span className="text-base font-extrabold tracking-widest text-text-primary uppercase">CRECIES</span>
              <span className="text-base font-extrabold tracking-widest text-text-primary uppercase">Melissa Studio</span>
            </div>
          </div>
        </section>

        {/* Vixt Pillars (Corporate Values) - Second Section */}
        <Pillars />

        {/* Philosophy Vertical Deep-Dive tabs (Rigor Técnico) */}
        <Philosophy />

        {/* Case Studies Section (Casos de Sucesso) - Border lines removed */}
        <section id="empresa" className="py-24 bg-bg-secondary">
          <div className="max-w-[1120px] mx-auto px-6">
            <div className="text-center max-w-[600px] mx-auto mb-16 scroll-reveal">
              <span className="text-xs font-semibold uppercase tracking-normal text-brand-blue mb-3 block">
                {t('cases.tag')}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-normal text-text-primary mb-4">
                {t('cases.title')}
              </h2>
              <p className="text-base md:text-lg text-text-secondary leading-relaxed">
                {t('cases.desc')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Case 1: Factory Soccer */}
              <div className="liquid-card rounded-xl p-8 text-left hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between scroll-reveal">
                <div>
                  <span className="text-[10px] font-bold text-brand-blue uppercase tracking-wider block mb-4">Factory Soccer</span>
                  <h3 className="text-lg font-bold text-text-primary mb-3">{t('cases.factory.title')}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {t('cases.factory.desc')}
                  </p>
                </div>
                <div className="border-t border-black/[0.05] pt-4 mt-6 flex justify-between items-center text-[11px] font-semibold text-text-tertiary">
                  <span>{t('cases.factory.metricCost')}</span>
                  <span className="text-brand-mint font-bold text-xs">{t('cases.factory.metricSavings')}</span>
                </div>
              </div>

              {/* Case 2: CRECIES */}
              <div className="liquid-card rounded-xl p-8 text-left hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between scroll-reveal">
                <div>
                  <span className="text-[10px] font-bold text-brand-blue uppercase tracking-wider block mb-4">CRECIES</span>
                  <h3 className="text-lg font-bold text-text-primary mb-3">{t('cases.crecies.title')}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {t('cases.crecies.desc')}
                  </p>
                </div>
                <div className="border-t border-black/[0.05] pt-4 mt-6 flex justify-between items-center text-[11px] font-semibold text-text-tertiary">
                  <span>{t('cases.crecies.metricScale')}</span>
                  <span className="text-text-primary font-bold text-xs">{t('cases.crecies.metricUsers')}</span>
                </div>
              </div>

              {/* Case 3: Melissa Studio */}
              <div className="liquid-card rounded-xl p-8 text-left hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between scroll-reveal">
                <div>
                  <span className="text-[10px] font-bold text-brand-blue uppercase tracking-wider block mb-4">Melissa Studio</span>
                  <h3 className="text-lg font-bold text-text-primary mb-3">{t('cases.melissa.title')}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {t('cases.melissa.desc')}
                  </p>
                </div>
                <div className="border-t border-black/[0.05] pt-4 mt-6 flex justify-between items-center text-[11px] font-semibold text-text-tertiary">
                  <span>{t('cases.melissa.metricPerformance')}</span>
                  <span className="text-brand-blue font-bold text-xs">{t('cases.melissa.metricStatus')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid (Solutions - border lines removed in Solutions layout too) */}
        <Solutions />

        {/* Contact Form Container */}
        <ContactForm onOpenPolicy={setOpenPolicy} />
      </main>

      {/* Footer Details */}
      <Footer onOpenPolicy={setOpenPolicy} />

      {/* Glassmorphic Cookie Consent Banner (Spanish AEPD Compliance) */}
      {showCookies && (
        <div 
          className="fixed bottom-6 right-6 left-6 md:left-auto md:max-w-md z-50 rounded-2xl p-5 liquid-panel animate-fade-in shadow-2xl flex flex-col gap-4 text-left"
          role="alert"
          aria-live="polite"
        >
          <div className="flex flex-col gap-1.5">
            <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">{t('cookies.title')}</h4>
            <p className="text-[11px] leading-relaxed text-text-secondary">
              {t('cookies.desc')}{' '}
              <button onClick={() => setOpenPolicy('cookies')} className="underline text-brand-blue hover:text-brand-blue-hover cursor-pointer bg-transparent border-none p-0 inline">
                {t('cookies.policyLink')}
              </button>.
            </p>
          </div>
          <div className="flex gap-2 justify-end">
            <button 
              onClick={() => handleCookieConsent(false)} 
              className="px-4 py-1.5 bg-white/20 border border-white/60 text-[10px] font-bold text-text-primary rounded-lg hover:bg-white/40 transition-colors"
            >
              {t('cookies.decline')}
            </button>
            <button 
              onClick={() => handleCookieConsent(true)} 
              className="px-4 py-1.5 bg-text-primary border border-text-primary text-[10px] font-bold text-bg-primary rounded-lg hover:bg-[#2d2d2d] transition-colors"
            >
              {t('cookies.accept')}
            </button>
          </div>
        </div>
      )}

      {/* Policies Modal Sheet */}
      {openPolicy && (
        <PoliciesModal 
          initialTab={openPolicy} 
          onClose={() => setOpenPolicy(null)} 
        />
      )}
    </div>
  );
}

export default App;
