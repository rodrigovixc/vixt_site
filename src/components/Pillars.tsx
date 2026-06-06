import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PillarCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  spanClass: string;
}

/**
 * PillarCard Component
 * Renders a premium glassmorphic layout detailing a business value proposition.
 */
export const PillarCard: React.FC<PillarCardProps> = ({ title, description, icon, spanClass }) => {
  return (
    <div className={`liquid-card !border-none shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] hover:bg-white/55 rounded-xl p-8 hover:-translate-y-1 hover:shadow-[0_35px_70px_-10px_rgba(0,0,0,0.12)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] scroll-reveal ${spanClass}`}>
      <div className="w-10 h-10 flex items-center justify-start text-brand-blue mb-5">
        {icon}
      </div>
      <h3 className="text-base md:text-lg font-bold tracking-normal text-text-primary mb-2.5">{title}</h3>
      <p className="text-xs md:text-sm leading-relaxed text-text-secondary">{description}</p>
    </div>
  );
};

/**
 * Pillars Component
 * Displays the 5 organizational values of Vixt in an asymmetrical grid layout.
 */
export const Pillars: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="valores" className="py-24 bg-white/10 backdrop-blur-xl">
      <div className="max-w-[1120px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[600px] mx-auto mb-16 scroll-reveal">
          <span className="text-xs font-semibold uppercase tracking-normal text-brand-blue mb-3 block animate-fade-in">
            {t('pillars.tag')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-normal text-text-primary mb-4 animate-fade-in">
            {t('pillars.title')}
          </h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed animate-fade-in">
            {t('pillars.desc')}
          </p>
        </div>

        {/* Asymmetrical 6-column desktop grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          
          {/* Row 1: 3 columns */}
          <PillarCard
            title={t('pillars.p1.title')}
            description={t('pillars.p1.desc')}
            spanClass="md:col-span-2"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4"/>
                <path d="M12 8h.01"/>
              </svg>
            }
          />

          <PillarCard
            title={t('pillars.p2.title')}
            description={t('pillars.p2.desc')}
            spanClass="md:col-span-2"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            }
          />

          <PillarCard
            title={t('pillars.p3.title')}
            description={t('pillars.p3.desc')}
            spanClass="md:col-span-2"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
              </svg>
            }
          />

          {/* Row 2: 2 wider columns */}
          <PillarCard
            title={t('pillars.p4.title')}
            description={t('pillars.p4.desc')}
            spanClass="md:col-span-3"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            }
          />

          <PillarCard
            title={t('pillars.p5.title')}
            description={t('pillars.p5.desc')}
            spanClass="md:col-span-3"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            }
          />

        </div>
      </div>
    </section>
  );
};
