import type { Language } from '../utils/uvParksLogic';

export const LIVE_APP_URL = 'https://spdsaus.github.io/Merryland-Park-Management-/';

export type ScreenId =
  | 'dashboard'
  | 'huts'
  | 'tickets'
  | 'furniture'
  | 'employees'
  | 'finance';

export interface ShowcaseScreenMeta {
  id: ScreenId;
  tabLabel: string;
  title: string;
  caption: string;
  routeLabel: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  moduleRef: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface LocalizedContent {
  nav: {
    preview: string;
    features: string;
    howItWorks: string;
    whyUvParks: string;
    contact: string;
    switchLang: string;
    switchLangAria: string;
    menuToggleAria: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    startNowCta: string;
    primaryCta: string;
    secondaryCta: string;
    previewLabel: string;
    openLiveApp: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
    pausedNotice: string;
    openLiveApp: string;
    screens: ShowcaseScreenMeta[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaTitle: string;
    ctaAction: string;
    items: FeatureItem[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  whyUvParks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    items: BenefitItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    whatsappAction: string;
    emailLabel: string;
    locationLabel: string;
    phoneValue: string;
    emailValue: string;
    locationValue: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    parkNameLabel: string;
    parkNamePlaceholder: string;
    phoneInputLabel: string;
    phoneInputPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
  };
  footer: {
    tagline: string;
    liveAppLink: string;
    poweredBy: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  ar: {
    nav: {
      preview: 'واجهة النظام',
      features: 'المميزات',
      howItWorks: 'طريقة العمل',
      whyUvParks: 'لماذا UV Parks',
      contact: 'تواصل معنا',
      switchLang: 'English',
      switchLangAria: 'التبديل إلى اللغة الإنجليزية',
      menuToggleAria: 'فتح أو إغلاق القائمة',
    },
    hero: {
      headline: 'أدر منتزهك بكل سهولة.',
      subheadline:
        'نظام UV Parks من تطوير United Vision يساعد أصحاب ومديري المنتزهات على تنظيم حجوزات الأكواخ، سجلات العملاء، شؤون الموظفين، المدفوعات، والمصاريف اليومية في مكان واحد واضح وبسيط.',
      startNowCta: 'ابدأ الآن',
      primaryCta: 'استكشف النظام',
      secondaryCta: 'تواصل معنا',
      previewLabel: 'معاينة حية لواجهة إدارة المنتزه اليومية',
      openLiveApp: 'فتح التطبيق الحي',
    },
    showcase: {
      eyebrow: 'واجهة النظام',
      title: 'شاشات عمل واضحة لكل تفاصيل المنتزه اليومية',
      subtitle:
        'تنقّل بين الأقسام الأساسية في النظام كما يستخدمها مدير المنتزه يومياً لمتابعة الحجوزات، البوابة، التأجير، الموظفين، والصندوق.',
      prevLabel: 'الشاشة السابقة',
      nextLabel: 'الشاشة التالية',
      pausedNotice: 'متوقف مؤقتاً عند التمرير',
      openLiveApp: 'فتح النسخة التفاعلية',
      screens: [
        {
          id: 'dashboard',
          tabLabel: 'لوحة التحكم الرئيسية',
          title: 'لوحة التحكم الرئيسية',
          caption:
            'تابع حجوزات اليوم النشطة، الأكواخ المشغولة والمتاحة، وإجمالي الإيرادات اليومية في نظرة واحدة.',
          routeLabel: 'app.uvparks.ly / dashboard',
        },
        {
          id: 'huts',
          tabLabel: 'حجوزات الأكواخ / الجلسات',
          title: 'حجوزات الأكواخ / الجلسات',
          caption:
            'اعرف الأكواخ المتاحة والمحجوزة حسب التاريخ، وراجع تفاصيل العميل والدفعات المتبقية بسهولة.',
          routeLabel: 'app.uvparks.ly / bookings',
        },
        {
          id: 'tickets',
          tabLabel: 'الدخول والتذاكر',
          title: 'الدخول والتذاكر',
          caption:
            'سجّل دخول الزوار للفترتين الصباحية والمسائية وأصدر تذاكر البوابة وإيصالاتها بوضوح.',
          routeLabel: 'app.uvparks.ly / entrance-tickets',
        },
        {
          id: 'furniture',
          tabLabel: 'تأجير الطاولات والكراسي',
          title: 'تأجير الطاولات والكراسي',
          caption:
            'تابع أطقم الطاولات والكراسي الإضافية المربوطة بكل حجز أو المؤجرة مباشرة للزوار.',
          routeLabel: 'app.uvparks.ly / furniture-rentals',
        },
        {
          id: 'employees',
          tabLabel: 'الموظفون والرواتب',
          title: 'الموظفون والرواتب',
          caption:
            'نظّم بيانات الموظفين، أوقات الدوام، الحضور اليومي، وسجلات الرواتب والسلف في مكان واحد.',
          routeLabel: 'app.uvparks.ly / employees',
        },
        {
          id: 'finance',
          tabLabel: 'المصاريف والتقارير المالية',
          title: 'المصاريف والتقارير المالية',
          caption:
            'راقب المصاريف اليومية، الإيصالات، وإغلاق الصندوق اليومي مع ملخصات مالية دقيقة.',
          routeLabel: 'app.uvparks.ly / finance',
        },
      ],
    },
    features: {
      eyebrow: 'الأقسام الأساسية',
      title: 'سبع وحدات تغطي تشغيل المنتزه بالكامل',
      subtitle:
        'كل قسم مصمم لوظيفة يومية واضحة بدون تعقيد أو خطوات زائدة، ليتمكن فريق العمل من استخدامه من اليوم الأول.',
      ctaTitle: 'جاهز لتنظيم عمل منتزهك؟',
      ctaAction: 'اطلب عرضاً مباشراً',
      items: [
        {
          id: 'huts',
          title: 'حجوزات الأكواخ',
          description: 'إدارة حجوزات الأكواخ والجلسات، التواريخ، ومواعيد الوصول والمغادرة.',
          moduleRef: '01',
        },
        {
          id: 'customers',
          title: 'العملاء',
          description: 'حفظ بيانات العملاء وأرقام الهواتف وسجل الحجوزات السابقة لكل عميل.',
          moduleRef: '02',
        },
        {
          id: 'employees',
          title: 'الموظفون',
          description: 'متابعة بيانات طاقم العمل، الأدوار، الحضور اليومي، وصرف الرواتب.',
          moduleRef: '03',
        },
        {
          id: 'payments',
          title: 'المدفوعات والإيصالات',
          description: 'تسجيل العربون والمبالغ المتبقية وإصدار إيصالات واضحة لكل عملية.',
          moduleRef: '04',
        },
        {
          id: 'rentals',
          title: 'الإيجارات الإضافية',
          description: 'ضبط مخزون الطاولات والكراسي الإضافية المضافة للحجوزات أو الزوار.',
          moduleRef: '05',
        },
        {
          id: 'expenses',
          title: 'المصاريف',
          description: 'تقييد المصاريف التشغيلية ومصاريف الصيانة اليومية حسب التصنيف.',
          moduleRef: '06',
        },
        {
          id: 'reports',
          title: 'التقارير',
          description: 'عرض ملخصات الإيرادات والمصاريف وصافي الحركة اليومية بدون حسابات يدوية.',
          moduleRef: '07',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'طريقة العمل',
      title: 'ثلاث خطوات للبدء في إدارة منتزهك',
      subtitle:
        'الانتقال من الدفاتر الورقية إلى نظام UV Parks لا يحتاج إلى خبرة تقنية أو إعداد معقد.',
      steps: [
        {
          number: '01',
          title: 'تجهيز بيانات المنتزه',
          description:
            'أضف قائمة الأكواخ والجلسات، أصناف الطاولات والكراسي، وبيانات الموظفين مرة واحدة عند البداية.',
        },
        {
          number: '02',
          title: 'تسجيل العمل اليومي',
          description:
            'سجّل الحجوزات الجديدة، تذاكر الدخول، الإيجارات الإضافية، والمصاريف اليومية في ثوانٍ.',
        },
        {
          number: '03',
          title: 'متابعة الحسابات والتقارير',
          description:
            'راجع صافي الدخل اليومي، الإيصالات، وحالة الأكواخ وسجلات الموظفين في أي وقت بدون أوراق.',
        },
      ],
    },
    whyUvParks: {
      eyebrow: 'لماذا UV Parks',
      title: 'حل عملي مصمم لطبيعة عمل المنتزهات في ليبيا',
      subtitle:
        'بعيداً عن البرامج العامة غير الملائمة، يركّز النظام على المشاكل اليومية الحقيقية التي يواجهها مالك المنتزه ومدير الصالة.',
      note: 'مناسب للمنتزهات العائلية، الاستراحات الكبرى، والمنتجعات السياحية.',
      items: [
        {
          id: 'paperwork',
          title: 'تقليل الأوراق والدفاتر',
          description:
            'استبدل الدفاتر المتفرقة والسجلات اليدوية بسجل رقمي واحد مرتب يسهل الرجوع إليه في أي لحظة.',
        },
        {
          id: 'bookings',
          title: 'تنظيم الحجوزات بدون تضارب',
          description:
            'اعرف فوراً حالة كل كوخ في أي تاريخ—متاح، محجوز، أو مشغول حالياً—لتجنب تكرار الحجز لنفس الموعد.',
        },
        {
          id: 'finance',
          title: 'ضبط الحسابات والمصاريف',
          description:
            'توثيق كل دفعة نقدية أو مصرفية وكل مصروف يومي، مع مقارنة واضحة عند إغلاق الصندوق نهاية اليوم.',
        },
        {
          id: 'staff',
          title: 'متابعة الموظفين والرواتب',
          description:
            'احفظ بيانات كل موظف، جدول دوامه، وحضور اليوم، مع سجل واضح للرواتب والسلف المستلمة.',
        },
      ],
    },
    contact: {
      eyebrow: 'تواصل معنا',
      title: 'اطلب عرضاً مباشراً لمنتزهك',
      subtitle:
        'تواصل معنا مباشرة عبر الهاتف أو الواتساب، أو اترك بيانات منتزهك وسيتواصل معك فريق United Vision لترتيب تجربة عملية.',
      phoneLabel: 'الهاتف',
      whatsappLabel: 'واتساب',
      whatsappAction: 'مراسلة عبر واتساب',
      emailLabel: 'البريد الإلكتروني',
      locationLabel: 'الموقع',
      phoneValue: '+218 91-6461704',
      emailValue: 'info@uvparks.ly',
      locationValue: 'طرابلس، ليبيا',
      formTitle: 'أرسل استفسارك',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: طارق المنصور',
      parkNameLabel: 'اسم المنتزه',
      parkNamePlaceholder: 'مثال: منتزه الواحة العائلي',
      phoneInputLabel: 'رقم الهاتف أو الواتساب',
      phoneInputPlaceholder: '+218 91-0000000',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب استفسارك أو عدد الأكواخ في منتزهك...',
      submitButton: 'إرسال الطلب',
      successTitle: 'تم استلام رسالتك بنجاح',
      successBody:
        'شكراً لتواصلك مع فريق UV Parks. سيتواصل معك فريق United Vision على الرقم المسجل قريباً.',
      sendAnother: 'إرسال رسالة أخرى',
    },
    footer: {
      tagline: 'نظام إدارة المنتزهات والأكواخ والمرافق الترفيهية.',
      liveAppLink: 'النسخة التفاعلية',
      poweredBy: 'Powered by United Vision',
    },
  },
  en: {
    nav: {
      preview: 'System Preview',
      features: 'Features',
      howItWorks: 'How It Works',
      whyUvParks: 'Why UV Parks',
      contact: 'Contact Us',
      switchLang: 'العربية',
      switchLangAria: 'Switch language to Arabic',
      menuToggleAria: 'Toggle navigation menu',
    },
    hero: {
      headline: 'Manage Your Park Easily.',
      subheadline:
        'Developed by United Vision, UV Parks helps park owners and managers organize hut reservations, customer records, employees, payments, and daily expenses in one simple system.',
      startNowCta: 'Start now',
      primaryCta: 'Explore the System',
      secondaryCta: 'Contact Us',
      previewLabel: 'Live preview of the daily park operations workspace',
      openLiveApp: 'Open Live App',
    },
    showcase: {
      eyebrow: 'System Preview',
      title: 'Clear operational screens for every part of your park',
      subtitle:
        'Browse the core workspace views used daily by park owners and managers to oversee huts, gate tickets, rentals, staff, and daily accounts.',
      prevLabel: 'Previous screen',
      nextLabel: 'Next screen',
      pausedNotice: 'Paused on hover',
      openLiveApp: 'Launch Live App',
      screens: [
        {
          id: 'dashboard',
          tabLabel: 'Main Dashboard',
          title: 'Main Dashboard',
          caption:
            "View today's active bookings, occupied huts, and daily revenue at a glance.",
          routeLabel: 'app.uvparks.ly / dashboard',
        },
        {
          id: 'huts',
          tabLabel: 'Hut Reservations',
          title: 'Hut Reservations',
          caption:
            'Check available and booked huts by date and manage reservation details easily.',
          routeLabel: 'app.uvparks.ly / bookings',
        },
        {
          id: 'tickets',
          tabLabel: 'Entrance & Tickets',
          title: 'Entrance & Tickets',
          caption:
            'Record daytime and evening visitor entries and issue gate receipts clearly.',
          routeLabel: 'app.uvparks.ly / entrance-tickets',
        },
        {
          id: 'furniture',
          tabLabel: 'Furniture & Extra Rentals',
          title: 'Furniture & Extra Rentals',
          caption:
            'Track extra chairs and tables added to any booking or rented to walk-in guests.',
          routeLabel: 'app.uvparks.ly / furniture-rentals',
        },
        {
          id: 'employees',
          tabLabel: 'Employees & Salaries',
          title: 'Employees & Salaries',
          caption:
            'Keep staff records, roles, daily attendance, and salary payments organized.',
          routeLabel: 'app.uvparks.ly / employees',
        },
        {
          id: 'finance',
          tabLabel: 'Expenses & Financial Reports',
          title: 'Expenses & Financial Reports',
          caption:
            'Monitor daily expenses, receipts, cash drawer closings, and clear financial summaries.',
          routeLabel: 'app.uvparks.ly / finance',
        },
      ],
    },
    features: {
      eyebrow: 'Core Modules',
      title: 'Seven focused modules built for daily park operations',
      subtitle:
        'Each module handles a concrete daily workflow with zero clutter so staff can use the system from day one.',
      ctaTitle: 'Ready to organize your park?',
      ctaAction: 'Request a walkthrough',
      items: [
        {
          id: 'huts',
          title: 'Hut Reservations',
          description: 'Manage hut bookings, dates, and reservation details without conflicts.',
          moduleRef: '01',
        },
        {
          id: 'customers',
          title: 'Customers',
          description: 'Save customer information, phone numbers, and full booking history.',
          moduleRef: '02',
        },
        {
          id: 'employees',
          title: 'Employees',
          description: 'Manage staff profiles, assigned shifts, attendance, and salary payouts.',
          moduleRef: '03',
        },
        {
          id: 'payments',
          title: 'Payments & Receipts',
          description: 'Record deposits and arrival balances and issue clear payment receipts.',
          moduleRef: '04',
        },
        {
          id: 'rentals',
          title: 'Extra Rentals',
          description: 'Manage additional chairs and tables allocated to huts or visitors.',
          moduleRef: '05',
        },
        {
          id: 'expenses',
          title: 'Expenses',
          description: 'Record and categorize daily operating and maintenance expenses.',
          moduleRef: '06',
        },
        {
          id: 'reports',
          title: 'Reports',
          description: 'View financial records, cash flow summaries, and daily park activity.',
          moduleRef: '07',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'How It Works',
      title: 'Three simple steps to run your park digitally',
      subtitle:
        'Moving from paper notebooks to UV Parks requires no technical background or lengthy training.',
      steps: [
        {
          number: '01',
          title: 'Set Up Your Park',
          description:
            'Add your huts, rental furniture items, gate tariffs, and staff details once at setup.',
        },
        {
          number: '02',
          title: 'Record Daily Operations',
          description:
            'Log bookings, entrance tickets, extra rentals, and daily expenses in seconds.',
        },
        {
          number: '03',
          title: 'Review Clear Reports',
          description:
            'Check daily income, receipts, and staff records anytime without paperwork.',
        },
      ],
    },
    whyUvParks: {
      eyebrow: 'Why UV Parks',
      title: 'Built specifically for how family parks operate',
      subtitle:
        'Instead of adapting generic accounting spreadsheets, UV Parks addresses the everyday realities of running a park.',
      note: 'Designed for family parks, resorts, and recreational venues across Libya.',
      items: [
        {
          id: 'paperwork',
          title: 'Less Paperwork',
          description:
            'Replace scattered notebooks and manual ledgers with one organized digital record.',
        },
        {
          id: 'bookings',
          title: 'Organized Bookings',
          description:
            'Know immediately which huts are booked, reserved, or available on any day.',
        },
        {
          id: 'finance',
          title: 'Full Financial Clarity',
          description:
            'Track every payment, receipt, and daily expense accurately so nothing goes missing.',
        },
        {
          id: 'staff',
          title: 'Clear Staff Management',
          description:
            'Keep employee records and salary payouts clear and documented.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact Us',
      title: 'Request a walkthrough for your park',
      subtitle:
        'Reach out directly by phone or WhatsApp, or leave your park details below and the United Vision team will get back to you.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      whatsappAction: 'Message on WhatsApp',
      emailLabel: 'Email',
      locationLabel: 'Location',
      phoneValue: '+218 91-6461704',
      emailValue: 'info@uvparks.ly',
      locationValue: 'Tripoli, Libya',
      formTitle: 'Send a message',
      nameLabel: 'Name',
      namePlaceholder: 'e.g. Tariq Al-Mansoor',
      parkNameLabel: 'Park Name',
      parkNamePlaceholder: 'e.g. Al-Waha Family Park',
      phoneInputLabel: 'Phone / WhatsApp Number',
      phoneInputPlaceholder: '+218 91-0000000',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell us about your park or how many huts you manage...',
      submitButton: 'Send Inquiry',
      successTitle: 'Message received',
      successBody:
        'Thank you for contacting UV Parks. A member of the United Vision team will reach out shortly.',
      sendAnother: 'Send another message',
    },
    footer: {
      tagline: 'Dedicated software for park, hut, and daily operations management.',
      liveAppLink: 'Live App',
      poweredBy: 'Powered by United Vision',
    },
  },
};
