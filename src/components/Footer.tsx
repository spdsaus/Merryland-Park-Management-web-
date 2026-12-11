import { LIVE_APP_URL, type LocalizedContent } from '../data/content';
import { BrandMark } from './BrandMark';

interface FooterProps {
  nav: LocalizedContent['nav'];
  footer: LocalizedContent['footer'];
}

export function Footer({ nav, footer }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#E5E7EB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-[#111827] font-bold text-base tracking-tight w-fit"
            >
              <BrandMark className="w-6 h-6 text-[#111827]" />
              <span dir="ltr">UV Parks</span>
            </a>
            <p className="text-sm text-[#4B5563]">{footer.tagline}</p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#4B5563]"
          >
            <a href="#system-preview" className="hover:text-[#111827] transition-colors">
              {nav.preview}
            </a>
            <a href="#features" className="hover:text-[#111827] transition-colors">
              {nav.features}
            </a>
            <a href="#how-it-works" className="hover:text-[#111827] transition-colors">
              {nav.howItWorks}
            </a>
            <a href="#why-uv-parks" className="hover:text-[#111827] transition-colors">
              {nav.whyUvParks}
            </a>
            <a href="#contact" className="hover:text-[#111827] transition-colors">
              {nav.contact}
            </a>
            <a
              href={LIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0F5132] hover:text-[#0B3D26] transition-colors"
            >
              {footer.liveAppLink}
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E5E7EB] text-center">
          <p className="text-xs font-medium text-[#4B5563]" dir="ltr">
            {footer.poweredBy}
          </p>
        </div>
      </div>
    </footer>
  );
}
