
import type { FaqItem } from '@/lib/faq-data';

interface ServiceFaqSectionProps {
  isArabic: boolean;
  items: FaqItem[];
}

export default function ServiceFaqSection({
  isArabic,
  items,
}: ServiceFaqSectionProps) {
  return (
    <section
      dir={isArabic ? 'rtl' : 'ltr'}
      className="bg-[#FAF8F5] py-10 md:py-14"
    >
      <div className="mx-auto max-w-[1000px] px-4 md:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B38D42]">
            {isArabic ? 'الأسئلة الشائعة' : 'FAQ'}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#0E1A2B] md:text-4xl">
            {isArabic
              ? 'الأسئلة المتكررة'
              : 'Frequently Asked Questions'}
          </h2>

          <div className="mx-auto mt-4 h-px w-16 bg-[#B38D42]/60" />
        </div>

        <div className="space-y-3">
          {items.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group overflow-hidden rounded-[14px] border border-[#B38D42]/20 bg-white open:border-[#B38D42]/50"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="font-semibold text-[#0E1A2B]">
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B38D42]/45 text-xl text-[#B38D42] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <div className="border-t border-[#B38D42]/15 px-5 py-4">
                <p className="text-[15px] leading-8 text-[#0E1A2B]/75">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
