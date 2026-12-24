"use client";

import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { Locale } from "@/lib/translations";
import { clientLogoProps, newClientLogos } from "../assets/logos/new-client-logos";
import { existingClientLogoNames } from "../assets/logos/existing-client-logo-names";

interface ClientLogosMarqueeProps {
  locale: Locale;
}

const MARQUEE_DURATION = "72s";
const NEW_MARQUEE_DURATION = `${(
  Number.parseFloat(MARQUEE_DURATION) *
  (newClientLogos.length / 33)
).toFixed(1)}s`;
const LOGO_SIZES = "150px";

const clientLogos = [
  "040031_4e4c054a279d43dbbb2e32def9e72924mv2-768x274.webp",
  "1.webp",
  "1613050665_logo.webp",
  "1685008699800.webp",
  "Asset-1-3-1-768x286.webp",
  "ax-768x280.webp",
  "BHM-capital-Logo-768x232.webp",
  "Bonyan-Holding-Logo-sq-01-e1623654456180.webp",
  "cropped-respect-services-logo-3.webp",
  "da4hrg7jK2jcFpBjt6JYw5XMcWlBW9bMwfWf8mPx.webp",
  "download-1.webp",
  "download.webp",
  "dsi-logo-dark-2020.webp",
  "f8160898-1de9-4e45-8a47-6c3d54f86a3e_16x9_1200x676-768x432.webp",
  "IMG-20241120-WA0060.webp",
  "IMG-20241120-WA0067.webp",
  "IMG-20241120-WA0075 (1).webp",
  "IMG-20241120-WA0077 (1).webp",
  "IMG-20241120-WA0078 (1).webp",
  "IMG-20241121-WA0000 (1).webp",
  "jointscopetechnologies_logo (1).webp",
  "logo-1.webp",
  "logo-2-768x146 (1).webp",
  "logo-400-px.webp",
  "Mansory-logo-1600x400-1-768x192.webp",
  "Masha-Text-horizontal-logo-768x179.webp",
  "Novo-Nordisk-Logo-768x480.webp",
  "PGI-Group-Logo-01-1-768x630.webp",
  "R.webp",
  "Schneider-Electric-768x388.webp",
  "tabarak_logo_03.webp",
  "Tadbery-150-x-60-px.webp",
  "the-ONE-Clinic-logo-768x463.webp",
  "white_logo_transparent_background-2048x1229-1-768x461.webp",
];

function LogoCard({
  src,
  alt,
  delayMs,
  duplicate = false,
}: {
  src: string | StaticImageData;
  alt: string;
  delayMs: number;
  duplicate?: boolean;
}) {
  return (
    <li
      className="client-logo-border-wrap shrink-0"
      aria-hidden={duplicate || undefined}
      style={
        {
          "--border-delay": `${delayMs}ms`,
        } as CSSProperties
      }
    >
      <div className="client-logo-border-inner flex h-[72px] w-[168px] items-center justify-center px-3 md:h-[76px] md:w-[176px]">
        <Image
          {...clientLogoProps(src)}
          alt={duplicate ? "" : alt}
          width={150}
          height={56}
          sizes={LOGO_SIZES}
          className="h-auto w-auto max-h-14 max-w-[150px] object-contain"
        />
      </div>
    </li>
  );
}

export default function ClientLogosMarquee({ locale }: ClientLogosMarqueeProps) {
  const isArabic = locale === "ar";

  return (
    <section className="relative overflow-hidden bg-white py-8 md:py-10">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B38D42]/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#B38D42]/20 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#B38D42]" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#B38D42]">
              {isArabic ? "عملاؤنا" : "Our Clients"}
            </p>
            <span className="h-px w-8 bg-[#B38D42]" aria-hidden="true" />
          </div>

          <h2 className="mt-3 text-[clamp(1.35rem,2.6vw,1.85rem)] font-bold leading-tight text-[#0E1A2B]">
            {isArabic ? "موثوقون من شركات رائدة" : "Trusted by leading companies"}
          </h2>
        </div>

        <div className="relative mt-6 h-[92px] overflow-hidden md:mt-7 md:h-[96px]" dir="ltr">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-24" />

          <ul
            className={`flex w-max items-center gap-4 md:gap-5 ${isArabic ? "animate-marquee-right" : "animate-marquee-left"}`}
            style={{ animationDuration: MARQUEE_DURATION, willChange: "transform" }}
          >
            {clientLogos.map((logo, index) => (
              <LogoCard
                key={`primary-${logo}`}
                src={`/assets/logos/${logo}`}
                alt={existingClientLogoNames[logo] ?? ""}
                delayMs={(index % 10) * 320}
              />
            ))}
            {clientLogos.map((logo, index) => (
              <LogoCard
                key={`duplicate-${logo}`}
                src={`/assets/logos/${logo}`}
                alt={existingClientLogoNames[logo] ?? ""}
                delayMs={(index % 10) * 320}
                duplicate
              />
            ))}
          </ul>
        </div>

        <div className="relative mt-4 h-[92px] overflow-hidden md:mt-5 md:h-[96px]" dir="ltr">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-24" />

          <div
            className="flex w-max animate-marquee-right"
            style={{ animationDuration: NEW_MARQUEE_DURATION, willChange: "transform" }}
          >
            {[false, true].map((duplicate) => (
              <ul
                key={duplicate ? "duplicate" : "primary"}
                className="flex shrink-0 items-center gap-4 pr-4 md:gap-5 md:pr-5"
                aria-hidden={duplicate || undefined}
              >
                {newClientLogos.map(({ src, alt }, index) => (
                  <LogoCard
                    key={`${duplicate ? "duplicate" : "primary"}-${index}`}
                    src={src}
                    alt={alt}
                    delayMs={(index % 10) * 320}
                    duplicate={duplicate}
                  />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
