type InformationItem = {
  title: string;
  description: string;
};

interface ServiceInformationSectionProps {
  isArabic: boolean;
  eyebrow: string;
  title: string;
  numbered?: boolean;
  items: InformationItem[];
}

export default function ServiceInformationSection({
  isArabic,
  eyebrow,
  title,
  numbered,
  items,
}: ServiceInformationSectionProps) {
  return (
    <section
      dir={isArabic ? 'rtl' : 'ltr'}
      className="border-y border-[#B38D42]/10 bg-[#FAF8F5] py-10 md:py-14"
    >
      <div className="mx-auto max-w-[1250px] px-4 md:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B38D42]">{eyebrow}</p>

          <h2 className="mt-3 text-3xl font-bold text-[#0E1A2B] md:text-4xl">{title}</h2>

          <div className="mt-4 h-px w-16 bg-[#B38D42]/60" />
        </div>

        <div className={numbered ? 'grid gap-5 lg:grid-cols-3' : 'grid gap-4 md:grid-cols-2'}>
          {items.map((item, index) => (
            <article
              key={item.title}
              className={
                numbered
                  ? 'rounded-xl border-t-2 border-[#B38D42] bg-white p-6 shadow-sm'
                  : 'rounded-[18px] border border-[#B38D42]/20 bg-white p-5 md:p-7'
              }
            >
              <span
                className={
                  numbered
                    ? 'font-serif text-5xl text-[#916924]'
                    : 'text-xs font-bold tracking-widest text-[#B38D42]'
                }
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="mt-2 text-xl font-bold text-[#0E1A2B]">{item.title}</h3>

              <p className="mt-3 text-[15px] leading-8 text-[#0E1A2B]/75">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
