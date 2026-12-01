import { buildBlogSitemapEntries } from '@/lib/sitemap-builders';
import { sitemapEntriesToXml, xmlSitemapResponse } from '@/lib/sitemap-xml';

export const revalidate = 3600;

export async function GET() {
  const entries = await buildBlogSitemapEntries();
  return xmlSitemapResponse(sitemapEntriesToXml(entries));
}
