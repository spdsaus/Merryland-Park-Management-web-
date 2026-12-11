import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { LIVE_APP_URL, type LocalizedContent, type ScreenId } from '../data/content';
import { getNextSlideIndex, type Language } from '../utils/uvParksLogic';
import { AppScreenPreview } from './AppScreenPreview';

interface ProductShowcaseProps {
  content: LocalizedContent['showcase'];
  lang: Language;
}

export function ProductShowcase({ content, lang }: ProductShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const screens = content.screens;
  const activeScreen = screens[activeIndex] ?? screens[0];

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, screens.length, 'next'));
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, screens.length]);

  const handleSelectById = (screenId: ScreenId) => {
    const idx = screens.findIndex((s) => s.id === screenId);
    if (idx !== -1) setActiveIndex(idx);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => getNextSlideIndex(prev, screens.length, 'prev'));
  };

  const handleNext = () => {
    setActiveIndex((prev) => getNextSlideIndex(prev, screens.length, 'next'));
  };

  const isRtl = lang === 'ar';

  return (
    <section
      id="system-preview"
      className="py-20 md:py-28 border-t border-[#E5E7EB] bg-white"
      aria-labelledby="showcase-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F5132] tracking-wide mb-2">
              {content.eyebrow}
            </p>
            <h2
              id="showcase-heading"
              className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight text-balance"
            >
              {content.title}
            </h2>
            <p className="mt-3 text-base text-[#4B5563]">{content.subtitle}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={LIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D1D5DB] bg-white text-xs sm:text-sm font-medium text-[#111827] hover:bg-[#F3F4F6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
            >
              <span>{content.openLiveApp}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#0F5132]" />
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={content.prevLabel}
                className="w-9 h-9 rounded-lg border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F3F4F6] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
              >
                {isRtl ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
              <span className="text-xs font-mono-tabular text-[#6B7280] px-1.5" dir="ltr">
                {String(activeIndex + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label={content.nextLabel}
                className="w-9 h-9 rounded-lg border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F3F4F6] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
              >
                {isRtl ? (
                  <ChevronLeft className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Agency Master-Detail Layout: Interactive Screen Rail + Dark Studio Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Start Rail: 6 Clean Numbered Screen Selectors */}
          <div
            role="tablist"
            aria-label={content.eyebrow}
            className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
          >
            {screens.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-start rounded-xl px-4 py-3.5 border transition-colors shrink-0 lg:shrink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] ${
                    active
                      ? 'bg-[#111827] text-white border-[#111827]'
                      : 'bg-[#FAFAFA] text-[#374151] border-[#E5E7EB] hover:bg-[#F3F4F6] hover:text-[#111827]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-xs font-mono-tabular ${
                        active ? 'text-[#86EFAC]' : 'text-[#9CA3AF]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold whitespace-nowrap lg:whitespace-normal">
                      {item.tabLabel}
                    </span>
                  </div>
                  {active && (
                    <p className="hidden lg:block mt-2 text-xs text-slate-300 leading-relaxed">
                      {item.caption}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* End Stage: Elevated Dark Studio Frame Separating Product UI from Website */}
          <div className="lg:col-span-8 rounded-2xl bg-[#111827] p-3 sm:p-4 border border-[#1F2937]">
            {/* Minimal Studio Browser Header */}
            <div
              className="flex items-center justify-between gap-3 px-2 pb-3 text-[11px] text-slate-400"
              dir="ltr"
            >
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
              </div>
              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded bg-slate-800/80 border border-slate-700/80 font-mono-tabular text-slate-300 hover:text-white hover:border-slate-500 transition-colors truncate"
              >
                {activeScreen.routeLabel}
              </a>
              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors shrink-0"
                dir={isRtl ? 'rtl' : 'ltr'}
              >
                <span>{content.openLiveApp}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Smooth CSS Compositor Screen Swap */}
            <div key={`${activeScreen.id}-${lang}`} className="animate-panel-enter">
              <AppScreenPreview
                screen={activeScreen.id}
                lang={lang}
                onSelectScreen={handleSelectById}
              />
            </div>

            {/* Mobile/Tablet Caption inside Dark Stage */}
            <div className="lg:hidden pt-3 px-1">
              <h3 className="text-sm font-semibold text-white">{activeScreen.title}</h3>
              <p className="text-xs text-slate-300 mt-1">{activeScreen.caption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
