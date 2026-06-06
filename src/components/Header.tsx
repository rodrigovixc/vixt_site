import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Header Component
 * Features a floating glassmorphic navigation bar that shrinks on scroll.
 */
export const Header: React.FC = () => {
  const [isShrunk, setIsShrunk] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsShrunk(true);
      } else {
        setIsShrunk(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-3 left-3 right-3 md:left-6 md:right-6 z-50 rounded-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isShrunk
          ? 'h-[58px]'
          : 'h-[72px]'
      } glass-effect`}
    >
      <div className="max-w-[1120px] mx-auto h-full px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 font-bold text-lg tracking-normal text-text-primary">
          <div className="w-4 h-4 border-2 border-text-primary rounded-[4px] rotate-45" />
          <span>VIXT</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Navegação Principal" className="hidden md:block">
          <ul className="flex gap-8 list-none">
            <li>
              <a href="#solucoes" className="text-sm font-medium text-text-secondary opacity-80 hover:opacity-100 hover:text-text-primary transition-all duration-200">
                {t('nav.solutions')}
              </a>
            </li>
            <li>
              <a href="#tecnologia" className="text-sm font-medium text-text-secondary opacity-80 hover:opacity-100 hover:text-text-primary transition-all duration-200">
                {t('nav.tech')}
              </a>
            </li>
            <li>
              <a href="#empresa" className="text-sm font-medium text-text-secondary opacity-80 hover:opacity-100 hover:text-text-primary transition-all duration-200">
                {t('nav.company')}
              </a>
            </li>
            <li>
              <a href="#contato" className="text-sm font-medium text-text-secondary opacity-80 hover:opacity-100 hover:text-text-primary transition-all duration-200">
                {t('nav.contact')}
              </a>
            </li>
          </ul>
        </nav>

        {/* Right Controls (Language Selector + CTA) */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language Selector */}
          <div className="relative">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-white/36 border border-white/50 text-[11px] font-semibold text-text-primary rounded-lg pl-3 pr-7 py-1.5 outline-none cursor-pointer appearance-none hover:bg-white/55 transition-colors"
              aria-label="Seleccionar idioma"
            >
              <option value="pt-BR" className="bg-white text-text-primary">🇧🇷 PT-BR</option>
              <option value="pt-PT" className="bg-white text-text-primary">🇵🇹 PT-PT</option>
              <option value="es-ES" className="bg-white text-text-primary">🇪🇸 ES-ES</option>
              <option value="en" className="bg-white text-text-primary">🇬🇧 EN</option>
            </select>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-3 h-3 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <a
            href="#contato"
            className="liquid-button inline-flex items-center justify-center px-6 py-2 text-bg-primary text-xs font-semibold rounded-lg border border-white/10 hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            {t('nav.cta')}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          {/* Language Selector Mobile */}
          <div className="relative">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-white/36 border border-white/50 text-[11px] font-semibold text-text-primary rounded-lg pl-3 pr-7 py-1.5 outline-none cursor-pointer appearance-none hover:bg-white/55 transition-colors"
              aria-label="Seleccionar idioma"
            >
              <option value="pt-BR" className="bg-white text-text-primary">🇧🇷 PT-BR</option>
              <option value="pt-PT" className="bg-white text-text-primary">🇵🇹 PT-PT</option>
              <option value="es-ES" className="bg-white text-text-primary">🇪🇸 ES-ES</option>
              <option value="en" className="bg-white text-text-primary">🇬🇧 EN</option>
            </select>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-3 h-3 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-text-primary focus:outline-none"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <nav
          className="liquid-panel liquid-menu absolute top-[calc(100%+8px)] left-0 right-0 rounded-xl py-6 px-6 flex flex-col gap-4 md:hidden animate-fade-in"
          aria-label="Navegação Mobile"
        >
          <a
            href="#solucoes"
            onClick={() => setIsMenuOpen(false)}
            className="text-base font-medium text-text-secondary py-2 border-b border-border-primary/40"
          >
            {t('nav.solutions')}
          </a>
          <a
            href="#tecnologia"
            onClick={() => setIsMenuOpen(false)}
            className="text-base font-medium text-text-secondary py-2 border-b border-border-primary/40"
          >
            {t('nav.tech')}
          </a>
          <a
            href="#empresa"
            onClick={() => setIsMenuOpen(false)}
            className="text-base font-medium text-text-secondary py-2 border-b border-border-primary/40"
          >
            {t('nav.company')}
          </a>
          <a
            href="#contato"
            onClick={() => setIsMenuOpen(false)}
            className="text-base font-medium text-text-secondary py-2 border-b border-border-primary/40"
          >
            {t('nav.contact')}
          </a>
          <a
            href="#contato"
            onClick={() => setIsMenuOpen(false)}
            className="liquid-button inline-flex items-center justify-center w-full py-3 mt-2 text-bg-primary text-sm font-medium rounded-lg border border-white/10"
          >
            {t('nav.cta')}
          </a>
        </nav>
      )}
    </header>
  );
};
