import { homepageContent } from "@/lib/homepage-content";
import type { Locale } from "@/lib/translations";
import Link from "next/link";

export default function WhyChooseAlmahy({ locale }: { locale: Locale }) {
  const copy = homepageContent[locale];
  const isArabic = locale === "ar";

  return (
    <section className="bg-[#F7F4EE] py-20 text-[#0E1A2B] md:py-28">
      <div className="ed-container grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="ed-eyebrow">{isArabic ? "لماذا الماحي" : "Why Almahy"}</p>
          <h2 className="ed-title mt-6">{copy.whyTitle}</h2>
          <Link href={`/${locale}/contact`} className="ed-btn ed-btn-ink mt-10">
            {isArabic ? "اطلب استشارة" : "Request a Consultation"}
          </Link>
        </div>

        <ol className="border-t border-[#0E1A2B]/15">
          {copy.why.map(({ title, description }, index) => (
            <li
              key={title}
              className="group grid grid-cols-[64px_1fr] gap-5 border-b border-[#0E1A2B]/15 py-8 md:grid-cols-[96px_1fr] md:py-10"
            >
              <span
                aria-hidden
                dir="ltr"
                className="font-[family-name:var(--font-heading)] text-[44px] leading-none text-[#B38D42] [font-variant-numeric:lining-nums] md:text-[56px]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[26px] font-medium leading-tight [html[lang=ar]_&]:text-[22px] [html[lang=ar]_&]:font-bold">{title}</h3>
                <p className="mt-3 max-w-xl leading-7 text-[#0E1A2B]/70">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
