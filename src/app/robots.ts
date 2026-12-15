
import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-metadata';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: [
        '*',
        'GPTBot',
        'OAI-SearchBot',
        'PerplexityBot',
        'ClaudeBot',
        'Google-Extended',
      ],
      allow: '/',
      disallow: [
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
      ],
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
