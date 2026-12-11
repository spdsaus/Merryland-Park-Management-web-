import type { LocalizedContent } from '../data/content';

interface WhyUvParksProps {
  content: LocalizedContent['whyUvParks'];
}

export function WhyUvParks({ content }: WhyUvParksProps) {
  return (
    <section
      id="why-uv-parks"
      className="py-20 md:py-28 border-t border-[#E5E7EB] bg-[#FAFAFA]"
      aria-labelledby="why-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Editorial Left/Start Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#0F5132] tracking-wide mb-2">
              {content.eyebrow}
            </p>
            <h2
              id="why-heading"
              className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight text-balance"
            >
              {content.title}
            </h2>
            <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
              {content.subtitle}
            </p>
            <p className="mt-6 pt-6 border-t border-[#E5E7EB] text-sm text-[#4B5563]">
              {content.note}
            </p>
          </div>

          {/* Editorial Right/End Column */}
          <div className="lg:col-span-7 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {content.items.map((item, idx) => (
              <div
                key={item.id}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3">
                  <span className="text-xs font-mono-tabular text-[#0F5132]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-[#111827]">
                    {item.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
