import Link from 'next/link';
import Image from 'next/image';
import { LegalArea } from '@/lib/legal-services-content';

interface LegalFeaturedPracticeProps {
  featured: LegalArea;
  copy: {
    expertiseLabel: string;
  };
  imageUrl: string;
  isArabic: boolean;
}

export default function LegalFeaturedPractice({
  featured,
  copy,
  imageUrl,
  isArabic,
}: LegalFeaturedPracticeProps) {
  return (
    <section id={featured.id} className="scroll-mt-48 bg-[#F7F4EE] py-12 md:py-14">
      <span id={featured.fragment} className="block scroll-mt-48" />
      <div className="mx-auto max-w-[1250px] px-4 md:px-8">
        <div className="overflow-hidden rounded-[22px] border border-[#B38D42]/30 bg-white shadow-[0_18px_40px_rgba(14,26,43,0.08)]">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[280px] lg:min-h-[460px]">
              <Image
                src={imageUrl}
                alt={isArabic ? 'فريق العمل خلال اجتماع في المكتب' : 'Team meeting in the office'}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className={`absolute top-5 ${isArabic ? 'right-5' : 'left-5'} flex h-14 w-14 items-center justify-center rounded-full border border-[#B38D42]/50 bg-[#0A1422]/75 text-lg font-bold text-[#B38D42] backdrop-blur-sm`}
                aria-hidden="true"
              >
                01
              </div>
            </div>

            <div
              className={`flex flex-col justify-center px-6 py-10 md:px-10 md:py-12 ${isArabic ? 'text-right' : 'text-left'}`}
            >
              <div
                className={`mb-4 flex items-center gap-3 ${isArabic ? 'flex-row-reverse justify-end' : ''}`}
              >
                <span className="h-px w-8 bg-[#B38D42]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B38D42]">
                  {copy.expertiseLabel}
                </p>
              </div>
              <h2 className="text-2xl font-bold leading-tight text-[#0E1A2B] md:text-3xl lg:text-4xl">
                {featured.title}
              </h2>

              <div className="mt-6 space-y-3 border-t border-[#B38D42]/20 pt-6">
                {featured.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-[#0E1A2B]/70">
                    {paragraph}
                  </p>
                ))}
                <div className="pt-3">
                  <Link
                    className="hero-btn-glow-solid inline-flex items-center justify-center gap-3 rounded-md bg-[#946c25] px-6 py-4 text-sm font-semibold text-white hover:bg-[#79571c]"
                    href={isArabic ? '/ar/contact' : '/en/contact'}
                  >
                    {isArabic ? 'استشر مختصًا قانونيًا' : 'Consult a Legal Specialist'}
                    <span aria-hidden="true">{isArabic ? '←' : '→'}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
