export type Language = 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';

export interface ContactFormValues {
  name: string;
  parkName: string;
  phone: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  parkName?: string;
  phone?: string;
  message?: string;
}

export function getDirectionForLang(lang: Language): Direction {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function wrapSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getNextSlideIndex(
  current: number,
  total: number,
  direction: 'next' | 'prev',
): number {
  if (total <= 0) return 0;
  return wrapSlideIndex(direction === 'next' ? current + 1 : current - 1, total);
}

export function normalizeDigits(raw: string): string {
  return raw.replace(/[^\d+]/g, '');
}

export function buildWhatsAppHref(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}`;
}

export function buildTelHref(phone: string): string {
  const cleaned = normalizeDigits(phone);
  return `tel:${cleaned}`;
}

export function isValidPhoneNumber(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export function validateContactForm(
  values: ContactFormValues,
  lang: Language,
): { isValid: boolean; errors: ContactFormErrors } {
  const errors: ContactFormErrors = {};

  const copy =
    lang === 'ar'
      ? {
          nameRequired: 'يرجى كتابة الاسم.',
          parkRequired: 'يرجى كتابة اسم المنتزه.',
          phoneRequired: 'يرجى إدخال رقم الهاتف أو الواتساب.',
          phoneInvalid: 'يرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).',
          messageRequired: 'يرجى كتابة رسالتك أو استفسارك.',
        }
      : {
          nameRequired: 'Please enter your name.',
          parkRequired: 'Please enter your park name.',
          phoneRequired: 'Please enter your phone or WhatsApp number.',
          phoneInvalid: 'Please enter a valid phone number (at least 9 digits).',
          messageRequired: 'Please enter a short message.',
        };

  if (!values.name.trim()) {
    errors.name = copy.nameRequired;
  }

  if (!values.parkName.trim()) {
    errors.parkName = copy.parkRequired;
  }

  if (!values.phone.trim()) {
    errors.phone = copy.phoneRequired;
  } else if (!isValidPhoneNumber(values.phone)) {
    errors.phone = copy.phoneInvalid;
  }

  if (!values.message.trim()) {
    errors.message = copy.messageRequired;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function calculateGateTicketTotal(
  adults: number,
  children: number,
  adultPrice: number,
  childPrice: number,
): number {
  const safeAdults = Math.max(0, Math.floor(adults));
  const safeChildren = Math.max(0, Math.floor(children));
  return safeAdults * adultPrice + safeChildren * childPrice;
}

