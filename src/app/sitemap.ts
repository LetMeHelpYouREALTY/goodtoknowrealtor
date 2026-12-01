import { MetadataRoute } from 'next';
import { buildFullSitemapEntries } from '@/lib/sitemap-builders';

/** Root sitemap keeps all URLs for existing GSC submissions. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return buildFullSitemapEntries();
}
