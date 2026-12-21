'use client';
import { SHOW_CORPORATE_SERVICES } from '@/lib/feature-flags';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { translations, type Locale } from '@/lib/translations';

const services = [
  ['legal-services', 'Legal Services', 'الخدمات القانونية'],
  ['corporate-services', 'Corporate Services', 'خدمات الشركات'],
  ['notary-public-services', 'Notary Public Services', 'خدمات الكاتب العدل'],
  ['accounting-services', 'Accounting Services', 'الخدمات المحاسبية'],
  ['second-passport', 'Second Passport', 'الجواز الثاني'],
  ['expert-reports', 'Expert Reports', 'تقارير الخبرة'],
  ['professional-services', 'Professional Services', 'الخدمات المهنية'],
  ['tax-services', 'Tax Services', 'الخدمات الضريبية'],
];
const countries = [
  ['antigua-barbuda', 'Antigua & Barbuda', 'أنتيغوا وبربودا'],
  ['st-kitts-nevis', 'St. Kitts & Nevis', 'سانت كيتس ونيفيس'],
  ['saint-lucia', 'Saint Lucia', 'سانت لوسيا'],
  ['dominica', 'Dominica', 'دومينيكا'],
  ['turkiye', 'Türkiye', 'تركيا'],
];
export default function ServicesNavigation({ locale, pathname, mobile = false, onNavigate }: { locale: Locale; pathname: string | null; mobile?: boolean; onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const [passport, setPassport] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const ar = locale === 'ar';
  const prefix = `/${locale}`;
  const panel = useRef<HTMLDivElement>(null);
  const flyout = useRef<HTMLDivElement>(null);
  const programs = useRef<HTMLButtonElement>(null);
  const pinned = useRef(false);
  const id = mobile ? 'mobile-services' : 'desktop-services';
  const close = () => {
    pinned.current = false;
    setOpen(false);
    setPassport(false);
  };
  const navigate = () => { close(); onNavigate?.(); };

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (passport) {
        programs.current?.focus();
        setPassport(false);
      } else {
        close();
        trigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open, passport]);

  // Both panels use the trigger wrapper as their containing block so the
  // scrolling service list cannot clip the absolutely positioned flyout.
  useLayoutEffect(() => {
    if (mobile || !open) return;
    const list = panel.current!;
    const position = () => {
      const anchor = root.current!.getBoundingClientRect();
      if (!anchor.width) return close();
      const bottom = window.innerHeight - 12;
      list.style.maxHeight = Math.max(44, bottom - anchor.bottom - 12) + 'px';
      const sub = flyout.current;
      if (!passport || !sub) return;
      const box = list.getBoundingClientRect();
      const right = window.innerWidth - box.right;
      const left = box.left;
      const flip = (ar ? left : right) < sub.offsetWidth + 12;
      sub.style.left = ((ar !== flip ? box.left - sub.offsetWidth : box.right) - box.left) + 'px';
      sub.style.maxHeight = list.style.maxHeight;
      const row = programs.current!.getBoundingClientRect();
      const top = Math.max(box.top, Math.min(row.top - 10, bottom - sub.offsetHeight));
      sub.style.top = (top - anchor.bottom) + 'px';
    };
    position();
    window.addEventListener('resize', position);
    list.addEventListener('scroll', position);
    return () => {
      window.removeEventListener('resize', position);
      list.removeEventListener('scroll', position);
    };
  }, [ar, mobile, open, passport]);

  const active = pathname === prefix + '/services' || services.some(([slug]) =>
    pathname === prefix + '/' + slug || pathname?.startsWith(prefix + '/' + slug + '/'));
  const focus = 'focus-visible:outline-2 focus-visible:outline-[#E8D5A8] focus-visible:-outline-offset-2';
  const surface = 'rounded-2xl border border-[#B38D42]/40 bg-[#1A0D0D] p-2 shadow-xl';
  const scroll = 'overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#B38D42_transparent]';
  const item = `flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-[#B38D42]/15 hover:text-[#E8D5A8] motion-safe:transition-colors aria-[current=page]:text-[#E8D5A8] ${focus}`;
  const link = (slug: string, label: string, extra = '') => {
    const href = prefix + '/' + slug;
    return <Link key={slug} href={href} onClick={navigate} className={item + ' ' + extra}
      aria-current={pathname === href ? 'page' : undefined}>{label}</Link>;
  };
  const footer = 'mt-1 border-t border-[#B38D42]/25 font-medium text-[#E8D5A8]';
  const chevron = (angle: string) => (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"
      className={`motion-safe:transition-transform ${angle}`}>
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );

  return (
    <div ref={root} className="relative text-start"
      onPointerEnter={e => { if (!mobile && e.pointerType === 'mouse') setOpen(true); }}
      onPointerLeave={e => {
        if (!mobile && e.pointerType === 'mouse' && !root.current?.matches(':focus-within')) close();
      }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={id}
        onClick={() => {
          if (open && (mobile || pinned.current)) close();
          else { pinned.current = true; setOpen(true); }
        }}
        className={`flex items-center gap-1 rounded-lg text-sm font-medium hover:text-[#B38D42] ${focus}
          ${mobile ? 'min-h-11 w-full justify-between px-4' : 'whitespace-nowrap'}
          ${active || open ? 'text-[#B38D42]' : 'text-white'}`}>
        {translations[locale].ourServices} {chevron(open ? 'rotate-180' : '')}
      </button>
      <div id={id} hidden={!open} className={mobile ? 'mt-1' : 'pt-3 absolute start-0 top-full z-50'}>
        <div ref={panel} className={`${surface} ${mobile ? '' : 'w-[292px] ' + scroll}`}>
          {services.filter(([slug]) => SHOW_CORPORATE_SERVICES || slug !== 'corporate-services').map(([slug, en, arabic]) => {
            const parent = slug === 'second-passport';
            return (
              <div key={slug}
                onPointerEnter={e => { if (!mobile && e.pointerType === 'mouse') setPassport(parent); }}
                onFocus={() => { if (!mobile && !parent) setPassport(false); }}>
                <div className={`flex items-center rounded-lg ${parent && passport ? 'bg-[#B38D42]/15' : ''}`}>
                  {link(slug, ar ? arabic : en, 'flex-1')}
                  {parent && (
                    <button ref={programs} type="button" aria-expanded={passport} aria-controls={id + '-programs'}
                      aria-label={ar ? 'برامج الجواز الثاني' : 'Second passport programs'}
                      onFocus={() => { if (!mobile) setPassport(true); }}
                      onClick={() => setPassport(mobile ? !passport : true)}
                      className={`grid size-11 place-items-center rounded-lg text-[#E8D5A8] hover:bg-white/10 ${focus}`}>
                      {chevron(mobile ? (passport ? 'rotate-180' : '') : (ar ? 'rotate-90' : '-rotate-90'))}
                    </button>
                  )}
                </div>
                {parent && (
                  <div id={id + '-programs'} hidden={!passport} ref={flyout}
                    className={mobile ? 'ms-3 border-s border-[#B38D42]/40 ps-1' : `absolute z-10 w-[272px] ${scroll} ${surface}`}>
                    {!mobile && <div className="px-3 py-2 text-xs font-semibold text-[#D6B573] ltr:tracking-widest">
                      {ar ? arabic : en.toUpperCase()}
                    </div>}
                    {countries.map(([country, name, nameAr]) => link(slug + '/' + country, ar ? nameAr : name))}
                  </div>
                )}
              </div>
            );
          })}
          {link('services', ar ? 'عرض جميع الخدمات' : 'View All Services', footer)}
        </div>
      </div>
    </div>
  );
}
