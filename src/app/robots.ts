
import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-metadata';

const USER_AGENTS = [
  '*',
  'GPTBot',
  'OAI-SearchBot',
  'PerplexityBot',
  'ClaudeBot',
  'Google-Extended',
];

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

export default function robots(): MetadataRoute.Robots {
  return {
    rules: USER_AGENTS.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: DISALLOWED_ROUTES,
    })),
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
