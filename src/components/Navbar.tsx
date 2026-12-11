import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { LocalizedContent } from '../data/content';
import type { Language } from '../utils/uvParksLogic';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  content: LocalizedContent['nav'];
}

export function Navbar({ lang, onToggleLang, content }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#system-preview', label: content.preview },
    { href: '#features', label: content.features },
    { href: '#how-it-works', label: content.howItWorks },
    { href: '#why-uv-parks', label: content.whyUvParks },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Brand Zone */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#111827] font-bold text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] rounded"
        >
          <BrandMark className="w-7 h-7 text-[#111827]" />
          <span dir="ltr">UV Parks</span>
        </a>

        {/* Navigation Links Zone */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={content.switchLangAria}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-xs sm:text-sm font-medium text-[#111827] hover:bg-[#F3F4F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            <Globe className="w-3.5 h-3.5 text-[#4B5563]" />
            <span>{content.switchLang}</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#0F5132] text-white text-sm font-medium hover:bg-[#0B3D26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            {content.contact}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={content.menuToggleAria}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F3F4F6] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#E5E7EB] bg-white px-5 py-4 space-y-2"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-[#374151] hover:text-[#111827]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block w-full text-center py-2.5 px-4 rounded-lg bg-[#0F5132] text-white text-sm font-medium"
          >
            {content.contact}
          </a>
        </nav>
      )}
    </header>
  );
}
