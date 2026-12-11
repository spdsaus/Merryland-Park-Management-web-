import {
  Armchair,
  ArrowUpRight,
  BarChart3,
  Home,
  Receipt,
  UserCheck,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import type { LocalizedContent } from '../data/content';

interface CoreFeaturesProps {
  content: LocalizedContent['features'];
}

const FEATURE_ICONS: Record<string, LucideIcon> = {
  huts: Home,
  customers: Users,
  employees: UserCheck,
  payments: Receipt,
  rentals: Armchair,
  expenses: Wallet,
  reports: BarChart3,
};

export function CoreFeatures({ content }: CoreFeaturesProps) {
  return (
    <section
      id="features"
      className="py-20 md:py-28 border-t border-[#E5E7EB] bg-[#FAFAFA]"
      aria-labelledby="features-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#0F5132] tracking-wide mb-2">
            {content.eyebrow}
          </p>
          <h2
            id="features-heading"
            className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight text-balance"
          >
            {content.title}
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">{content.subtitle}</p>
        </div>

        {/* 7 Core Modules + 1 Quiet Contact Tile for Clean 4x2 Swiss Grid Balance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {content.items.map((item) => {
            const Icon = FEATURE_ICONS[item.id] ?? Home;
            return (
              <article
                key={item.id}
                className="bg-white border border-[#E5E7EB] rounded-xl p-6 min-h-[196px] flex flex-col justify-between gap-6 hover:border-[#D1D5DB] transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="w-10 h-10 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] flex items-center justify-center text-[#111827]">
                    <Icon className="w-5 h-5" strokeWidth={1.65} />
                  </div>
                  <span className="text-xs font-mono-tabular text-[#9CA3AF]">
                    {item.moduleRef}
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}

          <a
            href="#contact"
            className="group border border-dashed border-[#D1D5DB] rounded-xl p-6 min-h-[196px] flex flex-col justify-between gap-6 hover:border-[#0F5132] hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            <div className="flex items-start justify-between">
              <span className="text-xs font-medium text-[#0F5132]">UV Parks</span>
              <ArrowUpRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#0F5132] transition-colors" />
            </div>
            <div>
              <p className="text-base font-semibold text-[#111827]">{content.ctaTitle}</p>
              <span className="mt-1.5 inline-block text-sm font-medium text-[#0F5132] underline underline-offset-4">
                {content.ctaAction}
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
