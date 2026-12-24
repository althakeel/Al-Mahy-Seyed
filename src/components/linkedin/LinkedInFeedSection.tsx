import Script from 'next/script';
import type { Locale } from '@/lib/translations';

/**
 * Auto-updating feed of the Almahy Legal Services LinkedIn company page.
 *
 * LinkedIn does not give small company pages a public posts API, so the feed is
 * served by an embed widget provider that is connected to the page once:
 * - Elfsight: set NEXT_PUBLIC_ELFSIGHT_LINKEDIN_APP_ID (the id after "elfsight-app-").
 * - Any iframe-based provider (SociableKIT, Curator, Tagembed...): set NEXT_PUBLIC_LINKEDIN_FEED_IFRAME_URL.
 * With neither set, the section shows a follow card linking to the company page.
 */
export const LINKEDIN_COMPANY_URL = 'https://www.linkedin.com/company/almahy-legal-services/';

const elfsightId = process.env.NEXT_PUBLIC_ELFSIGHT_LINKEDIN_APP_ID?.trim();
const iframeUrl = process.env.NEXT_PUBLIC_LINKEDIN_FEED_IFRAME_URL?.trim();

function LinkedInIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function LinkedInFeedSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const hasFeed = Boolean(elfsightId || iframeUrl);

  return (
    <section className="bg-white py-20 md:py-24" dir={isAr ? 'rtl' : 'ltr'} aria-labelledby="linkedin-feed-title">
      <div className="ed-container">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#0E1A2B]/10 pb-10">
          <div>
            <p className="ed-eyebrow">{isAr ? 'من لينكدإن' : 'From LinkedIn'}</p>
            <h2 id="linkedin-feed-title" className="ed-title mt-5">
              {isAr ? 'آخر منشورات الماحي للخدمات القانونية' : 'Latest from Almahy Legal Services'}
            </h2>
          </div>
          <a href={LINKEDIN_COMPANY_URL} target="_blank" rel="noopener noreferrer" className="ed-btn ed-btn-ink">
            <LinkedInIcon className="h-4 w-4" />
            {isAr ? 'تابعنا على لينكدإن' : 'Follow us on LinkedIn'}
          </a>
        </div>

        {hasFeed ? (
          <div className="mt-10">
            {elfsightId ? (
              <>
                <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
                <div className={`elfsight-app-${elfsightId}`} data-elfsight-app-lazy />
              </>
            ) : (
              <iframe
                src={iframeUrl}
                title={isAr ? 'منشورات الماحي على لينكدإن' : 'Almahy LinkedIn posts'}
                loading="lazy"
                className="h-[760px] w-full border-0"
              />
            )}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-start gap-5 bg-[#F7F4EE] p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center bg-[#0A66C2] text-white">
                <LinkedInIcon />
              </span>
              <p className="max-w-xl text-[15px] leading-7 text-[#0E1A2B]/75">
                {isAr
                  ? 'ننشر تحديثات قانونية يومية ومقالات وأخبار الشركة على صفحتنا في لينكدإن.'
                  : 'We share daily legal updates, articles and company news on our LinkedIn page.'}
              </p>
            </div>
            <a href={LINKEDIN_COMPANY_URL} target="_blank" rel="noopener noreferrer" className="ed-link">
              {isAr ? 'زيارة الصفحة' : 'Visit the page'}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
