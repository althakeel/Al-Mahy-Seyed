import { homepageContent } from "@/lib/homepage-content";
import type { Locale } from "@/lib/translations";
import Link from "next/link";

export default function WhyChooseAlmahy({ locale }: { locale: Locale }) {
  const copy = homepageContent[locale];
  return (
    <section className="bg-[#F3F1EE] px-4 py-12 text-center text-[#160A0A] md:px-8 md:py-16">
      <h2 className="text-3xl font-bold md:text-4xl">{copy.whyTitle}</h2>
      <div className="mx-auto mt-10 flex max-w-[1250px] flex-wrap justify-center gap-6">
        {copy.why.map(({ title, description }, index) => (
          <div key={title} className="w-full rounded-xl border-t-[3px] border-[#B38D42] bg-white p-7 text-start md:w-[calc((100%-1.5rem)/2)] md:p-8 lg:w-[calc((100%-3rem)/3)]">
            <span aria-hidden dir="ltr" className="inline-block text-6xl leading-none text-[#B38D42]" style={{ fontFamily: "Georgia, serif" }}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 text-xl font-bold">{title}</h3>
            <p className="mt-3 leading-7 text-[#160A0A]/75">{description}</p>
          </div>
        ))}
      </div>
      <Link
        href={`/${locale}/contact`}
        className="hero-btn-glow-solid mt-10 inline-flex min-h-[52px] items-center justify-center rounded-md bg-[#B38D42] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9A7635] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B38D42]"
      >
        {locale === "ar" ? "اطلب استشارة" : "Request a Consultation"}
      </Link>
    </section>
  );
}
