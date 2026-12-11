import type { MetadataRoute } from 'next';
import { programs } from '@/data/programs';
import { blogPosts } from '@/data/blog';
import { CATEGORY_SLUGS } from '@/data/categories';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cademyx.com').replace(/\/+$/, '');

  // Primary static indexable routes (excludes utility/noindex routes like /thank-you and /cookie-preferences)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/programs`,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/schedule-a-consultation`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: '2026-12-01',
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: '2026-12-01',
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      lastModified: '2026-11-24',
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];

  // Program category taxonomy routes (all 15 approved subject disciplines)
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORY_SLUGS.map((slug) => ({
    url: `${baseUrl}/program-categories/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Individual academic program tracks (all 3 Doctorate tracks, 4 Certification tracks, and subject courses)
  const programRoutes: MetadataRoute.Sitemap = programs.map((p) => ({
    url: `${baseUrl}/programs/${p.slug}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Editorial guides and blog posts with verified publication dates
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const parsedDate = Date.parse(post.publishedAt);
    const lastModified =
      post.publishedDateIso ||
      (Number.isNaN(parsedDate) ? undefined : new Date(parsedDate).toISOString().split('T')[0]);
    return {
      url: `${baseUrl}/blog/${post.slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'monthly',
      priority: 0.75,
    };
  });

  return [...staticRoutes, ...categoryRoutes, ...programRoutes, ...blogRoutes];
}
