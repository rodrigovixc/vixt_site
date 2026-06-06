import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

type PhilosophyTab = 'architecture' | 'scalability' | 'aesthetic';

const philosophyVisuals: Record<PhilosophyTab, React.ReactNode> = {
  architecture: (
    <svg width="450" height="180" viewBox="0 0 450 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full max-w-[420px] h-auto">
      <rect x="15" y="60" width="105" height="56" rx="8" fill="var(--color-bg-tertiary)" stroke="var(--color-border-primary)" />
      <text x="67.5" y="93" fill="var(--color-text-primary)" fontSize="10" fontWeight="600" textAnchor="middle">Entrada de Dados</text>
      
      <path d="M 120 88 L 145 88" stroke="var(--color-text-tertiary)" strokeWidth="1.5" strokeDasharray="3 3" />
      
      <rect x="150" y="44" width="130" height="88" rx="8" fill="var(--color-bg-primary)" stroke="var(--color-text-primary)" strokeWidth="1.5" />
      <text x="215" y="76" fill="var(--color-text-primary)" fontSize="11" fontWeight="600" textAnchor="middle">Regras do Negócio</text>
      <text x="215" y="92" fill="var(--color-text-tertiary)" fontSize="9" textAnchor="middle">Fluxos e Validações</text>
      <text x="215" y="106" fill="var(--color-brand-blue)" fontSize="9" fontWeight="600" textAnchor="middle">Isolado e Seguro</text>
      
      <path d="M 280 75 L 325 55" stroke="var(--color-text-tertiary)" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M 280 100 L 325 120" stroke="var(--color-text-tertiary)" strokeWidth="1.5" strokeDasharray="3 3" />
      
      <rect x="330" y="24" width="105" height="52" rx="8" fill="var(--color-bg-tertiary)" stroke="var(--color-border-primary)" />
      <text x="382.5" y="55" fill="var(--color-text-primary)" fontSize="10" fontWeight="600" textAnchor="middle">Banco de Dados</text>
      
      <rect x="330" y="104" width="105" height="52" rx="8" fill="var(--color-bg-tertiary)" stroke="var(--color-border-primary)" />
      <text x="382.5" y="135" fill="var(--color-text-primary)" fontSize="10" fontWeight="600" textAnchor="middle">Integração Externa</text>
    </svg>
  ),
  scalability: (
    <svg width="450" height="180" viewBox="0 0 450 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full max-w-[420px] h-auto">
      <defs>
        <linearGradient id="awsGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF9900" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FF9900" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gcpGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4285F4" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* AWS Section Box */}
      <rect x="15" y="20" width="185" height="140" rx="10" fill="url(#awsGlow)" stroke="rgba(255, 153, 0, 0.25)" strokeWidth="1.2" />
      <text x="107" y="40" fill="#FF9900" fontSize="9" fontWeight="800" letterSpacing="0.5" textAnchor="middle">AWS INFRASTRUCTURE</text>
      
      {/* AWS Serverless / scaling instances */}
      <rect x="30" y="58" width="155" height="20" rx="5" fill="white/80" stroke="rgba(255, 153, 0, 0.1)" strokeWidth="1" />
      <text x="40" y="71" fill="var(--color-text-primary)" fontSize="8" fontWeight="600">AWS Lambda (Serverless)</text>
      <circle cx="170" cy="68" r="3" fill="var(--color-brand-mint)" />

      <rect x="30" y="86" width="155" height="20" rx="5" fill="white/80" stroke="rgba(255, 153, 0, 0.1)" strokeWidth="1" />
      <text x="40" y="99" fill="var(--color-text-primary)" fontSize="8" fontWeight="600">Auto-Scaling Instances</text>
      <path d="M 166 100 L 170 96 L 174 100" stroke="var(--color-brand-blue)" strokeWidth="1.2" fill="none" />

      <text x="107" y="145" fill="var(--color-text-tertiary)" fontSize="8" textAnchor="middle">Pagamento por Demanda AWS</text>

      {/* Bridge arrow */}
      <path d="M 206 90 L 238 90" stroke="var(--color-brand-blue)" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* GCP Section Box */}
      <rect x="250" y="20" width="185" height="140" rx="10" fill="url(#gcpGlow)" stroke="rgba(66, 133, 244, 0.25)" strokeWidth="1.2" />
      <text x="342" y="40" fill="#4285F4" fontSize="9" fontWeight="800" letterSpacing="0.5" textAnchor="middle">GOOGLE CLOUD (GCP)</text>

      {/* GCP Serverless / scaling instances */}
      <rect x="265" y="58" width="155" height="20" rx="5" fill="white/80" stroke="rgba(66, 133, 244, 0.1)" strokeWidth="1" />
      <text x="275" y="71" fill="var(--color-text-primary)" fontSize="8" fontWeight="600">Cloud Run Containers</text>
      <circle cx="405" cy="68" r="3" fill="var(--color-brand-mint)" />

      <rect x="265" y="86" width="155" height="20" rx="5" fill="white/80" stroke="rgba(66, 133, 244, 0.1)" strokeWidth="1" />
      <text x="275" y="99" fill="var(--color-text-primary)" fontSize="8" fontWeight="600">Cloud Load Balancing</text>
      <path d="M 401 100 L 405 96 L 409 100" stroke="var(--color-brand-blue)" strokeWidth="1.2" fill="none" />

      <text x="342" y="145" fill="var(--color-text-tertiary)" fontSize="8" textAnchor="middle">Escalabilidade Elástica GCP</text>
    </svg>
  ),
  aesthetic: (
    <svg width="450" height="180" viewBox="0 0 450 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full max-w-[420px] h-auto">
      <rect x="40" y="25" width="370" height="130" rx="12" fill="var(--color-bg-primary)" stroke="var(--color-border-primary)" />
      <line x1="40" y1="65" x2="410" y2="65" stroke="var(--color-border-primary)" strokeDasharray="4 4" />
      
      {/* Dynamic Tab Items */}
      <rect x="55" y="40" width="70" height="16" rx="4" fill="var(--color-text-primary)" />
      <text x="90" y="51" fill="var(--color-bg-primary)" fontSize="8" fontWeight="600" textAnchor="middle">Dados</text>
      
      <rect x="135" y="40" width="70" height="16" rx="4" fill="var(--color-bg-tertiary)" />
      <text x="170" y="51" fill="var(--color-text-secondary)" fontSize="8" textAnchor="middle">Contatos</text>
      
      <rect x="215" y="40" width="70" height="16" rx="4" fill="var(--color-bg-tertiary)" />
      <text x="250" y="51" fill="var(--color-text-secondary)" fontSize="8" textAnchor="middle">Contratos</text>
      
      <rect x="295" y="40" width="70" height="16" rx="4" fill="var(--color-bg-tertiary)" />
      <text x="330" y="51" fill="var(--color-text-secondary)" fontSize="8" textAnchor="middle">Pagamentos</text>

      {/* Inner layout details */}
      <circle cx="85" cy="108" r="18" fill="var(--color-bg-tertiary)" />
      <rect x="115" y="98" width="110" height="8" rx="2" fill="var(--color-text-secondary)" />
      <rect x="115" y="110" width="70" height="6" rx="2" fill="var(--color-text-tertiary)" />

      <rect x="280" y="94" width="110" height="34" rx="6" fill="var(--color-bg-tertiary)" stroke="var(--color-border-primary)" />
      <text x="335" y="114" fill="var(--color-brand-blue)" fontSize="9" fontWeight="700" textAnchor="middle">Status: Ativo</text>
    </svg>
  )
};

/**
 * Philosophy Component
 * Showcases Vixt's development methodology inside a high-fidelity macOS Window Mockup.
 */
export const Philosophy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PhilosophyTab>('architecture');
  const { t } = useLanguage();

  const getActiveContent = () => {
    switch (activeTab) {
      case 'architecture':
        return {
          title: t('philosophy.content.modular.title'),
          description: t('philosophy.content.modular.desc'),
        };
      case 'scalability':
        return {
          title: t('philosophy.content.efficiency.title'),
          description: t('philosophy.content.efficiency.desc'),
        };
      case 'aesthetic':
        return {
          title: t('philosophy.content.clarity.title'),
          description: t('philosophy.content.clarity.desc'),
        };
    }
  };

  const currentContent = getActiveContent();

  return (
    <section id="tecnologia" className="py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center max-w-[600px] mx-auto mb-16 scroll-reveal">
          <h2 className="text-3xl md:text-4xl font-bold tracking-normal text-text-primary mb-4 animate-fade-in">{t('philosophy.title')}</h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed animate-fade-in">
            {t('philosophy.desc')}
          </p>
        </div>

        {/* macOS App Window Panel Wrapper */}
        <div className="mac-window rounded-xl w-full flex flex-col shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] scroll-reveal">
          
          {/* macOS Titlebar */}
          <div className="mac-titlebar h-12 flex items-center justify-between px-5">
            <div className="flex gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] shadow-sm" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e] shadow-sm" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] shadow-sm" />
            </div>
            <span className="text-[11px] font-semibold text-text-tertiary select-none">Vixt Diagnostics.app</span>
            <span className="h-5 w-24 rounded-md bg-white/20 border border-white/40 flex items-center justify-center text-[9px] font-medium text-text-tertiary select-none">
              {t('dash.active')}
            </span>
          </div>

          {/* Window Main Grid Area */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_1fr] text-left p-6 gap-6 min-h-[420px]">
            
            {/* Sidebar Controls (Mac-style Finder sidebar) */}
            <aside className="liquid-card rounded-lg p-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible" aria-label="Console Operacional">
              <button
                type="button"
                onClick={() => setActiveTab('architecture')}
                className={`relative z-10 cursor-pointer flex-shrink-0 text-left px-4 py-3 rounded-lg text-xs font-semibold tracking-normal border transition-all duration-300 ${
                  activeTab === 'architecture'
                    ? 'bg-white/60 text-brand-blue border-white/70 shadow-[0_4px_12px_rgba(0,0,0,0.03)] backdrop-blur-md'
                    : 'text-text-secondary border-transparent hover:bg-white/20 hover:text-text-primary'
                }`}
              >
                {t('philosophy.tab.modular')}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('scalability')}
                className={`relative z-10 cursor-pointer flex-shrink-0 text-left px-4 py-3 rounded-lg text-xs font-semibold tracking-normal border transition-all duration-300 ${
                  activeTab === 'scalability'
                    ? 'bg-white/60 text-brand-blue border-white/70 shadow-[0_4px_12px_rgba(0,0,0,0.03)] backdrop-blur-md'
                    : 'text-text-secondary border-transparent hover:bg-white/20 hover:text-text-primary'
                }`}
              >
                {t('philosophy.tab.efficiency')}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('aesthetic')}
                className={`relative z-10 cursor-pointer flex-shrink-0 text-left px-4 py-3 rounded-lg text-xs font-semibold tracking-normal border transition-all duration-300 ${
                  activeTab === 'aesthetic'
                    ? 'bg-white/60 text-brand-blue border-white/70 shadow-[0_4px_12px_rgba(0,0,0,0.03)] backdrop-blur-md'
                    : 'text-text-secondary border-transparent hover:bg-white/20 hover:text-text-primary'
                }`}
              >
                {t('philosophy.tab.clarity')}
              </button>
            </aside>

            {/* Display Area (Mac Main Content View) */}
            <div className="flex flex-col justify-center gap-5 animate-fade-in" key={activeTab}>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl md:text-2xl font-bold tracking-normal text-text-primary">{currentContent.title}</h3>
                <p className="text-sm md:text-base leading-relaxed text-text-secondary">{currentContent.description}</p>
              </div>

              {/* Dynamic Diagram Visual Box */}
              <div className="liquid-card flex-grow h-[220px] rounded-lg flex items-center justify-center overflow-hidden p-4">
                {philosophyVisuals[activeTab]}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
