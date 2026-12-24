'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  User,
} from 'firebase/auth';
import Logo from '../assets/logo/logo.webp';
import { translations, Locale } from '@/lib/translations';
import { getLocalizedPathname } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { ensureDashboardAccessRequest, normalizeEmail } from '@/lib/admin-access';
import { SHOW_PRICING } from '@/lib/feature-flags';
import SiteSearch from '@/components/SiteSearch';
import ServicesNavigation from '@/components/ServicesNavigation';

const NAV_ACCENT = '#B38D42';

function isNavLinkActive(pathname: string | null, href: string, exact = false) {
  if (!pathname) return false;
  const normalized = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  const normalizedHref = href.endsWith('/') && href.length > 1 ? href.slice(0, -1) : href;

  if (exact) {
    return normalized === normalizedHref;
  }

  return normalized === normalizedHref || normalized.startsWith(`${normalizedHref}/`);
}

function navLinkClass(isActive: boolean) {
  return `relative py-2 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:bg-[#B38D42] after:transition-transform after:duration-300 ${
    isActive ? 'text-[#E8D5A8] after:scale-x-100' : 'text-white/90 hover:text-white after:scale-x-0 hover:after:scale-x-100'
  }`;
}

function mobileNavLinkClass(isActive: boolean) {
  return `block px-4 py-2 text-sm font-medium rounded transition-colors ${
    isActive ? 'text-[#B38D42]' : 'text-white hover:bg-white/10'
  }`;
}

interface NavbarProps {
  locale: Locale;
}

export default function Navbar({ locale: localeProp }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const hamburger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setMobileMenuOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [mobileMenuOpen]);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authContact, setAuthContact] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authFeedback, setAuthFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const lang = localeProp;
  const t = translations[lang];
  const currentUserLabelSource = currentUser?.displayName?.trim() || currentUser?.email?.trim() || '';
  const currentUserLabel = currentUserLabelSource.length > 25 ? `${currentUserLabelSource.slice(0, 25)}...` : currentUserLabelSource;
  const authText = lang === 'ar'
    ? {
        title: 'تسجيل الدخول / إنشاء حساب',
        subtitle: 'ادخل إلى حسابك أو أنشئ حساباً جديداً للمتابعة.',
        contact: 'رقم الهاتف أو البريد الإلكتروني',
        password: 'كلمة المرور',
        login: 'تسجيل الدخول',
        register: 'إنشاء حساب',
        google: 'تسجيل الدخول عبر Google',
      }
    : {
        title: 'Login / Register',
        subtitle: 'Sign in to your account or create a new one to continue.',
        contact: 'Phone Number or Email Address',
        password: 'Password',
        login: 'Login',
        register: 'Create Account',
        google: 'Sign in with Google',
      };

  const switchLanguage = (newLocale: Locale) => {
    router.push(getLocalizedPathname(pathname ?? `/${lang}`, newLocale));
  };

  const runAuthAction = async (mode: 'login' | 'register') => {
    setAuthFeedback(null);

    if (!authContact.trim() || !authPassword.trim()) {
      setAuthFeedback({
        type: 'error',
        message: lang === 'ar' ? 'يرجى إدخال رقم الهاتف/البريد وكلمة المرور.' : 'Please enter phone/email and password.',
      });
      return;
    }

    const normalizedEmail = normalizeEmail(authContact);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
    if (!isEmail) {
      setAuthFeedback({
        type: 'error',
        message:
          lang === 'ar'
            ? 'تسجيل الدخول عبر الهاتف غير متاح حالياً. يرجى استخدام البريد الإلكتروني.'
            : 'Phone login is not enabled yet. Please use an email address.',
      });
      return;
    }

    try {
      setAuthLoading(true);
      let signedInEmail = normalizedEmail;

      if (mode === 'login') {
        const credential = await signInWithEmailAndPassword(auth, normalizedEmail, authPassword);
        signedInEmail = normalizeEmail(credential.user.email || normalizedEmail);
      } else {
        const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, authPassword);
        signedInEmail = normalizeEmail(credential.user.email || normalizedEmail);
      }

      const access = await ensureDashboardAccessRequest(signedInEmail);

      setAuthFeedback({
        type: 'success',
        message:
          access?.status === 'active'
            ? mode === 'login'
              ? lang === 'ar'
                ? 'تم تسجيل الدخول بنجاح.'
                : 'Logged in successfully.'
              : lang === 'ar'
                ? 'تم إنشاء الحساب بنجاح.'
                : 'Account created successfully.'
            : lang === 'ar'
              ? 'تم استلام طلب الوصول. سيتمكن المدير من الموافقة عليك قبل دخول لوحة المدونة.'
              : 'Access request received. The admin must approve you before you can open the dashboard.',
      });

      setTimeout(() => {
        setAuthModalOpen(false);
        setAuthContact('');
        setAuthPassword('');
        router.push(access?.status === 'active' ? `/${lang}/dashboard` : `/${lang}/login`);
      }, 700);
    } catch (error: unknown) {
      const code = typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: string }).code)
        : undefined;
      let message = lang === 'ar' ? 'حدث خطأ غير متوقع.' : 'Unexpected error occurred.';

      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        message = lang === 'ar' ? 'بيانات الدخول غير صحيحة.' : 'Invalid login credentials.';
      } else if (code === 'auth/email-already-in-use') {
        message = lang === 'ar' ? 'البريد الإلكتروني مستخدم بالفعل.' : 'Email is already in use.';
      } else if (code === 'auth/weak-password') {
        message = lang === 'ar' ? 'كلمة المرور ضعيفة. استخدم 6 أحرف على الأقل.' : 'Weak password. Use at least 6 characters.';
      }

      setAuthFeedback({ type: 'error', message });
    } finally {
      setAuthLoading(false);
    }
  };

  const runGoogleSignIn = async () => {
    try {
      if (currentUser?.email) {
        setAuthModalOpen(false);
        router.push(`/${lang}/dashboard`);
        return;
      }

      setAuthFeedback(null);
      setAuthLoading(true);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const signedInEmail = result.user.email ? normalizeEmail(result.user.email) : '';
      const access = signedInEmail ? await ensureDashboardAccessRequest(signedInEmail) : null;

      setAuthFeedback({
        type: 'success',
        message:
          access?.status === 'active'
            ? lang === 'ar'
              ? 'تم تسجيل الدخول عبر Google بنجاح.'
              : 'Signed in with Google successfully.'
            : lang === 'ar'
              ? 'تم استلام طلب الوصول. بانتظار موافقة المدير.'
              : 'Access request received. Waiting for admin approval.',
      });
      setTimeout(() => {
        setAuthModalOpen(false);
        router.push(access?.status === 'active' ? `/${lang}/dashboard` : `/${lang}/login`);
      }, 600);
    } catch (error: unknown) {
      const code = typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: string }).code)
        : undefined;
      let message = lang === 'ar' ? 'فشل تسجيل الدخول عبر Google.' : 'Google sign-in failed.';

      if (code === 'auth/popup-closed-by-user') {
        message = lang === 'ar' ? 'تم إغلاق نافذة تسجيل الدخول قبل الإكمال.' : 'Sign-in popup was closed before completion.';
      } else if (code === 'auth/popup-blocked') {
        message = lang === 'ar' ? 'تم حظر النافذة المنبثقة. اسمح بالنوافذ المنبثقة ثم حاول مرة أخرى.' : 'Popup was blocked. Allow popups and try again.';
      } else if (code === 'auth/unauthorized-domain') {
        message = lang === 'ar' ? 'الدومين غير مصرح به في Firebase Authentication.' : 'This domain is not authorized in Firebase Authentication.';
      } else if (code === 'auth/operation-not-allowed') {
        message = lang === 'ar' ? 'تسجيل الدخول عبر Google غير مفعّل في Firebase.' : 'Google provider is not enabled in Firebase Auth.';
      }

      setAuthFeedback({
        type: 'error',
        message,
      });
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);

      if (user && authModalOpen) {
        setAuthModalOpen(false);
      }
    });
    return () => unsubscribe();
  }, [authModalOpen]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
      setAccountMenuOpen(false);
    } catch (error: unknown) {
      console.error('Logout error:', error);
    }
  };

  useEffect(() => {
    const controlNavbar = () => {
      setIsScrolled(window.scrollY > 50);
    };

    controlNavbar();
    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, []);

  useEffect(() => {
    if (!accountMenuOpen) {
      return;
    }

    const closeMenu = () => setAccountMenuOpen(false);
    window.addEventListener('click', closeMenu);
    return () => window.removeEventListener('click', closeMenu);
  }, [accountMenuOpen]);

  const isHomePage = pathname === `/${lang}` || pathname === `/${lang}/`;

  const navLinks = [
    { href: `/${lang}`, label: t.home, exact: true },
    { href: `/${lang}/services`, label: t.ourServices },
    { href: `/${lang}/industries`, label: lang === 'ar' ? 'القطاعات' : 'Industries' },
    { href: `/${lang}/pricing-table`, label: t.pricing },
    { href: `/${lang}/blogs`, label: t.blogs },
    { href: `/${lang}/legal-news`, label: lang === 'ar' ? 'الأخبار القانونية' : 'Legal News' },
    { href: `/${lang}/about`, label: t.whoAreWe },
    { href: `/${lang}/contact`, label: t.contactUs },
  ];
  const visibleNavLinks = navLinks.filter(
    (link) => SHOW_PRICING || link.href !== `/${lang}/pricing-table`,
  );

  const languageButtonClass = (active: boolean) =>
    active
      ? 'text-[#B38D42] underline decoration-[#B38D42] underline-offset-[6px]'
      : 'text-white/60 hover:text-white';

  return (
    <>
    <nav ref={header} onKeyDown={event => {
      if (event.key === 'Escape' && mobileMenuOpen && !header.current?.querySelector('#mobile-services:not([hidden])')) {
        setMobileMenuOpen(false);
        hamburger.current?.focus();
      }
    }} className="fixed top-0 z-[170] w-full" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Utility bar — international-firm style contact strip */}
      <div
        className={`hidden overflow-hidden bg-[#0A1422] text-[11.5px] text-white/70 transition-[max-height,opacity] duration-300 lg:block ${
          isScrolled || !isHomePage ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="ed-container flex h-9 items-center justify-between gap-6 border-b border-white/10">
          <p className="flex items-center gap-2 tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B38D42]" aria-hidden />
            {lang === 'ar'
              ? 'الأحد – الخميس، 08:30 – 19:00 · برج الصقر للأعمال، شارع الشيخ زايد، دبي'
              : 'Sun – Thu, 08:30 – 19:00 · Al Saqr Business Tower, Sheikh Zayed Road, Dubai'}
          </p>
          <div className="flex items-center gap-5">
            <a href="tel:+97142648831" className="transition-colors hover:text-[#B38D42]" dir="ltr">+971 4 264 8831</a>
            <span className="h-3 w-px bg-white/20" aria-hidden />
            <a href="mailto:info@almahy.com" className="transition-colors hover:text-[#B38D42]">info@almahy.com</a>
            <span className="h-3 w-px bg-white/20" aria-hidden />
            <a
              href="https://wa.me/971504096028"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8D5A8] transition-colors hover:text-[#B38D42]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div
        className={`w-full text-white transition-all duration-300 ${
          isScrolled || !isHomePage
            ? 'border-b border-[#B38D42]/25 bg-[#0E1A2B]/[0.97] shadow-[0_10px_30px_rgba(8,16,30,0.35)]'
            : 'border-b border-white/10 bg-gradient-to-b from-[#0A1422]/80 to-[#0A1422]/0'
        }`}
        style={{ WebkitBackdropFilter: 'blur(14px) saturate(140%)', backdropFilter: 'blur(14px) saturate(140%)' }}
      >
        <div className="ed-container flex items-center justify-between gap-6 py-2.5 md:py-3">
          <Link
            href={`/${lang}`}
            className="order-1 flex shrink-0 cursor-pointer items-center gap-2 md:gap-3"
          >
            <Image src={Logo} alt="Almahy Legal Services Logo" width={150} height={100} className="h-10 w-auto object-contain sm:h-11 md:h-[52px] md:w-[150px]" priority />
          </Link>

          {/* Center: Navigation Links */}
          <div className={`order-2 hidden items-center gap-6 xl:flex 2xl:gap-8 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {visibleNavLinks.map((link) => link.href === `/${lang}/services` ? (
              <ServicesNavigation key={'services-' + pathname} locale={lang} pathname={pathname} />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={navLinkClass(isNavLinkActive(pathname, link.href, link.exact))}
                aria-current={isNavLinkActive(pathname, link.href, link.exact) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Search, Language Switcher, Account */}
          <div className={`flex items-center gap-2 md:gap-3 lg:gap-4 ${lang === 'ar' ? 'order-3' : 'order-3'}`}>
            <SiteSearch locale={lang} variant="navbar" accentColor={NAV_ACCENT} className="cursor-pointer [&:has(form)]:absolute [&:has(form)]:end-5 [&:has(form)]:top-full [&:has(form)]:mt-2 [&:has(form)]:rounded-xl [&:has(form)]:bg-[#0E1A2B] [&:has(form)]:p-2"/>

            <div className="hidden xl:flex items-center gap-0.5 border-s border-white/15 ps-3">
              <button
                onClick={() => switchLanguage('en')}
                className={`px-3 py-1.5 text-xs cursor-pointer font-semibold rounded-full transition-all ${languageButtonClass(lang === 'en')}`}
                aria-label={lang === 'ar' ? 'التبديل إلى الإنجليزية' : 'Switch to English'}
              >
                {lang === 'ar' ? 'الإنجليزية' : 'ENG'}
              </button>
              <button
                onClick={() => switchLanguage('ar')}
                className={`px-3 py-1.5 text-xs cursor-pointer font-semibold rounded-full transition-all ${languageButtonClass(lang === 'ar')}`}
                aria-label={lang === 'ar' ? 'التبديل إلى العربية' : 'Switch to Arabic'}
              >
              العربي
              </button>
            </div>

            {currentUser ? (
              <div
                className="relative hidden xl:block"
                onMouseEnter={() => setAccountMenuOpen(true)}
                onMouseLeave={() => setAccountMenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setAccountMenuOpen((open) => !open);
                  }}
                  className="font-bold px-4 py-2.5 md:py-3 rounded-full text-xs md:text-sm transition-all duration-200 flex items-center gap-2 whitespace-nowrap shadow-lg hover:shadow-xl"
                  style={{
                    backgroundColor: '#16243A',
                    color: '#E8D5A8',
                    border: '1px solid rgba(179, 141, 66, 0.45)',
                    boxShadow: '0 6px 16px rgba(0,0,0,0.35)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#1C2C44';
                    e.currentTarget.style.borderColor = '#B38D42';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.45)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#16243A';
                    e.currentTarget.style.borderColor = 'rgba(179, 141, 66, 0.45)';
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.35)';
                  }}
                >
                  {currentUser.photoURL ? (
                    <img
                      src={currentUser.photoURL}
                      alt={currentUser.displayName || currentUser.email || 'User profile'}
                      className="h-6 w-6 rounded-full object-cover ring-1 ring-white/20"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 1115 0" />
                    </svg>
                  )}
                  <span className="hidden sm:inline max-w-28 truncate">{lang === 'en' ? `Hi, ${currentUserLabel}` : `${currentUserLabel} ،مرحباً`}</span>
                  <svg className={`h-4 w-4 transition-transform ${accountMenuOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.512a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                  </svg>
                </button>

                {accountMenuOpen ? (
                  <div
                    className="absolute end-0 top-[calc(100%-2px)] w-56 overflow-hidden rounded-2xl border border-[#B38D42]/40 bg-[#111E31]/95 p-2 shadow-[0_18px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        router.push(`/${lang}/profile`);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#E9E2D3] transition-colors hover:bg-[#1C2C44]"
                    >
                      <span>{lang === 'ar' ? 'الملف الشخصي' : 'Profile'}</span>
                      <span className="text-[#B38D42]/60">/</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        router.push(`/${lang}/dashboard`);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#E9E2D3] transition-colors hover:bg-[#1C2C44]"
                    >
                      <span>{lang === 'ar' ? 'لوحة التحكم' : 'Dashboard'}</span>
                      <span className="text-[#B38D42]/60">/</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleLogout()}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#E8D5A8] transition-colors hover:bg-[#1C2C44]"
                    >
                      <span>{lang === 'ar' ? 'تسجيل الخروج' : 'Logout'}</span>
                      <span className="text-[#B38D42]/60">/</span>
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}

            <Link
              href={`/${lang}/contact`}
              className="ed-btn ed-btn-gold hidden !min-h-[44px] !px-5 !text-[11px] min-[1360px]:inline-flex"
            >
              {lang === 'ar' ? 'احجز استشارة' : 'Book a Consultation'}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-md border border-white/15 hover:border-[#B38D42] transition-colors"
              ref={hamburger}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuOpen ? 'mobile-navigation' : undefined}
              aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Toggle menu'}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-navigation" className="xl:hidden [scrollbar-width:thin] [scrollbar-color:#B38D42_transparent] overscroll-contain max-h-[calc(100dvh-80px)] overflow-y-auto backdrop-blur-lg border-t px-5 md:px-10" style={{backgroundColor: 'rgba(10, 20, 34, 0.97)', borderTopColor: 'rgba(179, 141, 66, 0.3)'}}>
            <div className="py-3 space-y-2">
              {visibleNavLinks.map((link) => link.href === `/${lang}/services` ? (
                <ServicesNavigation key={'services-' + pathname} locale={lang} pathname={pathname} mobile onNavigate={() => setMobileMenuOpen(false)} />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={mobileNavLinkClass(isNavLinkActive(pathname, link.href, link.exact))}
                  aria-current={isNavLinkActive(pathname, link.href, link.exact) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              ))}
              <div className={`flex gap-2 pt-2 border-t ${isScrolled ? 'border-gray-700' : 'border-gray-700/50'}`}>
                <button
                  onClick={() => {
                    switchLanguage('en');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex-1 px-2 py-2 text-xs font-semibold rounded transition-all ${languageButtonClass(lang === 'en')}`}
                >
                  {lang === 'ar' ? 'الإنجليزية' : 'ENG'}
                </button>
                <button
                  onClick={() => {
                    switchLanguage('ar');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex-1 px-2 py-2 text-xs font-semibold rounded transition-all ${languageButtonClass(lang === 'ar')}`}
                >
                  العربي
                </button>
              </div>
              <Link
                href={`/${lang}/contact`}
                onClick={() => setMobileMenuOpen(false)}
                className="ed-btn ed-btn-gold mt-3 w-full"
              >
                {lang === 'ar' ? 'احجز استشارة' : 'Book a Consultation'}
              </Link>
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    router.push(`/${lang}/dashboard`);
                  }}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-center text-sm font-bold text-[#E9E2D3] transition-all duration-200 shadow-[0_8px_20px_rgba(0,0,0,0.35)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
                  style={{
                    backgroundColor: '#16243A',
                    border: '1px solid rgba(179, 141, 66, 0.85)',
                    color: '#E8D5A8',
                  }}
                >
                  {currentUser?.photoURL ? (
                    <img
                      src={currentUser.photoURL}
                      alt={currentUser.displayName || currentUser.email || 'User profile'}
                      className="h-5 w-5 rounded-full object-cover ring-1 ring-white/20"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a7.5 7.5 0 1115 0" />
                    </svg>
                  )}
                  {lang === 'en' ? `Hi, ${currentUserLabel}` : `${currentUserLabel} ،مرحباً`}
                </button>
              ) : null}
              {currentUser ? (
                <div className="space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      router.push(`/${lang}/profile`);
                    }}
                    className="block w-full rounded-xl border px-4 py-2.5 text-left text-sm font-semibold text-[#E9E2D3] transition-colors hover:bg-[#18273D]"
                    style={{ borderColor: 'rgba(179, 141, 66, 0.85)' }}
                  >
                    {lang === 'ar' ? 'الملف الشخصي' : 'Profile'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      void handleLogout();
                    }}
                    className="block w-full rounded-xl border px-4 py-2.5 text-left text-sm font-semibold text-[#E8D5A8] transition-colors hover:bg-[#18273D]"
                    style={{ borderColor: 'rgba(179, 141, 66, 0.85)' }}
                  >
                    {lang === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </div>

    </nav>
    {authModalOpen && (
      <div
        className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 px-4"
        onClick={() => setAuthModalOpen(false)}
      >
        <div
          className="w-full max-w-3xl flex rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(14,26,43,0.35)]"
          onClick={(e) => e.stopPropagation()}
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          {/* Left: Red Gradient Brand Side */}
          <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#B38D42] to-[#7A5C28] p-14 flex-col justify-center items-center text-center text-white relative">
            <div className="mb-16 px-2 py-4">
              <Image src={Logo} alt="Almahy Logo" width={160} height={60} className="object-contain" />
            </div>
            <h2 className="text-4xl font-bold mb-5">Welcome Back</h2>
            <p className="text-white/85 text-sm leading-relaxed max-w-xs">
              Sign in to your portal to access your account, manage transactions, and view your financial information securely.
            </p>
          </div>

          {/* Right: Form Side */}
          <div className="w-full md:w-1/2 bg-white p-8 md:p-10 relative">
            <button
              type="button"
              className="absolute top-3 right-3 md:hidden text-slate-500 hover:text-[#0E1A2B] text-2xl leading-none"
              onClick={() => setAuthModalOpen(false)}
              aria-label="Close"
            >
              ×
            </button>
            
            <div className="md:hidden mb-6 text-center">
              <div className="mx-auto mb-4 w-fit px-3 py-3">
                <Image src={Logo} alt="Almahy Logo" width={150} height={56} className="object-contain" />
              </div>
            </div>

            <div className="mb-7">
              <h3 className="text-2xl font-bold text-slate-900">Almahy Portal Login</h3>
              <p className="text-slate-600 text-sm mt-2">{authText.subtitle}</p>
            </div>

          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              runAuthAction('login');
            }}
          >
            <input
              type="text"
              placeholder={authText.contact}
              className="w-full rounded-xl border-2 border-[#DDD6C8] bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 placeholder:font-medium outline-none transition-all focus:border-[#B38D42] focus:shadow-[0_0_0_3px_rgba(179,141,66,0.1)]"
              value={authContact}
              onChange={(e) => setAuthContact(e.target.value)}
            />
            <input
              type="password"
              placeholder={authText.password}
              className="w-full rounded-xl border-2 border-[#DDD6C8] bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 placeholder:font-medium outline-none transition-all focus:border-[#B38D42] focus:shadow-[0_0_0_3px_rgba(179,141,66,0.1)]"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
            />
            {authFeedback ? (
              <p className={`text-sm ${authFeedback.type === 'success' ? 'text-emerald-600' : 'text-red-600'}`}>
                {authFeedback.message}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl py-3.5 font-bold text-white transition-all duration-200 disabled:opacity-70 shadow-[0_8px_18px_rgba(14,26,43,0.25)] hover:shadow-[0_10px_22px_rgba(14,26,43,0.32)]"
              style={{
                backgroundColor: '#B38D42'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#9A7635'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#B38D42'}
            >
              {authLoading ? (lang === 'ar' ? 'جارٍ المعالجة...' : 'Processing...') : authText.login}
            </button>
            <button
              type="button"
              onClick={() => {
                void runGoogleSignIn();
              }}
              disabled={authLoading}
              className="w-full rounded-xl border-2 border-[#DDD6C8] bg-white py-3 font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.4l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12S6.8 21.5 12 21.5c6.9 0 9.2-4.8 9.2-7.3 0-.5-.1-.9-.1-1.3H12z"/>
              </svg>
              {authText.google}
            </button>
            <button
              type="button"
              onClick={() => {
                void runAuthAction('register');
              }}
              disabled={authLoading}
              className="w-full rounded-xl border-2 border-[#B38D42] bg-white py-3 font-bold text-[#B38D42] hover:bg-[#E8D5A8]/20 transition-all"
            >
              {authText.register}
            </button>
          </form>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
