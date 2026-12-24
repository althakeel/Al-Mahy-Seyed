import { countryPassportContent } from '@/lib/second-passport-seo-content';

import { SHOW_CORPORATE_SERVICES } from '@/lib/feature-flags';
import type { MetadataRoute } from 'next';
import { INDUSTRY_SLUGS } from '@/lib/industries-content';
import { listLegalNews } from '@/lib/legal-news-server';
import { SHOW_PRICING } from '@/lib/feature-flags';
import { listBlogSummariesFromMongo } from '@/lib/blogs-server';
import {
  getSiteUrl,
  buildLocalePath,
  buildHreflangLanguages,
} from '@/lib/site-metadata';
import { team } from '@/data/team';
import { SERVICE_LANDING_SLUGS } from '@/lib/service-landing-content';

// ========================================
// SITEMAP CONFIGURATION
// ========================================

const LOCALES = ['en', 'ar'] as const;

type SitemapEntry = MetadataRoute.Sitemap[number];

const SECOND_PASSPORT_COUNTRIES = Object.keys(countryPassportContent);

const SERVICE_ROUTES = [
  '/legal-services',
  '/corporate-services',
  '/accounting-services',
  '/notary-public-services',


  '/expert-reports',
  ...SERVICE_LANDING_SLUGS.map((slug) => `/${slug}`),
];

// ========================================
// LOCALIZED URL GENERATOR
// ========================================

// Generates the English and Arabic versions
// consecutively with identical SEO settings.

function createLocalizedEntries(
  baseUrl: string,
  path: string,
  priority: number,
  lastModified?: Date,
): SitemapEntry[] {
  const languages = buildHreflangLanguages(
    path,
    baseUrl,
  );

  return LOCALES.map(
    (locale): SitemapEntry => ({
      url: `${baseUrl}${buildLocalePath(locale, path)}`,

      alternates: {
        languages,
      },

      changeFrequency: 'daily',

      priority,

      ...(lastModified ? { lastModified } : {}),
    }),
  );
}

// ========================================
// SITEMAP GENERATION
// ========================================

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();

  const entries: SitemapEntry[] = [];

  // ======================================
  // 1. HOMEPAGE
  // ======================================
  // English and Arabic have equal priority.

  entries.push(
    ...createLocalizedEntries(baseUrl, '', 1.0),
  );

  // ======================================
  // 2. OUR SERVICES
  // ======================================

  entries.push(
    ...createLocalizedEntries(
      baseUrl,
      '/services',
      0.9,
    ),
  );

  // Individual service pages

  for (const route of SERVICE_ROUTES) {
    if (!SHOW_CORPORATE_SERVICES && route === '/corporate-services') continue;
    entries.push(
      ...createLocalizedEntries(
        baseUrl,
        route,
        0.8,
      ),
    );
  }

  // Industry pages (who we serve)

  entries.push(
    ...createLocalizedEntries(
      baseUrl,
      '/industries',
      0.8,
    ),
  );

  for (const slug of INDUSTRY_SLUGS) {
    entries.push(
      ...createLocalizedEntries(
        baseUrl,
        `/industries/${slug}`,
        0.7,
      ),
    );
  }

  // Second passport main page

  entries.push(
    ...createLocalizedEntries(
      baseUrl,
      '/second-passport',
      0.8,
    ),
  );

  // Individual second passport countries

  for (const country of SECOND_PASSPORT_COUNTRIES) {
    entries.push(
      ...createLocalizedEntries(
        baseUrl,
        `/second-passport/${country}`,
        0.7,
      ),
    );
  }

  // Pricing and service packages

  if (SHOW_PRICING) {
    entries.push(
      ...createLocalizedEntries(
        baseUrl,
        '/pricing-table',
        0.8,
      ),
    );
  }

  // ======================================
  // 3. BLOGS
  // ======================================

  entries.push(
    ...createLocalizedEntries(
      baseUrl,
      '/blogs',
      0.9,
    ),
  );

  // Individual blog articles
  // Automatically retrieved from MongoDB.

  try {
    const blogs = await listBlogSummariesFromMongo();

    for (const blog of blogs) {
      if (!blog.slug) continue;

      const createdAt = blog.createdAt
        ? new Date(blog.createdAt)
        : undefined;

      const lastModified =
        createdAt &&
        Number.isFinite(createdAt.getTime())
          ? createdAt
          : undefined;

      entries.push(
        ...createLocalizedEntries(
          baseUrl,
          `/blogs/${encodeURIComponent(blog.slug)}`,
          0.7,
          lastModified,
        ),
      );
    }
  } catch (error) {
    console.error(
      'Sitemap blog loading failed. Continuing with other pages.',
      error,
    );
  }

  // ======================================
  // 4. LEGAL NEWS
  // ======================================

  entries.push(
    ...createLocalizedEntries(
      baseUrl,
      '/legal-news',
      0.9,
    ),
  );

  // ======================================

  // Individual published legal news articles
  try {
    const news = await listLegalNews();

    for (const article of news) {
      if (!article.slug || article.status !== 'published') continue;

      const modified = new Date(
        article.updatedAt || article.createdAt || article.date
      );

      entries.push(
        ...createLocalizedEntries(
          baseUrl,
          `/legal-news/${encodeURIComponent(article.slug)}`,
          0.7,
          Number.isFinite(modified.getTime())
            ? modified
            : undefined,
        ),
      );
    }
  } catch (error) {
    console.error(
      'Sitemap legal news loading failed.',
      error,
    );
  }

  // 5. WHO ARE WE / ABOUT US
  // ======================================

  entries.push(
    ...createLocalizedEntries(
      baseUrl,
      '/about',
      0.9,
    ),
  );

  // Individual team member profiles

  for (const member of team) {
    if (!member.slug) continue;

    entries.push(
      ...createLocalizedEntries(
        baseUrl,
        `/about/team/${member.slug}`,
        0.6,
      ),
    );
  }

  // ======================================
  // 6. CONTACT US
  // ======================================

  entries.push(
    ...createLocalizedEntries(
      baseUrl,
      '/contact',
      0.9,
    ),
  );

  // ======================================
  // 7. OTHER PUBLIC PAGES
  // ======================================

const otherRoutes = [
  '/court-fees-calculator',
  '/privacy',
  '/terms',
] as const;

  for (const route of otherRoutes) {
    entries.push(
      ...createLocalizedEntries(
        baseUrl,
        route,
        0.5,
      ),
    );
  }

  // ======================================
  // 8. REMOVE DUPLICATE URLS
  // ======================================

  return Array.from(
    new Map(
      entries.map((entry) => [entry.url, entry]),
    ).values(),
  );
}
