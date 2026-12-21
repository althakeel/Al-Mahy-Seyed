import Link from 'next/link';
import type { Locale } from '@/lib/translations';
import { BRANCHES, PARTNER_REGIONS } from '@/lib/global-network';

export default function GlobalNetworkSection({ locale }: { locale: Locale }) {
  const isAr = locale === 'ar';
  const name = (p: { ar: string; en: string }) => (isAr ? p.ar : p.en);
  const partnerCountries = PARTNER_REGIONS.reduce((n, r) => n + r.places.length, 0);

  return (
    <section className="relative overflow-hidden bg-[#0A1422] py-20 text-white md:py-28" dir={isAr ? 'rtl' : 'ltr'} aria-labelledby="global-network-title">
      <div className="pointer-events-none absolute -end-40 top-10 h-[520px] w-[520px] rounded-full border border-[#B38D42]/15" aria-hidden />
      <div className="pointer-events-none absolute -end-20 top-32 h-[360px] w-[360px] rounded-full border border-[#B38D42]/10" aria-hidden />

      <div className="ed-container relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-end">
          <div>
            <p className="ed-eyebrow">{isAr ? 'شبكتنا الدولية' : 'Our international network'}</p>
            <h2 id="global-network-title" className="mt-6 max-w-3xl text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.06] [html[lang=ar]_&]:font-bold [html[lang=ar]_&]:leading-[1.35]">
              {isAr ? 'من دبي إلى العالم: مكاتب وشركاء في ثلاث قارات وأكثر' : 'From Dubai to the world: offices and partners across continents'}
            </h2>
          </div>
          <p className="text-[15.5px] leading-8 text-white/70">
            {isAr
              ? 'نخدم عملاءنا من فروعنا في الإمارات ومصر وقطر وتركيا، ونتعاون مع مكاتب شريكة موثوقة في أوروبا والخليج وآسيا وأفريقيا والولايات المتحدة، فتحصل على متابعة واحدة لملفك أينما كانت مصالحك.'
              : 'We serve clients from our offices in the UAE, Egypt, Qatar and Türkiye, and work with trusted partner firms in Europe, the Gulf, Asia, Africa and the United States, so your matter has one point of contact wherever your interests are.'}
          </p>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-y border-white/10 md:grid-cols-3">
          {[
            { v: String(BRANCHES.length), l: isAr ? 'فروع الماحي' : 'Almahy offices' },
            { v: String(partnerCountries) + '+', l: isAr ? 'دول فيها شركاء متعاونون' : 'Partner countries' },
            { v: String(PARTNER_REGIONS.length), l: isAr ? 'مناطق حول العالم' : 'World regions' },
          ].map((s, i) => (
            <div key={s.l} className={`py-7 ${i > 0 ? 'border-s border-white/10 ps-6 md:ps-8' : ''} ${i === 2 ? 'max-md:col-span-2 max-md:border-s-0 max-md:border-t max-md:ps-0' : ''}`}>
              <dt className="sr-only">{s.l}</dt>
              <dd>
                <span dir="ltr" className="block font-[family-name:var(--font-heading)] text-[44px] leading-none text-[#E8D5A8] [font-variant-numeric:lining-nums] [html[lang=ar]_<span className="block font-[family-name:var(--font-heading)] text-[44px] leading-none text-[#E8D5A8] [font-variant-numeric:lining-nums]">{s.v}</span>]:text-end">{s.v}</span>
                <span className="mt-2 block text-[12px] uppercase tracking-[0.2em] text-white/55 [html[lang=ar]_&]:text-[13px] [html[lang=ar]_&]:tracking-normal">{s.l}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h3 className="text-[26px] font-medium text-white [html[lang=ar]_&]:font-bold">{isAr ? 'فروعنا' : 'Our offices'}</h3>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {BRANCHES.map((b, i) => (
                <li key={b.en} className="flex items-center gap-5 py-4">
                  <span className="w-8 font-[family-name:var(--font-heading)] text-[22px] text-[#B38D42] [font-variant-numeric:lining-nums]" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[16px] text-white/90">{name(b)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[26px] font-medium text-white [html[lang=ar]_&]:font-bold">{isAr ? 'شركاؤنا حول العالم' : 'Partner firms worldwide'}</h3>
            <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {PARTNER_REGIONS.map((r) => (
                <div key={r.en} className="border-t border-[#B38D42]/40 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B38D42] [html[lang=ar]_&]:text-[13px] [html[lang=ar]_&]:tracking-normal">{name(r)}</p>
                  <ul className="mt-3 space-y-2 text-[15px] text-white/85">
                    {r.places.map((p) => (
                      <li key={p.en}>
                        {name(p)}
                        {p.cities ? <span className="text-white/50"> · {p.cities.map(name).join(isAr ? '، ' : ', ')}</span> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-5">
          <Link href={`/${locale}/contact`} className="ed-btn ed-btn-gold">
            {isAr ? 'ناقش ملفك الدولي معنا' : 'Discuss a cross-border matter'}
          </Link>
          <p className="text-sm text-white/50">
            {isAr ? 'الملفات خارج الإمارات تُدار بالتعاون مع مكاتب شريكة مرخّصة في كل دولة.' : 'Matters outside the UAE are handled with licensed partner firms in each country.'}
          </p>
        </div>
      </div>
    </section>
  );
}
