/**
 * Almahy offices and cooperating partners (confirmed by Mahy, 21 Dec 2026).
 * Edit this list to add or remove locations; the homepage and About page read from it.
 */
export type NetworkPlace = { ar: string; en: string; cities?: { ar: string; en: string }[] };

export const BRANCHES: NetworkPlace[] = [
  { ar: 'دبي، الإمارات', en: 'Dubai, UAE' },
  { ar: 'الشارقة، الإمارات', en: 'Sharjah, UAE' },
  { ar: 'الفجيرة، الإمارات', en: 'Fujairah, UAE' },
  { ar: 'مصر', en: 'Egypt' },
  { ar: 'قطر', en: 'Qatar' },
  { ar: 'تركيا', en: 'Türkiye' },
];

export const PARTNER_REGIONS: { ar: string; en: string; places: NetworkPlace[] }[] = [
  {
    ar: 'الخليج والشرق الأوسط', en: 'Gulf & Middle East',
    places: [
      { ar: 'السعودية', en: 'Saudi Arabia', cities: [{ ar: 'جدة', en: 'Jeddah' }, { ar: 'الرياض', en: 'Riyadh' }, { ar: 'الخبر', en: 'Al Khobar' }] },
      { ar: 'الكويت', en: 'Kuwait' },
    ],
  },
  {
    ar: 'أوروبا', en: 'Europe',
    places: [
      { ar: 'فرنسا', en: 'France' },
      { ar: 'المملكة المتحدة (عدة مكاتب)', en: 'United Kingdom (several firms)' },
    ],
  },
  {
    ar: 'آسيا', en: 'Asia',
    places: [
      { ar: 'ماليزيا', en: 'Malaysia' },
      { ar: 'إندونيسيا', en: 'Indonesia' },
      { ar: 'اليابان', en: 'Japan' },
      { ar: 'هونغ كونغ', en: 'Hong Kong' },
    ],
  },
  {
    ar: 'أفريقيا', en: 'Africa',
    places: [
      { ar: 'أوغندا', en: 'Uganda' },
      { ar: 'السنغال', en: 'Senegal' },
      { ar: 'تنزانيا', en: 'Tanzania' },
    ],
  },
  {
    ar: 'الأمريكتان', en: 'Americas',
    places: [
      { ar: 'الولايات المتحدة', en: 'United States', cities: [{ ar: 'واشنطن', en: 'Washington' }, { ar: 'أوهايو', en: 'Ohio' }] },
    ],
  },
];
