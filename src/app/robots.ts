import type { MetadataRoute } from 'next';
import { SEO_CONFIG } from '@/lib/seo';
import { SEGMENTED_SITEMAP_PATHS } from '@/lib/sitemap-builders';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const baseUrl = SEO_CONFIG.siteUrl;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/listings?', '/&', '/cdn-cgi/'],
      },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'Claude-Web', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Applebot-Extended', allow: '/' },
      { userAgent: 'Bytespider', allow: '/' },
      { userAgent: 'Google-Extended', allow: '/' },
      { userAgent: 'CCBot', allow: '/' },
      { userAgent: 'cohere-ai', allow: '/' },
      { userAgent: 'Meta-ExternalAgent', allow: '/' },
    ],
    host: baseUrl,
    sitemap: [
      `${baseUrl}/sitemap.xml`,
      ...SEGMENTED_SITEMAP_PATHS.map((path) => `${baseUrl}${path}`),
    ],
  };
}
