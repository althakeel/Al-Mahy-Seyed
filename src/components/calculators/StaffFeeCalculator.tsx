'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import {
  ensureDashboardAccessRequest,
  getCachedDashboardAccess,
  isPrimaryAdminEmail,
  normalizeEmail,
} from '@/lib/admin-access';
import type { Lang } from '@/lib/office-fees';

// Loaded only after access is confirmed, so the fee schedule is not part of the page's first bundle.
const OfficeFeesCalculator = dynamic(() => import('@/components/calculators/OfficeFeesCalculator'), { ssr: false });

type Gate = 'checking' | 'allowed' | 'denied';

export default function StaffFeeCalculator({ locale }: { locale: Lang }) {
  const router = useRouter();
  const [gate, setGate] = useState<Gate>('checking');
  const isAr = locale === 'ar';

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user?.email) {
        router.push(`/${locale}/login`);
        return;
      }
      const email = normalizeEmail(user.email);
      if (isPrimaryAdminEmail(email) || getCachedDashboardAccess(email)?.status === 'active') {
        setGate('allowed');
        return;
      }
      ensureDashboardAccessRequest(email)
        .then((access) => setGate(access?.status === 'active' ? 'allowed' : 'denied'))
        .catch(() => setGate('denied'));
    });
    return () => unsubscribe();
  }, [locale, router]);

  return (
    <main dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen bg-[#F7F4EE] pb-20 text-[#0E1A2B]">
      <section className="bg-[#0E1A2B] pb-12 pt-32 text-white md:pt-36">
        <div className="ed-container flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="ed-eyebrow">{isAr ? 'أداة داخلية للفريق' : 'Internal staff tool'}</p>
            <h1 className="mt-5 text-[clamp(34px,4.4vw,56px)] font-medium leading-tight [html[lang=ar]_&]:font-bold">
              {isAr ? 'حاسبة أتعاب المكتب' : 'Office Fee Calculator'}
            </h1>
            <p className="mt-4 max-w-2xl text-white/65">
              {isAr
                ? 'اختر نوع القضية وصفة الموكل ونوع العميل، وعرض الأتعاب يطلع فورًا حسب لائحة أتعاب المكتب. هذه الصفحة غير ظاهرة للزوار ولا لمحركات البحث.'
                : 'Pick the case type, client role and client type, and the fee quote updates instantly from the office fee schedule. This page is hidden from visitors and search engines.'}
            </p>
          </div>
          <Link href={`/${locale}/dashboard`} className="ed-btn ed-btn-ghost-light">
            {isAr ? 'العودة إلى لوحة التحكم' : 'Back to dashboard'}
          </Link>
        </div>
      </section>
      <section className="ed-container pt-12">
        {gate === 'checking' ? (
          <p className="text-[#0E1A2B]/60">{isAr ? 'جارٍ التحقق من الصلاحية…' : 'Checking access…'}</p>
        ) : gate === 'denied' ? (
          <p className="border border-[#0E1A2B]/10 bg-white p-6">
            {isAr ? 'هذه الأداة متاحة لفريق المكتب فقط بعد موافقة المدير.' : 'This tool is available to office staff only, after admin approval.'}
          </p>
        ) : (
          <OfficeFeesCalculator locale={locale} />
        )}
      </section>
    </main>
  );
}
