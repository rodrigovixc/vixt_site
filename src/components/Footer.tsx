import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenPolicy: (tab: 'legal' | 'privacy' | 'cookies') => void;
}

/**
 * Footer Component
 * Renders structured site directories, copyright information, and licensing references.
 */
export const Footer: React.FC<FooterProps> = ({ onOpenPolicy }) => {
  const { t } = useLanguage();

  return (
    <footer className="py-16 text-xs text-text-tertiary text-left">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="liquid-panel rounded-xl p-6 md:p-8">
          {/* Navigation Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-10">
            <div className="flex flex-col gap-4 animate-fade-in">
              <h5 className="font-semibold text-[10px] uppercase tracking-normal text-text-primary">{t('nav.solutions')}</h5>
              <ul className="flex flex-col gap-2.5 list-none">
                <li><a href="#solucoes" className="hover:text-text-primary transition-colors duration-200">{t('solutions.s1.title')}</a></li>
                <li><a href="#solucoes" className="hover:text-text-primary transition-colors duration-200">{t('solutions.s2.title')}</a></li>
                <li><a href="#solucoes" className="hover:text-text-primary transition-colors duration-200">{t('solutions.s3.title')}</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 animate-fade-in">
              <h5 className="font-semibold text-[10px] uppercase tracking-normal text-text-primary">{t('nav.tech')}</h5>
              <ul className="flex flex-col gap-2.5 list-none">
                <li><a href="#tecnologia" className="hover:text-text-primary transition-colors duration-200">{t('philosophy.tab.modular')}</a></li>
                <li><a href="#tecnologia" className="hover:text-text-primary transition-colors duration-200">{t('philosophy.tab.efficiency')}</a></li>
                <li><a href="#tecnologia" className="hover:text-text-primary transition-colors duration-200">{t('philosophy.tab.clarity')}</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 animate-fade-in">
              <h5 className="font-semibold text-[10px] uppercase tracking-normal text-text-primary">{t('nav.company')}</h5>
              <ul className="flex flex-col gap-2.5 list-none">
                <li><a href="#empresa" className="hover:text-text-primary transition-colors duration-200">{t('nav.company')}</a></li>
                <li><a href="#empresa" className="hover:text-text-primary transition-colors duration-200">{t('cases.tag')}</a></li>
                <li><a href="#contato" className="hover:text-text-primary transition-colors duration-200">{t('nav.contact')}</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 animate-fade-in">
              <h5 className="font-semibold text-[10px] uppercase tracking-normal text-text-primary">Legal</h5>
              <ul className="flex flex-col gap-2.5 list-none">
                <li>
                  <button 
                    type="button" 
                    onClick={() => onOpenPolicy('legal')} 
                    className="hover:text-text-primary transition-colors duration-200 cursor-pointer bg-transparent border-none p-0 text-left text-xs text-text-tertiary font-sans"
                  >
                    {t('footer.legal')}
                  </button>
                </li>
                <li>
                  <button 
                    type="button" 
                    onClick={() => onOpenPolicy('privacy')} 
                    className="hover:text-text-primary transition-colors duration-200 cursor-pointer bg-transparent border-none p-0 text-left text-xs text-text-tertiary font-sans"
                  >
                    {t('contact.privacyPolicy')}
                  </button>
                </li>
                <li>
                  <button 
                    type="button" 
                    onClick={() => onOpenPolicy('cookies')} 
                    className="hover:text-text-primary transition-colors duration-200 cursor-pointer bg-transparent border-none p-0 text-left text-xs text-text-tertiary font-sans"
                  >
                    {t('cookies.title')}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Details Row */}
          <div className="border-t border-white/50 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 animate-fade-in">
            <span>&copy; {new Date().getFullYear()} {t('footer.rights')}</span>
            <span className="opacity-60 text-right">{t('footer.tagline')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
