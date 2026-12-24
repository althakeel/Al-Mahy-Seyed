import Link from 'next/link';

export function PassportGoldenVisa({ locale, title, body, label }: { locale: string; title: string; body: string[]; label: string }) {
  return (
    <section className="bg-white py-10 md:py-12">
      <div className="mx-auto max-w-[1250px] px-4 md:px-8">
        <div className="grid gap-6 rounded-[18px] border border-[#B38D42]/25 bg-[#FAF8F5] p-6 md:p-9 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-[#0E1A2B] md:text-4xl">{title}</h2>
            {body.map(paragraph => <p key={paragraph} className="mt-4 max-w-3xl text-sm leading-7 text-[#0E1A2B]/75 md:text-[15px]">{paragraph}</p>)}
          </div>
          <Link href={`/${locale}/corporate-services`} className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#B38D42] px-6 py-3 text-center font-semibold text-white hover:bg-[#9A7635] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B38D42]">{label}</Link>
        </div>
      </div>
    </section>
  );
}

export function PassportApproach({ title, intro, items }: { title: string; intro: string; items: { title: string; desc: string }[] }) {
  return (
    <section className="bg-white py-10 md:py-12">
      <div className="mx-auto max-w-[1250px] px-4 md:px-8">
        <h2 className="max-w-4xl text-3xl font-bold leading-tight text-[#0E1A2B] md:text-4xl">{title}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#0E1A2B]/75 md:text-[15px]">{intro}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map(item => <article key={item.title} className="rounded-[18px] border border-[#B38D42]/20 bg-[#FAF8F5] p-6"><h3 className="text-xl font-bold text-[#0E1A2B]">{item.title}</h3><p className="mt-3 text-sm leading-7 text-[#0E1A2B]/75 md:text-[15px]">{item.desc}</p></article>)}
        </div>
      </div>
    </section>
  );
}
