import type { MetadataRoute } from 'next';
import { getPostsWithCache } from '@/lib/blog/cache';
import { blogCategories } from '@/lib/blog-categories';
import { NEIGHBORHOOD_SLUGS } from '@/data/neighborhoods';
import { SEO_CONFIG } from '@/lib/seo';
import {
  STATIC_SITEMAP_ROUTES,
  STATIC_BLOG_SLUGS,
  dedupeSitemapEntries,
} from '@/lib/sitemap-routes';
import { PRIMARY_AREA_SLUGS } from '@/lib/primary-areas';

type SitemapEntry = MetadataRoute.Sitemap[number];

function nowIso(): string {
  return new Date().toISOString();
}

/** Core marketing / service / legal URLs (stable). */
export function buildStaticSitemapEntries(baseUrl = SEO_CONFIG.siteUrl): SitemapEntry[] {
  const currentDate = nowIso();
  return STATIC_SITEMAP_ROUTES.map((route) => ({
    url: route.path === '/' ? baseUrl : `${baseUrl}${route.path}`,
    lastModified: currentDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

/** Primary corridors + 117 expert neighborhoods under /areas/*. */
export function buildAreasSitemapEntries(baseUrl = SEO_CONFIG.siteUrl): SitemapEntry[] {
  const currentDate = nowIso();

  const neighborhoodUrls = NEIGHBORHOOD_SLUGS.map((slug) => ({
    url: `${baseUrl}/areas/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: slug === 'summerlin' || slug === 'henderson' ? 0.8 : 0.7,
  }));

  const primaryAreaUrls = PRIMARY_AREA_SLUGS.map((slug) => ({
    url: `${baseUrl}/areas/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: slug === 'summerlin' || slug === 'henderson' ? 0.85 : 0.8,
  }));

  return dedupeSitemapEntries([...primaryAreaUrls, ...neighborhoodUrls]);
}

/** Blog index, categories, CMS posts, and curated static posts. */
export async function buildBlogSitemapEntries(
  baseUrl = SEO_CONFIG.siteUrl
): Promise<SitemapEntry[]> {
  const currentDate = nowIso();
  const posts = await getPostsWithCache();

  const blogPostUrls = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.dateModified || post.date || currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  const staticBlogUrls = STATIC_BLOG_SLUGS.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  const blogCategoryUrls = blogCategories.map((category) => ({
    url: `${baseUrl}/blog/category/${category.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return dedupeSitemapEntries([
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    ...blogCategoryUrls,
    ...blogPostUrls,
    ...staticBlogUrls,
  ]);
}

/** Full combined sitemap (backward-compatible root /sitemap.xml). */
export async function buildFullSitemapEntries(
  baseUrl = SEO_CONFIG.siteUrl
): Promise<SitemapEntry[]> {
  const [blog] = await Promise.all([buildBlogSitemapEntries(baseUrl)]);
  // Static routes already include /blog — drop duplicate from blog builder if present
  return dedupeSitemapEntries([
    ...buildStaticSitemapEntries(baseUrl),
    ...buildAreasSitemapEntries(baseUrl),
    ...blog,
  ]);
}

export const SEGMENTED_SITEMAP_PATHS = [
  '/sitemaps/static.xml',
  '/sitemaps/areas.xml',
  '/sitemaps/blog.xml',
] as const;
