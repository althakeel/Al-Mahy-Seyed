import Link from 'next/link';
import type { Locale } from '@/lib/translations';

export default function CourtFeesCta({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';

  return (
    <section className="bg-[#F7F4EE] py-16 md:py-20" dir={isAr ? 'rtl' : 'ltr'} aria-labelledby="court-fees-cta-title">
      <div className="ed-container">
        <Link
          href={`/${locale}/court-fees-calculator`}
          className="group flex flex-col items-start gap-6 border border-[#DDD6C8] bg-white p-7 transition hover:border-[#B38D42] hover:shadow-[0_20px_50px_-30px_rgba(14,26,43,0.45)] sm:flex-row sm:items-center md:p-10"
        >
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0E1A2B] text-[#E8D5A8] transition group-hover:bg-[#B38D42] group-hover:text-white" aria-hidden>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="2.5" width="16" height="19" rx="2" />
              <rect x="7" y="5.5" width="10" height="4" rx="0.5" />
              <path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" strokeWidth="2.2" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="ed-eyebrow block">{isAr ? 'أداة مجانية' : 'Free tool'}</span>
            <span id="court-fees-cta-title" className="mt-3 block font-[family-name:var(--font-heading)] text-[clamp(24px,2.6vw,34px)] font-medium leading-tight text-[#0E1A2B] [html[lang=ar]_&]:font-bold">
              {isAr ? 'راجع رسوم المحاكم بدولة الإمارات' : 'Check UAE court fees'}
            </span>
            <span className="mt-2 block text-[15px] leading-7 text-[#0E1A2B]/70">
              {isAr
                ? 'حاسبة رسوم المحاكم: احسب رسوم القضايا في دبي وأبوظبي والشارقة ورأس الخيمة والمحاكم الاتحادية.'
                : 'Court fees calculator: estimate case fees in Dubai, Abu Dhabi, Sharjah, Ras Al Khaimah and the federal courts.'}
            </span>
          </span>
          <span className="ed-btn ed-btn-ink shrink-0">
            {isAr ? 'افتح الحاسبة' : 'Open the calculator'}
          </span>
        </Link>
      </div>
    </section>
  );
}
