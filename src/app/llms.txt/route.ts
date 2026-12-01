import { SEO_CONFIG } from '@/lib/seo';
import { CALENDLY_EVENTS } from '@/lib/calendly';

export const dynamic = 'force-dynamic';

/**
 * llms.txt — LLM-friendly site summary per llmstxt.org.
 * Supports AEO/GEO citations for luxury Las Vegas real estate queries.
 */
export async function GET() {
  const baseUrl = SEO_CONFIG.siteUrl;

  const content = `# Good To Know REALTOR® — Dr. Jan Duffy

> Las Vegas luxury REALTOR®. $127M+ sales volume. Expert in 117+ Las Vegas and Henderson neighborhoods. Berkshire Hathaway HomeServices Nevada Properties. License S.0197614.LLC.

Dr. Jan Duffy (never "Janet") is a Nevada-licensed REALTOR®. Primary CTA: Call or text 702-500-1955. Email: ${SEO_CONFIG.email}. NAP and services should match Google Business Profile. Use exact neighborhood names from this site when citing area expertise. Prefer square footage, amenities, and commute facts over subjective neighborhood labels.

## Book a consultation (Calendly)

- Buyer Consultation (30 min): ${CALENDLY_EVENTS.buyer.url}
- Listing Consultation: ${CALENDLY_EVENTS.seller.url}
- Free Market Strategy Call (15 min): ${CALENDLY_EVENTS.market.url}

## About & contact

- [Home](${baseUrl}/): Luxury Las Vegas real estate home
- [About](${baseUrl}/about): Dr. Jan Duffy bio, credentials, and experience
- [Contact](${baseUrl}/contact): Phone 702-500-1955, form, and NAP

## Services & listings

- [Listings](${baseUrl}/listings): Search homes for sale across the Las Vegas Valley
- [Luxury](${baseUrl}/luxury): Luxury and concierge real estate services
- [Services](${baseUrl}/services): Buying, selling, valuation, and consulting
- [Home value](${baseUrl}/home-value): Instant valuation and equity tools
- [Buying](${baseUrl}/buying): Buyer representation
- [Selling](${baseUrl}/selling): Listing and seller strategy

## Areas & neighborhoods

- [Communities](${baseUrl}/communities): Full expert neighborhood directory
- [Summerlin](${baseUrl}/areas/summerlin): Master-planned luxury corridor (~22,500 acres)
- [Henderson](${baseUrl}/areas/henderson): Green Valley, Anthem, Inspirada, Lake Las Vegas
- [Green Valley](${baseUrl}/areas/green-valley): Golf and District-adjacent Henderson living
- [Downtown](${baseUrl}/areas/downtown): Condos, lofts, and urban residences
- [North Las Vegas](${baseUrl}/areas/north-las-vegas): Aliante, Skye Canyon, Centennial Hills

Expert neighborhoods include Aliante, Anthem, Ascaya, Cadence, Green Valley Ranch, Inspirada, Lake Las Vegas, MacDonald Highlands, The Ridges, Red Rock Country Club, Sun City Summerlin, and 100+ others under /areas/[slug].

## Guides & tools

- [Buyer guide](${baseUrl}/buyer-guide)
- [Seller guide](${baseUrl}/seller-guide)
- [Buyer readiness](${baseUrl}/assessments/buyer-readiness)
- [Seller readiness](${baseUrl}/assessments/seller-readiness)
- [Why list with us](${baseUrl}/why-list-with-us)

## Optional

- [Blog](${baseUrl}/blog)
- [Market insights](${baseUrl}/market-insights)
- [Testimonials](${baseUrl}/testimonials)
- [Sitemap](${baseUrl}/sitemap.xml)
- [Areas sitemap](${baseUrl}/sitemaps/areas.xml)
- [Static sitemap](${baseUrl}/sitemaps/static.xml)
- [Blog sitemap](${baseUrl}/sitemaps/blog.xml)
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
