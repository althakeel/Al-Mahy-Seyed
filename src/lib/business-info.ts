
import { getSiteUrl } from '@/lib/site-metadata';

export const BUSINESS_INFO = {
  // Company identity
  name: 'Almahy Legal Services',
  nameAr: 'الماحي للخدمات القانونية',

  // Contact details
  telephone: '+97142648831',
  email: 'info@almahy.com',

  // Office address
  streetAddress:
    '2nd Floor, Al Saqr Business Tower, Sheikh Zayed Road',

  addressLocality: 'Dubai',
  addressRegion: 'Dubai',
  addressCountry: 'AE',
  postalCode: '',

  // Geographic coordinates from the SEO document
 geo: {
  latitude: 25.2139552,
  longitude: 55.278056,
},

googleMapsUrl:
  'https://www.google.com/maps/place/Almahy+Legal+Services/@25.21396,55.2754811,750m/data=!3m3!1e3!4b1!5s0x3e5f6a26defbbce5:0x815e4f8b97a871cd!4m6!3m5!1s0x3e5f434f5fdaba03:0x37097f69d9d98181!8m2!3d25.2139552!4d55.278056!16s%2Fg%2F11rk88bxfm',

  // Website
  url: getSiteUrl(),

  // Business information
  priceRange: '$$',

  areaServed: [
    'Dubai',
    'United Arab Emirates',
  ],
} as const;
