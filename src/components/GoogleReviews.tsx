import { Locale } from '@/lib/translations';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Almahy+Legal+Services/@25.213871,55.2734469,17z/data=!3m1!5s0x3e5f6a26defbbce5:0x815e4f8b97a871cd!4m10!1m2!2m1!1salmahy!3m6!1s0x3e5f434f5fdaba03:0x37097f69d9d98181!8m2!3d25.2138701!4d55.2780545!15sCgZhbG1haHmSAQ5sZWdhbF9zZXJ2aWNlc-ABAA!16s%2Fg%2F11rk88bxfm?entry=ttu';

function GoogleWordmark() {
  return (
    <span className="inline-flex font-semibold tracking-tight" aria-label="Google" dir="ltr">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}

/**
 * Client reviews call-to-action. Reviews are only shown on Google itself,
 * so the site never displays reviews it cannot verify.
 */
export default function GoogleReviews({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';

  return (
    <section className="bg-[#F7F4EE] py-16 md:py-24" dir={isAr ? 'rtl' : 'ltr'} aria-labelledby="client-reviews-title">
      <div className="ed-container">
        <div className="grid items-center gap-10 border-y border-[#DDD6C8] py-12 md:grid-cols-[minmax(0,1fr)_auto] md:py-14">
          <div>
            <p className="ed-eyebrow">{isAr ? 'آراء عملائنا' : 'Client reviews'}</p>
            <h2 id="client-reviews-title" className="mt-5 max-w-2xl text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.12] text-[#0E1A2B] [html[lang=ar]_&]:font-bold [html[lang=ar]_&]:leading-[1.4]">
              {isAr ? 'ماذا يقول عملاؤنا عن الماحي' : 'What Our Clients Say About Almahy'}
            </h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-8 text-[#0E1A2B]/70">
              {isAr
                ? 'اطّلع على تجارب عملائنا مع فريقنا. نحظى بثقة الأفراد والشركات في جميع أنحاء الإمارات لتقديم الاستشارات القانونية وخدمات الشركات والاستشارات المهنية.'
                : 'Read what our clients say about their experience with our team. Trusted by individuals and businesses across the UAE for their legal consultations, corporate requirements and professional advisory needs.'}
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="ed-btn ed-btn-ink">
              {isAr ? 'شاهد التقييمات على Google' : 'See our reviews on Google'}
            </a>
            <p className="flex items-center gap-1.5 text-[13px] text-[#0E1A2B]/55">
              <span>{isAr ? 'التقييمات منشورة على' : 'Reviews published on'}</span>
              <GoogleWordmark />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
