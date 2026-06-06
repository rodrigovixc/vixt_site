import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export type PolicyTab = 'legal' | 'privacy' | 'cookies';

interface PoliciesModalProps {
  initialTab: PolicyTab;
  onClose: () => void;
}

export const PoliciesModal: React.FC<PoliciesModalProps> = ({ initialTab, onClose }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = React.useState<PolicyTab>(initialTab);

  // Sync state if initialTab changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="mac-window rounded-xl w-full max-w-[820px] h-[540px] flex flex-col shadow-2xl overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* macOS Style Title Bar */}
        <div className="mac-titlebar h-12 flex items-center justify-between px-5">
          <div className="flex gap-2">
            <button 
              type="button" 
              onClick={onClose}
              className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] hover:bg-[#ff3b30] shadow-sm cursor-pointer border-none"
              aria-label={t('policy.close')}
            />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e] opacity-50 cursor-not-allowed" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] opacity-50 cursor-not-allowed" />
          </div>
          <span className="text-[11px] font-semibold text-text-tertiary select-none">{t('policy.title')}</span>
          <div className="w-12" /> {/* spacer for visual center alignment */}
        </div>

        {/* Modal Columns Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-[220px_1fr] overflow-hidden">
          
          {/* Sidebar Tabs */}
          <aside className="border-r border-black/[0.06] bg-black/[0.01] p-4 flex flex-col gap-1.5 select-none">
            <button
              type="button"
              onClick={() => setActiveTab('legal')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold tracking-normal transition-all duration-200 cursor-pointer ${
                activeTab === 'legal'
                  ? 'bg-white/65 text-text-primary shadow-sm border border-white/40'
                  : 'text-text-secondary hover:bg-white/25'
              }`}
            >
              {t('policy.tab.legal')}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('privacy')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold tracking-normal transition-all duration-200 cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-white/65 text-text-primary shadow-sm border border-white/40'
                  : 'text-text-secondary hover:bg-white/25'
              }`}
            >
              {t('policy.tab.privacy')}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('cookies')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold tracking-normal transition-all duration-200 cursor-pointer ${
                activeTab === 'cookies'
                  ? 'bg-white/65 text-text-primary shadow-sm border border-white/40'
                  : 'text-text-secondary hover:bg-white/25'
              }`}
            >
              {t('policy.tab.cookies')}
            </button>
          </aside>

          {/* Content Pane */}
          <main className="flex-1 flex flex-col overflow-hidden bg-white/10">
            <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col gap-6 text-sm leading-relaxed text-text-secondary scrollbar-thin">
              
              {/* Tab 1: Aviso Legal */}
              {activeTab === 'legal' && (
                <div className="animate-fade-in flex flex-col gap-4">
                  <h3 className="text-lg font-bold text-text-primary">{t('policy.legal.title')}</h3>
                  <p>
                    {t('policy.legal.intro')}
                  </p>
                  <div className="bg-black/[0.02] border border-black/[0.04] rounded-lg p-4 flex flex-col gap-1.5 text-xs text-text-secondary">
                    <div><strong>{t('policy.legal.companyLabel')}</strong> {t('policy.legal.companyVal')}</div>
                    <div><strong>{t('policy.legal.nifLabel')}</strong> {t('policy.legal.nifVal')}</div>
                    <div><strong>{t('policy.legal.addressLabel')}</strong> {t('policy.legal.addressVal')}</div>
                    <div><strong>{t('policy.legal.emailLabel')}</strong> {t('policy.legal.emailVal')}</div>
                  </div>
                  <p>
                    {t('policy.legal.text1')}
                  </p>
                  <p>
                    {t('policy.legal.text2')}
                  </p>
                </div>
              )}

              {/* Tab 2: Política de Privacidade */}
              {activeTab === 'privacy' && (
                <div className="animate-fade-in flex flex-col gap-4">
                  <h3 className="text-lg font-bold text-text-primary">{t('policy.privacy.title')}</h3>
                  <p>
                    {t('policy.privacy.intro')}
                  </p>
                  
                  <h4 className="font-semibold text-text-primary mt-2 text-xs uppercase tracking-wider">{t('policy.privacy.controllerTitle')}</h4>
                  <p>{t('policy.privacy.controllerDesc')}</p>

                  <h4 className="font-semibold text-text-primary mt-2 text-xs uppercase tracking-wider">{t('policy.privacy.purposeTitle')}</h4>
                  <p>
                    {t('policy.privacy.purposeDesc')}
                  </p>

                  <h4 className="font-semibold text-text-primary mt-2 text-xs uppercase tracking-wider">{t('policy.privacy.retentionTitle')}</h4>
                  <p>
                    {t('policy.privacy.retentionDesc')}
                  </p>

                  <h4 className="font-semibold text-text-primary mt-2 text-xs uppercase tracking-wider">{t('policy.privacy.rightsTitle')}</h4>
                  <p>
                    {t('policy.privacy.rightsDesc')}
                  </p>
                </div>
              )}

              {/* Tab 3: Política de Cookies */}
              {activeTab === 'cookies' && (
                <div className="animate-fade-in flex flex-col gap-4">
                  <h3 className="text-lg font-bold text-text-primary">{t('policy.cookies.title')}</h3>
                  <p>
                    {t('policy.cookies.intro')}
                  </p>

                  <h4 className="font-semibold text-text-primary mt-2 text-xs uppercase tracking-wider">{t('policy.cookies.whatTitle')}</h4>
                  <p>
                    {t('policy.cookies.whatDesc')}
                  </p>

                  <h4 className="font-semibold text-text-primary mt-2 text-xs uppercase tracking-wider">{t('policy.cookies.typesTitle')}</h4>
                  <ul className="list-disc pl-4 flex flex-col gap-1 text-xs">
                    <li><strong>{t('policy.cookies.typesDesc1')}</strong> {t('policy.cookies.typesVal1')}</li>
                    <li><strong>{t('policy.cookies.typesDesc2')}</strong> {t('policy.cookies.typesVal2')}</li>
                  </ul>

                  <h4 className="font-semibold text-text-primary mt-2 text-xs uppercase tracking-wider">{t('policy.cookies.manageTitle')}</h4>
                  <p>
                    {t('policy.cookies.manageDesc')}
                  </p>
                </div>
              )}

            </div>

            {/* Bottom Actions Footer */}
            <div className="border-t border-black/[0.06] bg-black/[0.02] p-4 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="liquid-button-secondary text-xs font-semibold px-5 py-2.5 rounded-lg text-text-primary hover:scale-[1.01] transition-all duration-200 cursor-pointer"
              >
                {t('policy.close')}
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
