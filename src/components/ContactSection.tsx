import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { LocalizedContent } from '../data/content';
import {
  buildTelHref,
  buildWhatsAppHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type Language,
} from '../utils/uvParksLogic';

interface ContactSectionProps {
  content: LocalizedContent['contact'];
  lang: Language;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  parkName: '',
  phone: '',
  message: '',
};

export function ContactSection({ content, lang }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm(values, lang);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  };

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-[#0F2922] text-white"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#86EFAC] tracking-wide mb-2">
              {content.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance"
            >
              {content.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#D1FAE5]/85 leading-relaxed">
              {content.subtitle}
            </p>

            <dl className="mt-8 space-y-5 border-t border-white/15 pt-7">
              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#86EFAC] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs text-[#D1FAE5]/75">{content.phoneLabel}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={buildTelHref(content.phoneValue)}
                      dir="ltr"
                      className="inline-block text-base font-mono-tabular font-medium text-white hover:text-[#86EFAC] transition-colors"
                    >
                      {content.phoneValue}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="w-4 h-4 text-[#86EFAC] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs text-[#D1FAE5]/75">{content.whatsappLabel}</dt>
                  <dd className="mt-0.5 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppHref(content.phoneValue)}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-block text-base font-mono-tabular font-medium text-white hover:text-[#86EFAC] transition-colors"
                    >
                      {content.phoneValue}
                    </a>
                    <a
                      href={buildWhatsAppHref(content.phoneValue)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs underline underline-offset-4 text-[#86EFAC] hover:text-white transition-colors"
                    >
                      {content.whatsappAction}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#86EFAC] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs text-[#D1FAE5]/75">{content.emailLabel}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${content.emailValue}`}
                      dir="ltr"
                      className="inline-block text-base font-mono-tabular text-white hover:text-[#86EFAC] transition-colors"
                    >
                      {content.emailValue}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#86EFAC] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs text-[#D1FAE5]/75">{content.locationLabel}</dt>
                  <dd className="mt-0.5 text-base text-white">{content.locationValue}</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Simple Contact Form */}
          <div className="lg:col-span-7 bg-[#14362D] border border-white/15 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 space-y-4" role="status" aria-live="polite">
                <div className="w-11 h-11 rounded-lg bg-[#0F5132] border border-[#86EFAC]/30 flex items-center justify-center text-[#86EFAC]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{content.successTitle}</h3>
                <p className="text-sm sm:text-base text-[#D1FAE5]/85 max-w-md leading-relaxed">
                  {content.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center px-4 py-2 rounded-lg border border-white/25 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {content.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h3 className="text-lg font-semibold text-white mb-2">
                  {content.formTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#D1FAE5]/90 mb-1.5"
                    >
                      {content.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder={content.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-lg border border-white/20 bg-[#0F2922] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#86EFAC]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#FCA5A5]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-park"
                      className="block text-xs font-medium text-[#D1FAE5]/90 mb-1.5"
                    >
                      {content.parkNameLabel}
                    </label>
                    <input
                      id="contact-park"
                      type="text"
                      value={values.parkName}
                      onChange={(e) => handleFieldChange('parkName', e.target.value)}
                      placeholder={content.parkNamePlaceholder}
                      aria-invalid={Boolean(errors.parkName)}
                      className="w-full rounded-lg border border-white/20 bg-[#0F2922] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#86EFAC]"
                    />
                    {errors.parkName && (
                      <p className="mt-1 text-xs text-[#FCA5A5]">{errors.parkName}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-[#D1FAE5]/90 mb-1.5"
                  >
                    {content.phoneInputLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    dir="ltr"
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder={content.phoneInputPlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full rounded-lg border border-white/20 bg-[#0F2922] px-3.5 py-2.5 text-sm font-mono-tabular text-white placeholder:text-white/40 focus:outline-none focus:border-[#86EFAC] text-start"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#FCA5A5]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#D1FAE5]/90 mb-1.5"
                  >
                    {content.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder={content.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-lg border border-white/20 bg-[#0F2922] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#86EFAC] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#FCA5A5]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-white text-[#0F2922] text-sm font-semibold hover:bg-[#ECFDF5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {content.submitButton}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
