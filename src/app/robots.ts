
import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-metadata';

// Restricted administrative and private routes
const DISALLOWED_ROUTES = [
  '/dashboard',
  '/admin',
  '/login',
  '/portal',
  '/profile',
  '/en/dashboard',
  '/ar/dashboard',
  '/en/admin',
  '/ar/admin',
  '/en/login',
  '/ar/login',
  '/en/profile',
  '/ar/profile',
  '/api/',
];

// AI search, assistant and training crawlers
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'PerplexityBot',
  'ClaudeBot',
  'Google-Extended',
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_ROUTES,
      },
      {
        userAgent: AI_CRAWLERS,
        allow: '/',
        disallow: DISALLOWED_ROUTES,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
