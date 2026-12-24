import { SHOW_CORPORATE_SERVICES } from '@/lib/feature-flags';
import Link from 'next/link';
import Image from 'next/image';
import { LegalArea } from '@/lib/legal-services-content';

function linkedText(text: string, ar: boolean) {
  const links = ar
    ? [
        ['استرداد الأصول', 'expert-reports'],
        ['خدمات قانونية تجارية', 'corporate-services'],
        ['الرخص التجارية', 'corporate-services'],
      ]
    : [
        ['asset recovery', 'expert-reports'],
        ['commercial legal services', 'corporate-services'],
        ['business licenses', 'corporate-services'],
      ];
  const match = links.find(([phrase, path]) => (SHOW_CORPORATE_SERVICES || path !== 'corporate-services') && text.includes(phrase));
  if (!match) return text;
  const [phrase, path] = match;
  const [before, after] = text.split(phrase);
  return (
    <>
      {before}
      <Link
        className="font-medium text-[#805b1d] underline underline-offset-4"
        href={(ar ? '/ar/' : '/en/') + path}
      >
        {phrase}
      </Link>
      {after}
    </>
  );
}
interface PracticeAreaCardProps {
  area: LegalArea;
  number: string;
  imageUrl: string;
  isArabic: boolean;
  reversed?: boolean;
}

export default function PracticeAreaCard({
  area,
  number,
  imageUrl,
  isArabic,
  reversed = false,
}: PracticeAreaCardProps) {
  return (
    <article
      id={area.id}
      className={`practice-area-card group scroll-mt-48 ${isArabic ? 'text-right' : 'text-left'}`}
    >
      <span id={area.fragment} className="block scroll-mt-48" />
      <div
        className={`flex flex-col gap-6 lg:items-center lg:gap-10 lg:flex-row ${
          reversed ? 'lg:flex-row-reverse' : ''
        }`}
      >
        <div className="relative w-full shrink-0 overflow-hidden rounded-[18px] border border-[#B38D42]/25 bg-[#0E1A2B]/5 lg:w-[46%]">
          <div className="relative aspect-[16/10]">
            <Image
              src={imageUrl}
              alt={isArabic ? 'فريق الماحي في المكتب' : 'Almahy team in the office'}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              sizes="(max-width: 1024px) 100vw, 46vw"
            />
          </div>
          <div
            className={`absolute top-4 ${isArabic ? 'left-4' : 'right-4'} flex min-h-[52px] min-w-[52px] items-center justify-center rounded-xl border border-[#B38D42]/55 bg-[#0A1422]/80 px-3 text-xl font-bold tracking-wide text-[#B38D42] backdrop-blur-sm`}
            aria-hidden="true"
          >
            {number}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold text-[#0E1A2B] md:text-2xl">{area.title}</h3>
          <div className="mt-1 h-px w-12 bg-[#B38D42]/55" aria-hidden="true" />
          <div className="mt-4 space-y-3">
            {area.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-7 text-[#0E1A2B]/72 md:text-[15px]">
                {linkedText(paragraph, isArabic)}
              </p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
