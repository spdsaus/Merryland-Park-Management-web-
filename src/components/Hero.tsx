import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import { LIVE_APP_URL, type LocalizedContent } from '../data/content';
import type { Language } from '../utils/uvParksLogic';
import { AppScreenPreview } from './AppScreenPreview';

interface HeroProps {
  content: LocalizedContent['hero'];
  lang: Language;
}

export function Hero({ content, lang }: HeroProps) {
  return (
    <section id="top" className="pt-14 pb-16 md:pt-20 md:pb-24 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#111827] tracking-tight leading-[1.18] text-balance">
            {content.headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
            {content.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={LIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F5132] text-white text-sm sm:text-base font-medium hover:bg-[#0B3D26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
            >
              <span>{content.startNowCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#system-preview"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#D1D5DB] bg-white text-[#111827] text-sm sm:text-base font-medium hover:bg-[#F3F4F6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
            >
              <span>{content.primaryCta}</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[#D1D5DB] bg-white text-[#111827] text-sm sm:text-base font-medium hover:bg-[#F3F4F6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
            >
              {content.secondaryCta}
            </a>
          </div>
        </div>

        {/* Dark Studio Frame Differentiating the Software Product from the Website */}
        <div className="mt-12 md:mt-16">
          <div className="rounded-2xl bg-[#111827] p-3 sm:p-4 border border-[#1F2937]">
            <div
              className="flex items-center justify-between px-2 pb-3 text-[11px] text-slate-400"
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
                className="px-3 py-0.5 rounded bg-slate-800/80 border border-slate-700/80 font-mono-tabular text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
              >
                app.uvparks.ly
              </a>
              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors font-medium"
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
              >
                <span>{content.openLiveApp}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <AppScreenPreview screen="dashboard" lang={lang} compact />
          </div>
        </div>
      </div>
    </section>
  );
}
