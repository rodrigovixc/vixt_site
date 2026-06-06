import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

type DashboardView = 'overview' | 'analytics' | 'security';

interface ViewDetails {
  stats: [string, string, string];
  path: string;
  area: string;
  points: { cx: number; cy: number }[];
}

const viewData: Record<DashboardView, ViewDetails> = {
  overview: {
    stats: ['99.98%', '12.4ms', '2.8M'],
    path: 'M 10 120 Q 150 20 300 100 T 600 30 T 800 80',
    area: 'M 10 120 Q 150 20 300 100 T 600 30 T 800 80 L 800 180 L 10 180 Z',
    points: [{ cx: 300, cy: 100 }, { cx: 600, cy: 30 }, { cx: 800, cy: 80 }]
  },
  analytics: {
    stats: ['94.2%', '18.1ms', '14.2M'],
    path: 'M 10 150 Q 200 80 400 40 T 700 110 T 800 50',
    area: 'M 10 150 Q 200 80 400 40 T 700 110 T 800 50 L 800 180 L 10 180 Z',
    points: [{ cx: 400, cy: 40 }, { cx: 700, cy: 110 }, { cx: 800, cy: 50 }]
  },
  security: {
    stats: ['100%', '0.4ms', '0 Inc.'],
    path: 'M 10 90 Q 250 90 400 90 T 650 90 T 800 90',
    area: 'M 10 90 Q 250 90 400 90 T 650 90 T 800 90 L 800 180 L 10 180 Z',
    points: [{ cx: 400, cy: 90 }, { cx: 650, cy: 90 }, { cx: 800, cy: 90 }]
  }
};

/**
 * DashboardMockup Component
 * Renders an interactive, Apple-style browser layout displaying live software engine metrics.
 */
export const DashboardMockup: React.FC = () => {
  const [activeView, setActiveView] = useState<DashboardView>('overview');
  const [animating, setAnimating] = useState(false);
  const pathRef = useRef<SVGPathElement>(null);
  const { t } = useLanguage();

  const handleViewChange = (view: DashboardView) => {
    setActiveView(view);
    setAnimating(true);
  };

  useEffect(() => {
    if (animating && pathRef.current) {
      // Re-trigger the path drawing dasharray keyframe animation
      pathRef.current.style.animation = 'none';
      // Trigger a reflow using type-safe geometry lookup
      void pathRef.current.getBoundingClientRect();
      pathRef.current.style.animation = '';
      setAnimating(false);
    }
  }, [activeView, animating]);

  const currentData = viewData[activeView];

  return (
    <div className="max-w-[940px] mx-auto px-6 mb-24 scroll-reveal">
      <div
        id="dashboard-mockup"
        className="mac-window w-full rounded-xl flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.01]"
      >
        {/* Mockup Top Header */}
        <div className="mac-titlebar h-12 flex items-center px-4 gap-2">
          {/* OS Window Actions */}
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          {/* Mockup Title bar */}
          <span className="text-[10px] md:text-xs font-semibold text-text-tertiary ml-5 tracking-normal uppercase">
            {t('dash.title')}
          </span>
        </div>

        {/* Mockup Outer Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-[220px_1fr] min-h-[380px] text-left p-6 gap-6">
          
          {/* Sidebar Navigation */}
          <aside className="liquid-card rounded-lg p-2 border-r-0 pr-0 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible" aria-label="Painel de Métricas">
            {(['overview', 'analytics', 'security'] as DashboardView[]).map((view) => (
              <button
                key={view}
                onClick={() => handleViewChange(view)}
                className={`flex-shrink-0 text-left px-4 py-2.5 rounded-lg text-xs font-semibold tracking-normal transition-all duration-200 cursor-pointer ${
                  activeView === view
                    ? 'bg-white/55 text-text-primary shadow-sm shadow-black/[0.04]'
                    : 'text-text-secondary hover:bg-white/35'
                }`}
              >
                {view === 'overview' && t('dash.tab.overview')}
                {view === 'analytics' && t('dash.tab.latency')}
                {view === 'security' && t('dash.tab.security')}
              </button>
            ))}
          </aside>

          {/* Main Display Pane */}
          <div className="flex flex-col gap-5">
            {/* Stat Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="liquid-card p-4 rounded-lg">
                <span className="block text-[10px] text-text-tertiary uppercase tracking-normal mb-1">{t('dash.stats.success')}</span>
                <span className="text-base md:text-xl font-bold text-text-primary transition-opacity duration-150">
                  {currentData.stats[0]}
                </span>
                <span className="flex text-[9px] text-[#27c93f] mt-1 font-semibold items-center gap-0.5">
                  ▲ +0.02%
                </span>
              </div>
              <div className="liquid-card p-4 rounded-lg">
                <span className="block text-[10px] text-text-tertiary uppercase tracking-normal mb-1 font-medium">{t('dash.stats.latency')}</span>
                <span className="text-base md:text-xl font-bold text-text-primary transition-opacity duration-150">
                  {currentData.stats[1]}
                </span>
                <span className="block text-[9px] text-[#27c93f] mt-1 font-semibold">
                  ▼ -1.8ms
                </span>
              </div>
              <div className="liquid-card p-4 rounded-lg">
                <span className="block text-[10px] text-text-tertiary uppercase tracking-normal mb-1">{t('dash.stats.volume')}</span>
                <span className="text-base md:text-xl font-bold text-text-primary transition-opacity duration-150">
                  {currentData.stats[2]}
                </span>
                <span className="block text-[9px] text-[#27c93f] mt-1 font-semibold">
                  ▲ +8.4%
                </span>
              </div>
            </div>

            {/* SVG Graph Display Area */}
            <div className="liquid-card flex-1 h-[180px] rounded-lg relative flex items-end p-4">
              <svg className="w-full h-full" viewBox="0 0 800 180" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-text-primary)" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="var(--color-text-primary)" stopOpacity="0.00" />
                  </linearGradient>
                </defs>
                {/* Chart Grid Lines */}
                <g className="stroke-black/[0.04] stroke-[1]">
                  <line x1="10" y1="30" x2="790" y2="30" />
                  <line x1="10" y1="90" x2="790" y2="90" />
                  <line x1="10" y1="150" x2="790" y2="150" />
                </g>
                {/* SVG Area Upline Fill */}
                <path
                  className="fill-[url(#chartGradient)] opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  d={currentData.area}
                />
                {/* Main Vector path */}
                <path
                  ref={pathRef}
                  className="fill-none stroke-text-primary stroke-2 stroke-linecap-round stroke-linejoin-round [stroke-dasharray:600] [stroke-dashoffset:600] animate-[drawLine_2s_cubic-bezier(0.16,1,0.3,1)_forwards]"
                  d={currentData.path}
                />
                {/* Graph coordinate dots */}
                {currentData.points.map((pt, idx) => (
                  <circle
                    key={idx}
                    className="fill-text-primary stroke-white stroke-2 transition-transform duration-200 hover:scale-150 cursor-pointer"
                    cx={pt.cx}
                    cy={pt.cy}
                    r="4"
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
