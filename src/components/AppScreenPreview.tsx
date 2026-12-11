import { useState } from 'react';
import {
  Armchair,
  Banknote,
  BarChart3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  Home,
  LayoutGrid,
  MapPin,
  Minus,
  Plus,
  Search,
  Settings,
  Ticket,
  Users,
} from 'lucide-react';
import type { ScreenId } from '../data/content';
import { calculateGateTicketTotal, type Language } from '../utils/uvParksLogic';

interface AppScreenPreviewProps {
  screen: ScreenId;
  lang: Language;
  compact?: boolean;
  onSelectScreen?: (screen: ScreenId) => void;
}

export function AppScreenPreview({
  screen,
  lang,
  compact = false,
  onSelectScreen,
}: AppScreenPreviewProps) {
  const isAr = lang === 'ar';

  const navGroups: Array<{
    group: string;
    items: Array<{ id: string; target?: ScreenId; label: string; icon: typeof LayoutGrid }>;
  }> = [
    {
      group: isAr ? 'نظرة عامة' : 'OVERVIEW',
      items: [
        {
          id: 'dashboard',
          target: 'dashboard',
          label: isAr ? 'لوحة التحكم' : 'Dashboard',
          icon: LayoutGrid,
        },
      ],
    },
    {
      group: isAr ? 'التشغيل' : 'OPERATIONS',
      items: [
        { id: 'map', label: isAr ? 'خريطة المنتزه' : 'Park Map', icon: MapPin },
        {
          id: 'huts',
          target: 'huts',
          label: isAr ? 'الحجوزات' : 'Bookings',
          icon: CalendarDays,
        },
        {
          id: 'tickets',
          target: 'tickets',
          label: isAr ? 'الدخول والتذاكر' : 'Entrance & Tickets',
          icon: Ticket,
        },
      ],
    },
    {
      group: isAr ? 'المرافق' : 'FACILITIES',
      items: [
        { id: 'huts-list', target: 'huts', label: isAr ? 'الأكواخ' : 'Huts', icon: Home },
        {
          id: 'furniture',
          target: 'furniture',
          label: isAr ? 'تأجير الطاولات' : 'Furniture Rentals',
          icon: Armchair,
        },
      ],
    },
    {
      group: isAr ? 'الإدارة' : 'ADMINISTRATION',
      items: [
        {
          id: 'employees',
          target: 'employees',
          label: isAr ? 'الموظفون' : 'Employees',
          icon: Users,
        },
        {
          id: 'finance',
          target: 'finance',
          label: isAr ? 'المالية' : 'Finance',
          icon: Banknote,
        },
        {
          id: 'reports',
          target: 'finance',
          label: isAr ? 'التقارير' : 'Reports',
          icon: BarChart3,
        },
        { id: 'settings', label: isAr ? 'الإعدادات' : 'Settings', icon: Settings },
      ],
    },
  ];

  const screenTitles: Record<ScreenId, string> = {
    dashboard: isAr ? 'لوحة التحكم' : 'Dashboard',
    huts: isAr ? 'حجوزات الأكواخ' : 'Bookings',
    tickets: isAr ? 'الدخول والتذاكر' : 'Entrance & Tickets',
    furniture: isAr ? 'تأجير الطاولات' : 'Furniture Rentals',
    employees: isAr ? 'الموظفون والرواتب' : 'Employees',
    finance: isAr ? 'المالية والمصاريف' : 'Finance',
  };

  return (
    <div
      className="w-full bg-[#F4F7FB] text-[#0F172A] border border-slate-200/90 rounded-lg overflow-hidden text-start shadow-sm"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className={`flex ${compact ? 'min-h-[390px]' : 'min-h-[440px]'}`}>
        {/* Cobalt-accented Sidebar matching the Merryland Park app */}
        <aside
          className={`hidden ${
            compact ? 'md:flex md:w-44' : 'lg:flex lg:w-48'
          } shrink-0 flex-col justify-between bg-white border-e border-slate-200 p-3`}
        >
          <div>
            <div className="px-2 py-1 mb-3 flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-slate-900">
                {isAr ? 'منتزه مرح لاند' : 'MERRYLAND PARK'}
              </span>
            </div>

            <div className="space-y-3">
              {navGroups.map((grp) => (
                <div key={grp.group}>
                  <div className="px-2 mb-1 text-[10px] font-semibold tracking-wide text-slate-400">
                    {grp.group}
                  </div>
                  <div className="space-y-0.5">
                    {grp.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = item.id === screen;
                      const isClickable = Boolean(item.target && onSelectScreen);

                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={!isClickable}
                          onClick={() => item.target && onSelectScreen?.(item.target)}
                          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors text-start ${
                            isActive
                              ? 'bg-[#2563EB] text-white'
                              : isClickable
                                ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer'
                                : 'text-slate-400 cursor-default'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-200">
            <div className="text-[10px] text-slate-500 mb-1.5">
              {isAr ? 'تاريخ التشغيل' : 'Operational Date'}
            </div>
            <div className="flex items-center justify-between border border-slate-200 rounded-md px-2 py-1 bg-slate-50 text-[11px] font-mono-tabular text-slate-800">
              <ChevronRight className={`w-3 h-3 text-slate-400 ${!isAr && 'rotate-180'}`} />
              <span dir="ltr">2026-12-09</span>
              <ChevronLeft className={`w-3 h-3 text-slate-400 ${!isAr && 'rotate-180'}`} />
            </div>
          </div>
        </aside>

        {/* Main Workspace Canvas */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* App Top Bar */}
          <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-slate-900 truncate">
              {screenTitles[screen]}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 text-[11px] text-slate-500">
                <Search className="w-3 h-3" />
                <span>{isAr ? 'بحث سريع...' : 'Search or jump...'}</span>
              </div>
              <div className="hidden sm:flex items-center border border-slate-200 rounded-md p-0.5 bg-slate-50 text-[10px] font-medium">
                <span className="px-2 py-0.5 rounded bg-white text-slate-900 shadow-2xs">
                  {isAr ? 'المالك' : 'Owner'}
                </span>
                <span className="px-2 py-0.5 text-slate-500">
                  {isAr ? 'المدير' : 'Manager'}
                </span>
              </div>
              <div className="w-6 h-6 rounded-full bg-[#2563EB] text-white text-[11px] font-semibold flex items-center justify-center">
                {isAr ? 'ط' : 'T'}
              </div>
            </div>
          </div>

          {/* Screen Body */}
          <div className="p-3.5 sm:p-4 space-y-3 flex-1 overflow-hidden">
            {screen === 'dashboard' && <DashboardScreen isAr={isAr} compact={compact} />}
            {screen === 'huts' && <HutsScreen isAr={isAr} />}
            {screen === 'tickets' && <TicketsScreen isAr={isAr} />}
            {screen === 'furniture' && <FurnitureScreen isAr={isAr} />}
            {screen === 'employees' && <EmployeesScreen isAr={isAr} />}
            {screen === 'finance' && <FinanceScreen isAr={isAr} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardScreen({ isAr, compact }: { isAr: boolean; compact: boolean }) {
  const kpis = [
    {
      label: isAr ? 'إيراد اليوم' : 'REVENUE TODAY',
      value: isAr ? '1,850 د.ل' : '$398',
      sub: isAr ? 'الصافي 1,320 د.ل' : 'Net $278',
    },
    {
      label: isAr ? 'زوار اليوم' : 'VISITORS TODAY',
      value: '69',
      sub: isAr ? '24 بوابة · 45 حجز' : '24 gate · 45 booked',
    },
    {
      label: isAr ? 'الأكواخ المتاحة' : 'HUTS AVAILABLE',
      value: '8 / 14',
      sub: isAr ? '3 مشغول · 2 محجوز' : '3 Occupied · 2 Reserved',
    },
    {
      label: isAr ? 'الرصيد المتبقي' : 'OUTSTANDING',
      value: isAr ? '2,090 د.ل' : '$2,090',
      sub: isAr ? '34 طقم متاح' : '34 sets available',
    },
  ];

  const schedule = [
    {
      ref: 'BK-2026-101',
      guest: isAr ? 'طارق المنصور' : 'Tariq Al-Mansoor',
      hut: 'H-01',
      due: isAr ? '0 د.ل' : '$0',
      status: isAr ? 'وصل' : 'Arrived',
      tone: 'text-emerald-700',
    },
    {
      ref: 'BK-2026-102',
      guest: isAr ? 'فارس الحداد' : 'Faris Haddad',
      hut: 'H-02',
      due: isAr ? '150 د.ل' : '$50',
      status: isAr ? 'مؤكد' : 'Confirmed',
      tone: 'text-[#2563EB]',
    },
    {
      ref: 'BK-2026-103',
      guest: isAr ? 'سميرة يوسف' : 'Samira Youssef',
      hut: 'H-03',
      due: isAr ? '0 د.ل' : '$0',
      status: isAr ? 'وصل' : 'Arrived',
      tone: 'text-emerald-700',
    },
  ];

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-semibold text-[#2563EB] tracking-wide">
            {isAr ? 'الأربعاء، 9 ديسمبر' : 'WEDNESDAY, DECEMBER 9'}
          </div>
          <div className="text-base font-bold text-slate-900">
            {isAr ? 'مساء الخير، طارق' : 'Good afternoon, Tariq'}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#2563EB] text-white text-[11px] font-medium">
            <Plus className="w-3 h-3" />
            {isAr ? 'حجز جديد' : 'New Booking'}
          </span>
          <span className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 text-[11px] font-medium">
            {isAr ? 'تذكرة دخول' : 'Gate Entry'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white border border-slate-200 rounded-lg p-3">
            <div className="text-[10px] font-medium text-slate-500">{kpi.label}</div>
            <div className="text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
              {kpi.value}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5 tabular-nums">{kpi.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-semibold text-slate-900">
              {isAr ? 'التدفق النقدي (7 أيام)' : '7-Day Cash Flow'}
            </div>
            <span className="text-[10px] font-medium text-[#2563EB]">
              {isAr ? 'التقارير' : 'Reports'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end pt-1">
            <div className="h-20 flex items-end justify-between gap-2 px-2 pb-1 border-b border-slate-200">
              {[
                { day: '12-06', inc: 68, exp: 18 },
                { day: '12-07', inc: 42, exp: 12 },
                { day: '12-08', inc: 84, exp: 20 },
                { day: '12-09', inc: 92, exp: 28 },
              ].map((bar) => (
                <div key={bar.day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex items-end justify-center gap-1 h-14">
                    <div
                      className="w-2.5 bg-[#2563EB] rounded-t-xs"
                      style={{ height: `${bar.inc}%` }}
                    />
                    <div
                      className="w-2.5 bg-slate-200 rounded-t-xs"
                      style={{ height: `${bar.exp}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono-tabular text-slate-500">{bar.day}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 text-[11px]">
              {[
                {
                  name: isAr ? 'تذاكر الدخول' : 'Entrance tickets',
                  val: isAr ? '1,120 د.ل' : '$448.50',
                },
                {
                  name: isAr ? 'حجوزات الأكواخ' : 'Hut reservations',
                  val: isAr ? '795 د.ل' : '$265',
                },
                {
                  name: isAr ? 'تأجير الطاولات' : 'Furniture rentals',
                  val: isAr ? '135 د.ل' : '$45',
                },
              ].map((row) => (
                <div key={row.name} className="flex items-center justify-between gap-2">
                  <span className="text-slate-600 truncate">{row.name}</span>
                  <span className="font-mono-tabular font-medium text-slate-900">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-5 bg-white border border-slate-200 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-semibold text-slate-900">
              {isAr ? 'قائمة المتابعة' : 'Action Queue'}
            </div>
            <span className="text-[10px] text-slate-500 tabular-nums">
              {isAr ? '3 مهام' : '3 open'}
            </span>
          </div>
          <div className="space-y-2">
            {[
              {
                title: isAr ? '2 حجوزات برصيد متبقي' : '2 Unsettled Balances',
                sub: isAr ? '300 د.ل مستحقة اليوم' : '$100 due today',
                btn: isAr ? 'الحجوزات' : 'Bookings',
              },
              {
                title: isAr ? 'كـوخ H-04 و H-14 للتجهيز' : '2 Huts Awaiting Cleaning',
                sub: 'H-04, H-14',
                btn: isAr ? 'الأكواخ' : 'Huts',
              },
              {
                title: isAr ? 'صيانة كوخ H-06' : 'H-06 Maintenance',
                sub: isAr ? 'فحص مظلة وإضاءة' : 'Scheduled awning check',
                btn: isAr ? 'الخريطة' : 'Map',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5 first:border-t-0 first:pt-0"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-slate-900 truncate">
                    {item.title}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">{item.sub}</div>
                </div>
                <span className="shrink-0 px-2 py-0.5 border border-slate-200 rounded text-[10px] text-slate-700">
                  {item.btn}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-3 py-2 border-b border-slate-200 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-900">
              {isAr ? 'جدول حجوزات اليوم' : "Today's Schedule"}
            </span>
            <span className="text-[10px] font-medium text-[#2563EB]">
              {isAr ? 'عرض الكل' : 'View all'}
            </span>
          </div>
          <table className="w-full text-[11px]">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-1.5 px-3 text-start font-medium">{isAr ? 'المرجع' : 'Ref'}</th>
                <th className="py-1.5 px-3 text-start font-medium">{isAr ? 'العميل' : 'Guest'}</th>
                <th className="py-1.5 px-3 text-start font-medium">{isAr ? 'الكوخ' : 'Resource'}</th>
                <th className="py-1.5 px-3 text-start font-medium">{isAr ? 'المتبقي' : 'Due'}</th>
                <th className="py-1.5 px-3 text-start font-medium">{isAr ? 'الحالة' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schedule.map((row) => (
                <tr key={row.ref}>
                  <td className="py-1.5 px-3 font-mono-tabular text-[#2563EB]" dir="ltr">
                    {row.ref}
                  </td>
                  <td className="py-1.5 px-3 font-medium text-slate-900">{row.guest}</td>
                  <td className="py-1.5 px-3 font-mono-tabular text-slate-600">{row.hut}</td>
                  <td className="py-1.5 px-3 font-mono-tabular text-slate-900">{row.due}</td>
                  <td className={`py-1.5 px-3 font-medium ${row.tone}`}>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function HutsScreen({ isAr }: { isAr: boolean }) {
  const [selectedRef, setSelectedRef] = useState('BK-2026-101');

  const bookings = [
    {
      ref: 'BK-2026-101',
      guest: isAr ? 'طارق المنصور' : 'Tariq Al-Mansoor',
      phone: '+218 91-2348810',
      hut: isAr ? 'H-01 · المسبح 01' : 'H-01 · Poolside 01',
      date: '2026-12-09',
      guests: isAr ? '6 كبار · 5 أطفال' : '6A · 5C',
      paid: isAr ? '380 / 380 د.ل' : '$125 / $125',
      total: isAr ? '380 د.ل' : '$125',
      balance: isAr ? '0 د.ل' : '$0',
      payment: isAr ? 'مدفوع' : 'Paid',
      status: isAr ? 'وصل' : 'Arrived',
      notes: isAr
        ? 'حجز عائلي. 4 كراسي أساسية + طقمين إضافيين.'
        : 'Family reunion. 4 chairs + 2 extra sets delivered.',
      paidTone: 'text-emerald-700',
    },
    {
      ref: 'BK-2026-102',
      guest: isAr ? 'فارس الحداد' : 'Faris Haddad',
      phone: '+218 92-7129034',
      hut: isAr ? 'H-02 · المسبح 02' : 'H-02 · Poolside 02',
      date: '2026-12-09',
      guests: isAr ? '4 كبار · 3 أطفال' : '4A · 3C',
      paid: isAr ? '150 / 300 د.ل' : '$50 / $100',
      total: isAr ? '300 د.ل' : '$100',
      balance: isAr ? '150 د.ل' : '$50',
      payment: isAr ? 'جزئية' : 'Partial',
      status: isAr ? 'مؤكد' : 'Confirmed',
      notes: isAr
        ? 'تم دفع العربون، والباقي عند الوصول.'
        : 'Deposit paid by phone. Balance due on arrival.',
      paidTone: 'text-amber-700',
    },
    {
      ref: 'BK-2026-103',
      guest: isAr ? 'سميرة يوسف' : 'Samira Youssef',
      phone: '+218 91-6451920',
      hut: isAr ? 'H-03 · المسبح 03' : 'H-03 · Poolside 03',
      date: '2026-12-09',
      guests: isAr ? '5 كبار · 4 أطفال' : '5A · 4C',
      paid: isAr ? '420 / 420 د.ل' : '$140 / $140',
      total: isAr ? '420 د.ل' : '$140',
      balance: isAr ? '0 د.ل' : '$0',
      payment: isAr ? 'مدفوع' : 'Paid',
      status: isAr ? 'وصل' : 'Arrived',
      notes: isAr
        ? 'تم تسليم الكوخ ودفع كامل المبلغ.'
        : 'Checked in and settled in full via card.',
      paidTone: 'text-emerald-700',
    },
    {
      ref: 'BK-2026-104',
      guest: isAr ? 'ليلى ناصر' : 'Layla Nasser',
      phone: '+218 94-4806611',
      hut: isAr ? 'H-07 · الحديقة 07' : 'H-07 · Chalet 07',
      date: '2026-12-09',
      guests: isAr ? '3 كبار · 2 أطفال' : '3A · 2C',
      paid: isAr ? '90 / 240 د.ل' : '$30 / $80',
      total: isAr ? '240 د.ل' : '$80',
      balance: isAr ? '150 د.ل' : '$50',
      payment: isAr ? 'جزئية' : 'Partial',
      status: isAr ? 'معلق' : 'Pending',
      notes: isAr ? 'وصول متوقع الساعة 2:00 ظهراً.' : 'Expected arrival at 2:00 PM.',
      paidTone: 'text-amber-700',
    },
  ];

  const active = bookings.find((b) => b.ref === selectedRef) ?? bookings[0];

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-base font-bold text-slate-900">
            {isAr ? 'حجوزات الأكواخ والجلسات' : 'Bookings'}
          </div>
          <div className="text-xs text-slate-500">
            {isAr
              ? 'اضغط على أي حجز لمعاينة تفاصيل العميل والدفعات.'
              : 'Click any row to inspect customer details and remaining balance.'}
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#2563EB] text-white text-[11px] font-medium">
          <Plus className="w-3 h-3" />
          {isAr ? 'حجز جديد' : 'New Booking'}
        </span>
      </div>

      <div className="space-y-3">
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-[11px]">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'المرجع' : 'Ref'}</th>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'العميل' : 'Customer'}</th>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'الكوخ' : 'Resource'}</th>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'الإجمالي' : 'Total'}</th>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'الدفع' : 'Payment'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((b) => {
                const isSelected = b.ref === active.ref;
                return (
                  <tr
                    key={b.ref}
                    onClick={() => setSelectedRef(b.ref)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#2563EB]/6' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td
                      className="py-2 px-3 font-mono-tabular text-[#2563EB] font-medium whitespace-nowrap"
                      dir="ltr"
                    >
                      {b.ref}
                    </td>
                    <td className="py-2 px-3 font-medium text-slate-900 whitespace-nowrap">
                      {b.guest}
                    </td>
                    <td className="py-2 px-3 text-slate-600 whitespace-nowrap">{b.hut}</td>
                    <td className="py-2 px-3 font-mono-tabular font-medium text-slate-900 whitespace-nowrap">
                      {b.total}
                    </td>
                    <td className={`py-2 px-3 font-medium whitespace-nowrap ${b.paidTone}`}>
                      {b.payment}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected Booking Inspector Bar */}
        <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
              <span className="font-mono-tabular text-[#2563EB] font-semibold whitespace-nowrap" dir="ltr">
                {active.ref}
              </span>
              <span className="text-slate-300">·</span>
              <span className="font-semibold text-slate-900 whitespace-nowrap">{active.guest}</span>
              <span className="text-slate-300">·</span>
              <span className="font-mono-tabular text-slate-500 whitespace-nowrap" dir="ltr">
                {active.phone}
              </span>
            </div>
            <p className="text-[11px] text-slate-600">{active.notes}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] shrink-0">
            <div>
              <div className="text-[10px] text-slate-500">{isAr ? 'المدفوع' : 'Paid'}</div>
              <div className="font-mono-tabular font-medium text-slate-900 whitespace-nowrap">
                {active.paid}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500">{isAr ? 'المتبقي' : 'Balance'}</div>
              <div className={`font-mono-tabular font-semibold whitespace-nowrap ${active.paidTone}`}>
                {active.balance}
              </div>
            </div>
            <span className="px-3 py-1.5 bg-[#2563EB] rounded-md text-[11px] font-medium text-white whitespace-nowrap">
              {isAr ? 'تأكيد الوصول' : 'Complete Visit'}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function TicketsScreen({ isAr }: { isAr: boolean }) {
  const [session, setSession] = useState<'day' | 'evening'>('day');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(2);

  const adultPrice = isAr ? (session === 'day' ? 15 : 10) : session === 'day' ? 12 : 9;
  const childPrice = isAr ? (session === 'day' ? 10 : 7) : session === 'day' ? 7 : 5;
  const total = calculateGateTicketTotal(adults, children, adultPrice, childPrice);

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-lg p-3.5">
        <div className="text-base font-bold text-slate-900">
          {isAr ? 'الدخول والتذاكر' : 'Entrance & Tickets'}
        </div>
        <div className="text-xs text-slate-500">
          {isAr
            ? 'تسجيل دخول الزوار للفترتين النهارية والمسائية وإصدار الإيصالات.'
            : 'Daytime & evening public gate admissions and printable receipts.'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-3.5 space-y-3">
          <div className="text-xs font-semibold text-slate-900">
            {isAr ? 'شباك التذاكر' : 'Gate Counter'}
          </div>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-md text-[11px] font-medium text-center">
            <button
              type="button"
              onClick={() => setSession('day')}
              className={`py-1 rounded transition-colors cursor-pointer ${
                session === 'day' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
              }`}
            >
              {isAr ? 'الفترة النهارية' : 'Daytime Public'}
            </button>
            <button
              type="button"
              onClick={() => setSession('evening')}
              className={`py-1 rounded transition-colors cursor-pointer ${
                session === 'evening' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
              }`}
            >
              {isAr ? 'الفترة المسائية' : 'Evening Public'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-[11px]">
            <div className="border border-slate-200 rounded-md p-2 bg-slate-50">
              <div className="text-[10px] text-slate-500 mb-1.5">
                {isAr ? `كبار (${adultPrice} د.ل)` : `Adults ($${adultPrice})`}
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease adults"
                  onClick={() => setAdults((n) => Math.max(0, n - 1))}
                  className="w-6 h-6 rounded border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-mono-tabular font-bold text-sm text-slate-900">{adults}</span>
                <button
                  type="button"
                  aria-label="Increase adults"
                  onClick={() => setAdults((n) => n + 1)}
                  className="w-6 h-6 rounded border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="border border-slate-200 rounded-md p-2 bg-slate-50">
              <div className="text-[10px] text-slate-500 mb-1.5">
                {isAr ? `أطفال (${childPrice} د.ل)` : `Children ($${childPrice})`}
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease children"
                  onClick={() => setChildren((n) => Math.max(0, n - 1))}
                  className="w-6 h-6 rounded border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-mono-tabular font-bold text-sm text-slate-900">{children}</span>
                <button
                  type="button"
                  aria-label="Increase children"
                  onClick={() => setChildren((n) => n + 1)}
                  className="w-6 h-6 rounded border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <div>
              <div className="text-[10px] text-slate-500">
                {isAr ? `الإجمالي (${adults + children})` : `Total (${adults + children})`}
              </div>
              <div className="text-base font-bold font-mono-tabular text-slate-900">
                {isAr ? `${total} د.ل` : `$${total}`}
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-md bg-[#2563EB] text-white text-[11px] font-medium">
              {isAr ? 'إصدار تذكرة' : 'Issue Ticket'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-3 py-2.5 border-b border-slate-200 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-900">
              {isAr ? 'أحدث التذاكر الصادرة' : 'Recent Tickets'}
            </span>
            <span className="text-[10px] text-slate-500">{isAr ? 'الأحدث أولاً' : 'Latest first'}</span>
          </div>
          <table className="w-full text-[11px]">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'الإيصال' : 'Receipt'}</th>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'الزائر' : 'Visitor'}</th>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'العدد' : 'Guests'}</th>
                <th className="py-2 px-3 text-start font-medium">{isAr ? 'المبلغ' : 'Amount'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                {
                  id: 'TK-9041',
                  name: isAr ? 'عائلة من البوابة' : 'Walk-in Family Group',
                  count: isAr ? '4 كبار · 5 أطفال' : '4A · 5C',
                  amount: isAr ? '110 د.ل' : '$83',
                },
                {
                  id: 'TK-9042',
                  name: isAr ? 'هشام وعائلته' : 'Hisham & Family',
                  count: isAr ? '2 كبار · 3 أطفال' : '2A · 3C',
                  amount: isAr ? '60 د.ل' : '$45',
                },
                {
                  id: 'TK-9043',
                  name: isAr ? 'زوار البوابة' : 'Walk-in Visitors',
                  count: isAr ? '6 كبار · 4 أطفال' : '6A · 4C',
                  amount: isAr ? '130 د.ل' : '$100',
                },
                {
                  id: 'TK-9044',
                  name: isAr ? 'دخول الفترة المسائية' : 'Evening Public Guests',
                  count: isAr ? '14 كبار · 18 طفل' : '14A · 18C',
                  amount: isAr ? '385 د.ل' : '$220.50',
                },
              ].map((t) => (
                <tr key={t.id}>
                  <td className="py-2.5 px-3 font-mono-tabular text-slate-600" dir="ltr">
                    {t.id}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-slate-900">{t.name}</td>
                  <td className="py-2.5 px-3 font-mono-tabular text-slate-600">{t.count}</td>
                  <td className="py-2.5 px-3 font-mono-tabular font-semibold text-slate-900">
                    {t.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function FurnitureScreen({ isAr }: { isAr: boolean }) {
  return (
    <>
      <div className="bg-white border border-slate-200 rounded-lg p-3.5">
        <div className="text-base font-bold text-slate-900">
          {isAr ? 'تأجير الطاولات والكراسي' : 'Furniture Rentals'}
        </div>
        <div className="text-xs text-slate-500">
          {isAr
            ? 'مخزون أطقم الطاولات والكراسي (طاولة + 4 كراسي) وإضافات الأكواخ.'
            : 'Table + 4 chair set inventory, hut add-ons, and evening public rentals.'}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {[
          { label: isAr ? 'إجمالي المخزون' : 'TOTAL INVENTORY', val: '45' },
          { label: isAr ? 'المتاح الآن' : 'AVAILABLE', val: '34', tone: 'text-emerald-700' },
          { label: isAr ? 'مؤجر اليوم' : 'ALLOCATED TODAY', val: '9' },
          { label: isAr ? 'تالف / مفقود' : 'DAMAGED / MISSING', val: '2', tone: 'text-red-600' },
        ].map((k) => (
          <div key={k.label} className="bg-white border border-slate-200 rounded-lg p-3">
            <div className="text-[10px] font-medium text-slate-500">{k.label}</div>
            <div className={`text-lg font-bold mt-0.5 tabular-nums ${k.tone || 'text-slate-900'}`}>
              {k.val}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-3.5 py-2.5 border-b border-slate-200 text-xs font-semibold text-slate-900">
          {isAr ? 'سجل التأجير اليومي' : 'Rental Log'}
        </div>
        <table className="w-full text-[11px]">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'المرجع' : 'Ref'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'العميل' : 'Customer'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الربط' : 'Context'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الأطقم' : 'Sets'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الحالة' : 'Status'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              {
                ref: 'FR-501',
                name: isAr ? 'طارق المنصور' : 'Tariq Al-Mansoor',
                ctx: isAr ? 'مرتبط بكوخ (H-01)' : 'Attached to Hut (H-01)',
                sets: '2 (2T+8C)',
                status: isAr ? 'تم التسليم' : 'Delivered',
                tone: 'text-[#2563EB]',
              },
              {
                ref: 'FR-502',
                name: isAr ? 'فارس الحداد' : 'Faris Haddad',
                ctx: isAr ? 'مرتبط بكوخ (H-02)' : 'Attached to Hut (H-02)',
                sets: '1 (1T+4C)',
                status: isAr ? 'بانتظار التسليم' : 'Pending delivery',
                tone: 'text-amber-700',
              },
              {
                ref: 'FR-503',
                name: isAr ? 'زيد الشريف' : 'Zaid Al-Sharif',
                ctx: isAr ? 'الفترة المسائية' : 'Evening Public',
                sets: '3 (3T+12C)',
                status: isAr ? 'محجوز' : 'Reserved',
                tone: 'text-slate-600',
              },
              {
                ref: 'FR-504',
                name: isAr ? 'مها سليمان' : 'Maha Suleiman',
                ctx: isAr ? 'الفترة المسائية' : 'Evening Public',
                sets: '2 (2T+8C)',
                status: isAr ? 'تم الاسترجاع' : 'Collected',
                tone: 'text-emerald-700',
              },
            ].map((r) => (
              <tr key={r.ref}>
                <td className="py-2.5 px-3 font-mono-tabular text-slate-600" dir="ltr">
                  {r.ref}
                </td>
                <td className="py-2.5 px-3 font-medium text-slate-900">{r.name}</td>
                <td className="py-2.5 px-3 text-slate-600">{r.ctx}</td>
                <td className="py-2.5 px-3 font-mono-tabular text-slate-900" dir="ltr">
                  {r.sets}
                </td>
                <td className={`py-2.5 px-3 font-medium ${r.tone}`}>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function EmployeesScreen({ isAr }: { isAr: boolean }) {
  const staff = [
    {
      id: 'EMP-01',
      name: isAr ? 'كريم المصري' : 'Kareem Al-Masri',
      role: isAr ? 'مشرف تشغيل أول' : 'Operations Supervisor',
      shift: '08:30 - 17:30',
      salary: isAr ? '2,400 د.ل' : '$1,850',
      status: isAr ? 'حاضر · 08:25' : 'Present · 08:25',
      tone: 'text-emerald-700',
    },
    {
      id: 'EMP-02',
      name: isAr ? 'دينا الهاشمي' : 'Dina Al-Hashimi',
      role: isAr ? 'موظفة حجوزات وتذاكر' : 'Ticketing Clerk',
      shift: '09:00 - 18:00',
      salary: isAr ? '1,800 د.ل' : '$1,350',
      status: isAr ? 'حاضر · 08:54' : 'Present · 08:54',
      tone: 'text-emerald-700',
    },
    {
      id: 'EMP-03',
      name: isAr ? 'ياسر نبيل' : 'Yasser Nabil',
      role: isAr ? 'رئيس فريق المسابح' : 'Head Lifeguard',
      shift: '09:00 - 18:00',
      salary: isAr ? '2,000 د.ل' : '$1,500',
      status: isAr ? 'حاضر · 08:58' : 'Present · 08:58',
      tone: 'text-emerald-700',
    },
    {
      id: 'EMP-04',
      name: isAr ? 'بسام قاسم' : 'Bassam Qassem',
      role: isAr ? 'فني صيانة ومرافق' : 'Facilities Technician',
      shift: '08:00 - 17:00',
      salary: isAr ? '1,900 د.ل' : '$1,450',
      status: isAr ? 'متأخر · 08:38' : 'Late · 08:38',
      tone: 'text-amber-700',
    },
  ];

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-base font-bold text-slate-900">
            {isAr ? 'الموظفون والرواتب' : 'Employees'}
          </div>
          <div className="text-xs text-slate-500">
            {isAr
              ? 'ملفات طاقم العمل، متابعة الحضور اليومي، وصرف الرواتب.'
              : 'Staff roster, daily attendance tracking, and monthly payroll.'}
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#2563EB] text-white text-[11px] font-medium">
          <Plus className="w-3 h-3" />
          {isAr ? 'إضافة موظف' : 'Add Employee'}
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <table className="w-full text-[11px]">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الرقم' : 'ID'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الموظف' : 'Employee'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الدور الوظيفي' : 'Role'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الدوام' : 'Shift'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الراتب' : 'Salary'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الحضور' : 'Attendance'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {staff.map((emp) => (
              <tr key={emp.id}>
                <td className="py-2.5 px-3 font-mono-tabular text-slate-500" dir="ltr">
                  {emp.id}
                </td>
                <td className="py-2.5 px-3 font-medium text-slate-900">{emp.name}</td>
                <td className="py-2.5 px-3 text-slate-600">{emp.role}</td>
                <td className="py-2.5 px-3 font-mono-tabular text-slate-600" dir="ltr">
                  {emp.shift}
                </td>
                <td className="py-2.5 px-3 font-mono-tabular font-semibold text-slate-900">
                  {emp.salary}
                </td>
                <td className={`py-2.5 px-3 font-medium font-mono-tabular ${emp.tone}`}>
                  {emp.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function FinanceScreen({ isAr }: { isAr: boolean }) {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const rows = [
    {
      date: '12-09 09:18',
      desc: isAr ? 'تذاكر بوابة TK-9041' : 'Walk-in Admission TK-9041',
      method: isAr ? 'نقدي' : 'Cash',
      amount: isAr ? '+250 د.ل' : '+$83',
      type: 'income' as const,
      tone: 'text-emerald-700',
    },
    {
      date: '12-09 09:35',
      desc: isAr ? 'تسوية حجز كوخ BK-2026-101' : 'Arrival balance · BK-2026-101',
      method: isAr ? 'نقدي' : 'Cash',
      amount: isAr ? '+380 د.ل' : '+$125',
      type: 'income' as const,
      tone: 'text-emerald-700',
    },
    {
      date: '12-09 10:25',
      desc: isAr ? 'شراء كلور وصيانة مظلة H-06' : 'Pool chlorine & H-06 sealants',
      method: isAr ? 'نقدي' : 'Cash',
      amount: isAr ? '-180 د.ل' : '-$78',
      type: 'expense' as const,
      tone: 'text-red-600',
    },
    {
      date: '12-09 11:45',
      desc: isAr ? 'تأجير طاولات FR-503 (3 أطقم)' : 'Furniture Rental FR-503 (3 sets)',
      method: isAr ? 'بطاقة' : 'Card',
      amount: isAr ? '+135 د.ل' : '+$45',
      type: 'income' as const,
      tone: 'text-emerald-700',
    },
  ];

  const visibleRows = filter === 'all' ? rows : rows.filter((r) => r.type === filter);

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-base font-bold text-slate-900">
            {isAr ? 'المصاريف والتقارير المالية' : 'Finance'}
          </div>
          <div className="text-xs text-slate-500">
            {isAr
              ? 'سجل الإيرادات والمصاريف اليومية وإغلاق الصندوق.'
              : 'Park-wide income, expenses ledger, and daily cash closing.'}
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 text-[11px] font-medium">
          <Download className="w-3 h-3" />
          {isAr ? 'تصدير CSV' : 'Export CSV'}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {[
          {
            label: isAr ? 'الإيرادات' : 'INCOME',
            val: isAr ? '3,625 د.ل' : '$1,208.50',
            tone: 'text-emerald-700',
          },
          {
            label: isAr ? 'المصاريف' : 'EXPENSES',
            val: isAr ? '360 د.ل' : '$120',
            tone: 'text-red-600',
          },
          {
            label: isAr ? 'صافي التدفق' : 'NET CASHFLOW',
            val: isAr ? '3,265 د.ل' : '$1,088.50',
            tone: 'text-slate-900',
          },
          {
            label: isAr ? 'المستحقات' : 'RECEIVABLES',
            val: isAr ? '2,090 د.ل' : '$2,090',
            tone: 'text-slate-900',
          },
        ].map((k) => (
          <div key={k.label} className="bg-white border border-slate-200 rounded-lg p-3">
            <div className="text-[10px] font-medium text-slate-500">{k.label}</div>
            <div className={`text-lg font-bold mt-0.5 tabular-nums ${k.tone}`}>{k.val}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-3.5 py-2.5 border-b border-slate-200 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-900">
            {isAr ? 'دفتر العمليات اليومي' : 'Transaction Ledger'}
          </span>
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-md text-[10px] font-medium">
            {(['all', 'income', 'expense'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  filter === key ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                }`}
              >
                {key === 'all'
                  ? isAr
                    ? 'الكل'
                    : 'All'
                  : key === 'income'
                    ? isAr
                      ? 'دخل'
                      : 'Income'
                    : isAr
                      ? 'مصروف'
                      : 'Expense'}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full text-[11px]">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الوقت' : 'Date'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'البيان' : 'Description'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'الطريقة' : 'Method'}</th>
              <th className="py-2 px-3 text-start font-medium">{isAr ? 'المبلغ' : 'Amount'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleRows.map((tx) => (
              <tr key={tx.date}>
                <td className="py-2.5 px-3 font-mono-tabular text-slate-500" dir="ltr">
                  {tx.date}
                </td>
                <td className="py-2.5 px-3 font-medium text-slate-900">{tx.desc}</td>
                <td className="py-2.5 px-3 text-slate-600">{tx.method}</td>
                <td className={`py-2.5 px-3 font-mono-tabular font-semibold ${tx.tone}`} dir="ltr">
                  {tx.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
