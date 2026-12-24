'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { translations, Locale } from '@/lib/translations';
import { getLocalizedPathname, resolveLocale } from '@/lib/utils';
import Logo from '@/assets/logo/logo.webp';
import { homepageContent } from '@/lib/homepage-content';

const contactLinks = [
  {
    label: 'info@almahy.com',
    href: 'mailto:info@almahy.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 6.8c0-.993.0-1.49.194-1.86a1.6 1.6 0 0 1 .696-.696C5.26 4 5.757 4 6.75 4h10.5c.993 0 1.49 0 1.86.244.3.194.502.479.605.802.076.238.076.508.076 1.346v7.416c0 .993 0 1.49-.244 1.86a1.6 1.6 0 0 1-.696.696c-.31.2-.68.244-1.24.257v0l-11.7.019c-.993 0-1.49 0-1.86-.244a1.6 1.6 0 0 1-.696-.696C4 15.23 4 14.734 4 13.74Z" />
        <path d="m5 6 7 5 7-5" />
      </svg>
    ),
  },
  {
    label: 'legal@almahy.com',
    href: 'mailto:legal@almahy.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 6.8c0-.993.0-1.49.194-1.86a1.6 1.6 0 0 1 .696-.696C5.26 4 5.757 4 6.75 4h10.5c.993 0 1.49 0 1.86.244.3.194.502.479.605.802.076.238.076.508.076 1.346v7.416c0 .993 0 1.49-.244 1.86a1.6 1.6 0 0 1-.696.696c-.31.2-.68.244-1.24.257v0l-11.7.019c-.993 0-1.49 0-1.86-.244a1.6 1.6 0 0 1-.696-.696C4 15.23 4 14.734 4 13.74Z" />
        <path d="m5 6 7 5 7-5" />
      </svg>
    ),
  },
  {
    label: '+971 4264 8831',
    href: 'tel:+97142648831',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6.5 3h3l1 4-2 .8a10 10 0 0 0 4.2 4.2l.8-2 4 1v3a2 2 0 0 1-2.3 2 16 16 0 0 1-7.7-3.6 16 16 0 0 1-3.6-7.7A2 2 0 0 1 6.5 3Z" />
      </svg>
    ),
  },
  {
    label: '+971 5040 96028',
    href: 'tel:+971504096028',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6.5 3h3l1 4-2 .8a10 10 0 0 0 4.2 4.2l.8-2 4 1v3a2 2 0 0 1-2.3 2 16 16 0 0 1-7.7-3.6 16 16 0 0 1-3.6-7.7A2 2 0 0 1 6.5 3Z" />
      </svg>
    ),
  },
];

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/almahy-legal-services/',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/almahylegal',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/almahylegal',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@almahylegal',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp Channel',
    href: 'https://whatsapp.com/channel/0029VaKLu1yAInPptlhwDS2l',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.7A8.5 8.5 0 1 1 20.5 11.5Z"/>
        <path d="M8 7.5c-.8.4-1 1.5-.4 2.8 1.2 2.5 3 4.3 5.6 5.2 1.3.4 2.4-.1 2.8-1l-2.8-1.7-1.1 1c-1.7-.8-2.8-1.9-3.5-3.5l1-1.1L8 7.5Z"/>
      </svg>
    ),
  },
];

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="space-y-3">
      <h3 className="text-[22px] font-medium leading-none text-white [html[lang=ar]_&]:text-[20px] [html[lang=ar]_&]:font-bold">{title}</h3>
      <span className="block h-px w-10 bg-[#B38D42]" aria-hidden />
    </div>
  );
}

function FeatureIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-10 w-10 flex-none items-center justify-center border border-[#B38D42]/60 text-[#B38D42] [&_svg]:h-4 [&_svg]:w-4">
      {children}
    </span>
  );
}

export default function Footer({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const lang = resolveLocale(pathname, locale);
  const t = translations[lang];
  const isRTL = lang === 'ar';
  const currentPath = pathname ?? `/${lang}`;

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [newsletterFeedback, setNewsletterFeedback] = useState('');

  const newsletterCopy = {
    sending: lang === 'ar' ? 'جارٍ الاشتراك...' : 'Subscribing...',
    success: lang === 'ar' ? 'شكراً لاشتراكك!' : 'Thank you for subscribing!',
    error: lang === 'ar' ? 'تعذّر الاشتراك. حاول مرة أخرى.' : "Couldn't subscribe. Please try again.",
    invalid: lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email.',
  };

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterStatus('error');
      setNewsletterFeedback(newsletterCopy.invalid);
      return;
    }

    setNewsletterStatus('sending');
    setNewsletterFeedback('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.success) {
        setNewsletterStatus('success');
        setNewsletterFeedback(newsletterCopy.success);
        setNewsletterEmail('');
      } else {
        setNewsletterStatus('error');
        setNewsletterFeedback(json?.message || newsletterCopy.error);
      }
    } catch {
      setNewsletterStatus('error');
      setNewsletterFeedback(newsletterCopy.error);
    }
  };

  const ctaFeatures = [
    {
      title: t.footerFeature1Title,
      desc: t.footerFeature1Desc,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3 4 7v6c0 4.4 3.4 8.5 8 9 4.6-.5 8-4.6 8-9V7l-8-4Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: t.footerFeature2Title,
      desc: t.footerFeature2Desc,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: t.footerFeature3Title,
      desc: t.footerFeature3Desc,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3v18" />
          <path d="M5 8h14" />
          <path d="M7 21h10" />
          <path d="M9 8V5h6v3" />
        </svg>
      ),
    },
  ];

  const serviceLinks = homepageContent[lang].services.map((service) => ({
    href: `/${lang}/${service.slug}`,
    label: service.title,
  }));

  const firmLinks = [
    { href: `/${lang}/about`, label: t.whoAreWe },
    { href: `/${lang}/services`, label: t.ourServices },
    { href: `/${lang}/blogs`, label: t.blogs },
    { href: `/${lang}/legal-news`, label: isRTL ? 'الأخبار القانونية' : 'Legal News' },
    { href: `/${lang}/court-fees-calculator`, label: isRTL ? 'حاسبة رسوم المحاكم' : 'Court Fee Calculator' },
    { href: `/${lang}/contact`, label: t.contactUs },
  ];

  const socials = socialLinks.map((social) =>
    social.label === 'WhatsApp Channel'
      ? {
          ...social,
          label: isRTL ? 'قناة واتساب' : 'WhatsApp Channel',
          href: isRTL ? 'https://whatsapp.com/channel/0029VaFbXEoHFxOxO8VDzS10' : social.href,
        }
      : social,
  );

  return (
    <footer className="relative overflow-hidden bg-[#0A1422] text-white [&_a]:cursor-pointer [&_button]:cursor-pointer" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <Image
          src="/assets/footer-cta-bg.webp"
          alt=""
          fill
          priority={false}
          className="object-cover object-center"
          sizes="(max-width: 1920px) 100vw, 1920px"
        />
        <div className={`absolute inset-0 ${isRTL ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-[#0A1422] via-[#0A1422]/90 to-[#0A1422]/55`} aria-hidden />

        <div className="ed-container relative z-10 py-20 lg:py-28">
          <div className="grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div>
              <p className="ed-eyebrow">{t.footerGetInTouch}</p>
              <h2 className="mt-6 max-w-3xl text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.04] [html[lang=ar]_&]:font-bold [html[lang=ar]_&]:leading-[1.35]">
                {t.footerCtaHeadingBefore}{' '}
                <span className="italic text-[#E8D5A8] [html[lang=ar]_&]:not-italic">{t.footerCtaHeadingHighlight}</span>
              </h2>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-white/70">{t.servicesCTADesc}</p>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                {ctaFeatures.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-3">
                    <FeatureIcon>{feature.icon}</FeatureIcon>
                    <div>
                      <p className="text-sm font-semibold text-white">{feature.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/55">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <Link href={`/${lang}/contact`} className="ed-btn ed-btn-gold">
                {t.contactUs}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>
              <a
                href="https://wa.me/971504096028"
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn ed-btn-ghost-light"
              >
                {isRTL ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
              </a>
              <p className="text-sm text-white/55">{t.footerCtaConversation}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#B38D42]/60 to-transparent" aria-hidden />

      {/* Main Footer */}
      <div className="ed-container relative z-10 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1.2fr]">
          {/* Brand */}
          <div className="space-y-6">
            <Link href={`/${lang}`} className="inline-flex">
              <Image src={Logo} alt={isRTL ? "الماحي للخدمات القانونية" : "Almahy Legal Services"} className="h-12 w-auto" />
            </Link>
            <p className="max-w-sm text-sm leading-7 text-white/60">
              {isRTL
                ? 'شركة استشارات قانونية وخدمات مؤسسية متعددة التخصصات في دبي، نخدم الأفراد والشركات والمستثمرين في جميع أنحاء الإمارات.'
                : 'A multidisciplinary legal consultancy and corporate services company in Dubai, advising individuals, businesses and investors across the UAE.'}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/75 transition hover:border-[#B38D42] hover:bg-[#B38D42] hover:text-white"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-5">
            <SectionHeading title={t.ourServices} />
            <ul className="space-y-2.5 text-sm text-white/65">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-[#E8D5A8]">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Firm */}
          <div className="space-y-5">
            <SectionHeading title={isRTL ? 'الشركة' : 'The Firm'} />
            <ul className="space-y-2.5 text-sm text-white/65">
              {firmLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-[#E8D5A8]">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div className="space-y-5">
            <SectionHeading title={t.footerConnectWithUs} />
            <address className="not-italic text-sm leading-7 text-white/65">
              <p>{isRTL ? "الطابق الثاني، برج الصقر للأعمال" : "2nd Floor, Al Saqr Business Tower"}</p>
              <p>{isRTL ? "شارع الشيخ زايد، المركز التجاري الثاني، دبي، الإمارات العربية المتحدة" : "Sheikh Zayed Road, Trade Centre 2, Dubai, United Arab Emirates"}</p>
              <p className="mt-2 text-white/45">{isRTL ? "الأحد – الخميس، 08:30 – 19:00" : "Sun – Thu, 08:30 – 19:00"}</p>
            </address>
            <ul className="space-y-2 text-sm text-white/75">
              {contactLinks.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <span className="text-[#B38D42]">{item.icon}</span>
                  <a href={item.href} className="transition hover:text-[#E8D5A8]" dir="ltr">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B38D42] [html[lang=ar]_&]:tracking-normal">{t.footerNewsletter}</p>
              <p className="mt-2 text-sm text-white/55">{t.footerNewsletterDesc}</p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-3 flex items-center gap-2 border-b border-white/25 pb-2 focus-within:border-[#B38D42]"
              >
                <input
                  type="email"
                  name="newsletter"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t.footerEmailPlaceholder}
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === 'sending'}
                  className="flex h-9 w-9 flex-none items-center justify-center text-[#B38D42] transition hover:text-[#E8D5A8] disabled:cursor-not-allowed disabled:opacity-60"
                  aria-label={isRTL ? "اشترك في النشرة البريدية" : "Subscribe"}
                >
                  {newsletterStatus === 'sending' ? (
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  )}
                </button>
              </form>
              {newsletterFeedback && (
                <p className={`mt-2 text-sm ${newsletterStatus === 'success' ? 'text-emerald-300' : 'text-[#E8D5A8]'}`}>
                  {newsletterFeedback}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-5 border-t border-white/10 pt-8 text-center text-xs text-white/50 lg:flex-row lg:justify-between lg:pe-24 lg:text-start">
          <p>{t.footerText}</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href={`/${lang}/privacy`} className="transition hover:text-[#E8D5A8]">
              {t.footerPrivacy}
            </Link>
            <Link href={`/${lang}/terms`} className="transition hover:text-[#E8D5A8]">
              {t.footerTerms}
            </Link>
            <span className="h-3 w-px bg-white/20" aria-hidden />
            <Link
              href={getLocalizedPathname(currentPath, 'en')}
              aria-label="Switch to English"
              aria-current={lang === 'en' ? 'true' : undefined}
              className={`font-semibold transition-colors ${lang === 'en' ? 'text-[#B38D42]' : 'hover:text-white'}`}
            >
              ENG
            </Link>
            <Link
              href={getLocalizedPathname(currentPath, 'ar')}
              aria-label={isRTL ? "التبديل إلى العربية" : "Switch to Arabic"}
              aria-current={lang === 'ar' ? 'true' : undefined}
              className={`font-semibold transition-colors ${lang === 'ar' ? 'text-[#B38D42]' : 'hover:text-white'}`}
            >
              العربي
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
