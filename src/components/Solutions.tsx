import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface SolutionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

/**
 * Reusable SolutionCard Component
 * Implements a glassmorphic container with custom vector headers and smooth transitions.
 */
export const SolutionCard: React.FC<SolutionCardProps> = ({ icon, title, description }) => {
  return (
    <div className="liquid-card hover:bg-white/55 rounded-xl p-10 hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] scroll-reveal">
      <div className="w-11 h-11 rounded-lg bg-white/45 border border-white/60 flex items-center justify-center text-text-primary mb-6 shadow-sm shadow-black/[0.04]">
        {icon}
      </div>
      <h3 className="text-lg md:text-xl font-bold tracking-normal text-text-primary mb-3">{title}</h3>
      <p className="text-sm md:text-base leading-relaxed text-text-secondary">{description}</p>
    </div>
  );
};

/**
 * Solutions Component
 * Hosts the grid of company services under a clean layout system.
 */
export const Solutions: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="solucoes" className="py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* Header Block */}
        <div className="text-center max-w-[600px] mx-auto mb-16 scroll-reveal">
          <span className="text-xs font-semibold uppercase tracking-normal text-brand-blue mb-3 block animate-fade-in">
            {t('solutions.tag')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-normal text-text-primary mb-4 animate-fade-in">
            {t('solutions.title')}
          </h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed animate-fade-in">
            {t('solutions.desc')}
          </p>
        </div>

        {/* Reusable Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SolutionCard
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                <line x1="6" y1="6" x2="6.01" y2="6" />
                <line x1="6" y1="18" x2="6.01" y2="18" />
              </svg>
            }
            title={t('solutions.s1.title')}
            description={t('solutions.s1.desc')}
          />
          
          <SolutionCard
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
                <line x1="9" y1="9" x2="21" y2="9" />
              </svg>
            }
            title={t('solutions.s2.title')}
            description={t('solutions.s2.desc')}
          />
          
          <SolutionCard
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
            }
            title={t('solutions.s3.title')}
            description={t('solutions.s3.desc')}
          />
        </div>
      </div>
    </section>
  );
};
