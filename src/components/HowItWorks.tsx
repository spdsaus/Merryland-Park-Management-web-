import type { LocalizedContent } from '../data/content';

interface HowItWorksProps {
  content: LocalizedContent['howItWorks'];
}

export function HowItWorks({ content }: HowItWorksProps) {
  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 border-t border-[#E5E7EB] bg-white"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#0F5132] tracking-wide mb-2">
            {content.eyebrow}
          </p>
          <h2
            id="how-it-works-heading"
            className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight text-balance"
          >
            {content.title}
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">{content.subtitle}</p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.steps.map((step) => (
            <li
              key={step.number}
              className="border border-[#E5E7EB] rounded-xl bg-[#FAFAFA] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E7EB] bg-white text-sm font-mono-tabular font-semibold text-[#0F5132]">
                  {step.number}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-[#111827]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
