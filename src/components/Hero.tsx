import React from 'react';
import heroAsset from '../assets/hero.png';
import { useLanguage } from '../context/LanguageContext';

/**
 * Hero Component
 * Displays the main value proposition with premium, spacious Apple-inspired typography.
 */
export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="hero-section" 
      className="pt-20 md:pt-24 pb-10 text-center"
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="mac-window rounded-xl px-5 py-5 md:px-12 md:py-12">
          <div className="mac-titlebar -mx-5 -mt-5 md:-mx-12 md:-mt-12 mb-10 h-12 flex items-center justify-between px-4 md:px-5">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57] shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e] shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-[#28c840] shadow-sm" />
            </div>
            <span className="hidden sm:block text-[11px] font-semibold text-text-tertiary">Vixt Studio.app</span>
            <span className="h-5 w-20 rounded-md bg-white/35 border border-white/50" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 items-center">
            <div>
              {/* Tagline */}
              <span className="block text-xs font-semibold uppercase tracking-normal text-brand-blue mb-5 animate-fade-in">
                {t('nav.solutions')}
              </span>

              {/* Headline */}
              <h1 className="max-w-[900px] mx-auto text-4xl md:text-6xl lg:text-[3.65rem] font-bold tracking-normal leading-[1.08] text-text-primary mb-6 animate-fade-in">
                {t('hero.title')}
              </h1>

              {/* Lead Subtitle */}
              <p className="max-w-[640px] mx-auto text-lg md:text-xl font-normal leading-relaxed text-text-secondary mb-10 animate-fade-in">
                {t('hero.subtitle')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="#contato"
                  className="liquid-button inline-flex items-center justify-center w-full sm:w-auto px-8 py-3 text-bg-primary text-sm font-medium rounded-lg border border-white/10 hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  {t('hero.cta')}
                </a>
                <a
                  href="#tecnologia"
                  className="liquid-button-secondary inline-flex items-center justify-center w-full sm:w-auto px-8 py-3 text-text-primary text-sm font-medium rounded-lg border border-white/60 hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  {t('nav.tech')}
                </a>
              </div>
            </div>

            <div className="hidden lg:flex liquid-card rounded-xl min-h-[320px] items-center justify-center p-7 animate-fade-in">
              <img src={heroAsset} alt="" className="w-full max-w-[230px] drop-shadow-[0_24px_45px_rgba(78,83,180,0.22)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
