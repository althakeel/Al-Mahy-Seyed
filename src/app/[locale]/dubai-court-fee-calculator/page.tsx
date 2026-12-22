import type { Metadata } from "next";
import CourtFeeCalculator from "@/components/court-fee-calculator/CourtFeeCalculator";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === "ar";

  return {
    title: ar
      ? "حاسبة رسوم محاكم دبي | الماحي للخدمات القانونية"
      : "Dubai Court Fee Calculator | Almahy Legal Services",

    description: ar
      ? "احسب الرسوم القضائية التقديرية لمحاكم دبي."
      : "Estimate judicial fees for Dubai Courts with the Almahy Court Fee Calculator.",

    robots: {
      index: false,
      follow: true,
    },

    alternates: {
      canonical: `https://www.almahy.com/${ar ? "ar" : "en"}/dubai-court-fee-calculator`,
      languages: {
        en: "https://www.almahy.com/en/dubai-court-fee-calculator",
        ar: "https://www.almahy.com/ar/dubai-court-fee-calculator",
      },
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;

  return (
    <CourtFeeCalculator
      locale={locale === "ar" ? "ar" : "en"}
    />
  );
}