import { homepageContent } from "@/lib/homepage-content";
import { FeatureIcon } from "./ServiceShowcaseBlock";
import WhyChooseAlmahy from "./WhyChooseAlmahy";
import HomeBlogs from "./HomeBlogs";

import Link from "next/link";
import { translations, Locale } from "@/lib/translations";

import FAQ from "@/components/FAQ";
import CourtFeesCta from "@/components/CourtFeesCta";
import ServicesSection from "@/components/ServicesSection";
import GoogleReviews from "@/components/GoogleReviews";
import Stats from "@/components/Stats";
import ClientLogosMarquee from "@/components/ClientLogosMarquee";
import HomeIndustriesStrip from "@/components/industries/HomeIndustriesStrip";
import AboutSectionWithVideo from "@/components/AboutSectionWithVideo";
import HeroLegalSearchPanel from "@/components/HeroLegalSearchPanel";
import HeroBackgroundSlider from "@/components/HeroBackgroundSlider";
import GlobalNetworkSection from "@/components/GlobalNetworkSection";
import LinkedInFeedSection from "@/components/linkedin/LinkedInFeedSection";
import { getHeroSlides } from "@/lib/hero-slides";

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

interface HomePageProps {
  locale: Locale;
  latestNews?: React.ReactNode;
}

export default function HomePage({ locale, latestNews }: HomePageProps) {
  const lang = locale;
  const isRTL = lang === "ar";
  const t = translations[lang];

  const heroSlides = getHeroSlides(lang);
  const copy = homepageContent[lang];
  const [profession, location] = copy.headline.split(" in ");
  const yearsCount = "15+";

  const credentials = isRTL
    ? [
        { value: yearsCount, label: "عامًا من الخبرة القانونية" },
        { value: String(copy.services.length), label: "مجالات خدمة متكاملة" },
        { value: "عربي · EN", label: "استشارات بلغتين" },
        { value: "دبي", label: "خدماتنا في جميع أنحاء الإمارات" },
      ]
    : [
        { value: yearsCount, label: "Years of legal excellence" },
        { value: String(copy.services.length), label: "Integrated service lines" },
        { value: "AR · EN", label: "Bilingual advisory" },
        { value: "Dubai", label: "Serving clients across the UAE" },
      ];

  return (
    <div dir={isRTL ? "rtl" : "ltr"} lang={lang} className="w-full overflow-x-hidden bg-[#F7F4EE]">
      {/* HERO — full-bleed editorial */}
      <section className="relative isolate flex min-h-[760px] w-full flex-col overflow-hidden bg-[#0A1422] md:min-h-[860px]">
        <HeroBackgroundSlider slides={heroSlides} activeIndex={0} isRTL={isRTL} />

        <div
          className="absolute inset-0"
          style={{
            background: isRTL
              ? "linear-gradient(270deg, rgba(8,16,30,0.94) 0%, rgba(8,16,30,0.80) 42%, rgba(8,16,30,0.45) 75%, rgba(8,16,30,0.30) 100%)"
              : "linear-gradient(90deg, rgba(8,16,30,0.94) 0%, rgba(8,16,30,0.80) 42%, rgba(8,16,30,0.45) 75%, rgba(8,16,30,0.30) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0A1422] via-[#0A1422]/70 to-transparent" aria-hidden="true" />

        <div className="relative z-10 flex flex-1 items-center pt-32 pb-14 md:pt-40">
          <div className="ed-container grid grid-cols-1 items-end gap-12 min-[1101px]:grid-cols-[minmax(0,1fr)_400px]">
            <div className="hero-fade-up text-start">
              <p className="ed-eyebrow">{copy.tagline}</p>

              <h1 className="mt-7 max-w-[820px] text-[clamp(44px,6vw,84px)] font-medium leading-[0.98] text-white [html[lang=ar]_&]:font-bold [html[lang=ar]_&]:leading-[1.3] [html[lang=ar]_&]:text-[clamp(38px,5vw,72px)]">
                {isRTL || !location ? copy.headline : (
                  <>
                    {profession}
                    <span className="mt-2 block italic text-[#E8D5A8]">in {location}</span>
                  </>
                )}
              </h1>

              <p className="mt-8 max-w-[560px] text-[15.5px] leading-[1.85] text-white/75 md:text-[17px]">
                {copy.intro}
              </p>

              <div className="mt-10 flex flex-wrap gap-4 max-sm:flex-col max-sm:items-stretch">
                <Link href={`/${lang}/contact`} translate="no" className="notranslate ed-btn ed-btn-gold">
                  <span translate="no" className="notranslate">{copy.book}</span>
                  <ArrowIcon className={`h-3.5 w-3.5 ${isRTL ? "rotate-180" : ""}`} />
                </Link>
                <a href="#services" translate="no" className="notranslate ed-btn ed-btn-ghost-light">
                  <span translate="no" className="notranslate">{copy.explore}</span>
                </a>
              </div>

              <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-[13px] text-white/80">
                {copy.trust.map(label => (
                  <li key={label} className="flex items-center gap-2.5">
                    <span aria-hidden className="text-[#B38D42]"><FeatureIcon type="shield" /></span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Search panel */}
            <div className="hero-fade-up-delay w-full max-w-[420px] justify-self-start min-[1101px]:justify-self-end">
              <div className="border border-white/15 border-t-[#B38D42] border-t-2 bg-[#0A1422]/70 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-7">
                <p className="font-[family-name:var(--font-heading)] text-[26px] leading-tight text-white">
                  {isRTL ? "ابحث في خدماتنا أو اطرح سؤالك القانوني" : "Search our services or ask a legal question"}
                </p>
                <div className="my-5 h-px w-full bg-white/10" aria-hidden="true" />
                <HeroLegalSearchPanel locale={lang} align={isRTL ? "end" : "start"} />
              </div>
            </div>
          </div>
        </div>

        {/* Credentials band */}
        <div className="relative z-10 border-t border-white/10 bg-[#0A1422]/60 backdrop-blur-md">
          <dl className="ed-container grid grid-cols-2 lg:grid-cols-4">
            {credentials.map((item, index) => (
              <div
                key={item.label}
                className={`py-6 md:py-8 ${index > 0 ? "lg:border-s lg:border-white/10 lg:ps-8" : ""} ${index % 2 === 1 ? "max-lg:border-s max-lg:border-white/10 max-lg:ps-5" : ""} ${index > 1 ? "max-lg:border-t max-lg:border-white/10" : ""}`}
              >
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-[family-name:var(--font-heading)] text-[34px] [font-variant-numeric:lining-nums] leading-none text-[#E8D5A8] md:text-[42px]">
                    {item.value}
                  </span>
                  <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 [html[lang=ar]_&]:text-[13px] [html[lang=ar]_&]:tracking-normal">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AboutSectionWithVideo
        t={{
          aboutTestimonial: t.aboutTestimonial,
          aboutUsLabel: t.aboutUsLabel,
          aboutHeadline: copy.about,
          aboutYearsStat: t.aboutYearsStat,
          aboutYearsLabel: t.aboutYearsLabel,
          aboutTrustedLine1: t.aboutTrustedLine1,
          aboutTrustedLine2: t.aboutTrustedLine2,
          aboutTrustedLine3: t.aboutTrustedLine3,
          aboutTrustedLine4: t.aboutTrustedLine4,
          aboutDescription: copy.paragraphs,
          discover: copy.discover,
        }}
        isRTL={isRTL}
      />

      <ServicesSection locale={lang} />

      <HomeIndustriesStrip locale={lang} />

      <Stats locale={lang} />
      <WhyChooseAlmahy locale={lang} />
      <GlobalNetworkSection locale={lang} />
      <ClientLogosMarquee locale={lang} />

      <GoogleReviews locale={lang} />

      <HomeBlogs locale={lang} />
      {latestNews}
      <LinkedInFeedSection locale={lang} />

      <FAQ locale={lang} />
      <CourtFeesCta locale={lang} />
    </div>
  );
}
