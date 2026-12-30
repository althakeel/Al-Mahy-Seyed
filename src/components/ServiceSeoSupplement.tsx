type DescriptionItem = { title: string; description: string };

const actionClass = 'inline-flex min-h-12 items-center justify-center rounded-md bg-[#B38D42] px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#9A7635] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B38D42]';

export function consultationUrl(message: string): string {
  return `https://wa.me/971504096028?text=${encodeURIComponent(message)}`;
}

function ConsultationLink({ href, label }: { href: string; label: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={actionClass}>{label}</a>;
}

export function SeoConsultationCta({ text, label, href }: { text?: string; label: string; href: string }) {
  return (
    <div className="bg-white px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto flex max-w-[1250px] flex-wrap items-center justify-center gap-4 rounded-2xl border border-[#B38D42]/25 bg-[#FAF8F5] px-5 py-6">
        {text && <p className="max-w-3xl flex-1 basis-[18rem] text-start text-base font-semibold leading-relaxed text-[#160A0A]">{text}</p>}
        <ConsultationLink href={href} label={label} />
      </div>
    </div>
  );
}

export function SeoAudienceSection({ title, items, label, href }: { title: string; items: DescriptionItem[]; label: string; href: string }) {
  return (
    <section className="border-y border-[#B38D42]/15 bg-[#FAF8F5] py-10 md:py-12">
      <div className="mx-auto max-w-[1250px] px-4 md:px-8">
        <h2 className="text-3xl font-bold leading-tight text-[#160A0A] md:text-4xl">{title}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {items.map(item => (
            <article key={item.title} className="rounded-2xl border border-[#B38D42]/20 bg-white p-6">
              <h3 className="text-xl font-bold text-[#160A0A]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#160A0A]/75 md:text-[15px]">{item.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex justify-center"><ConsultationLink href={href} label={label} /></div>
      </div>
    </section>
  );
}

export function SeoDocumentsSection({ title, intro, items, note }: { title: string; intro: string; items: string[]; note: string }) {
  return (
    <section className="border-y border-[#B38D42]/15 bg-[#F1EFF0]/60 py-10 md:py-12">
      <div className="mx-auto max-w-[1250px] px-4 md:px-8">
        <h2 className="max-w-4xl text-3xl font-bold leading-tight text-[#160A0A] md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#160A0A]/75 md:text-[15px]">{intro}</p>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {items.map(item => (
            <li key={item} className="flex items-start gap-3 rounded-xl border border-[#B38D42]/20 bg-white p-4">
              <span aria-hidden="true" className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#B38D42]/15 font-semibold text-[#8A682D]">✓</span>
              <span className="text-sm font-semibold leading-7 text-[#160A0A]">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-7 text-[#160A0A]/70">{note}</p>
      </div>
    </section>
  );
}
