'use client';

import { usePathname } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { generateSpeakableWebPageSchema, SEO_CONFIG } from '@/lib/seo';

function titleFromPath(pathname: string): string {
  if (pathname === '/') return SEO_CONFIG.defaultTitle;
  const parts = pathname
    .split('/')
    .filter(Boolean)
    .map((part) =>
      part
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    );
  return `${parts.join(' · ')} | Dr. Jan Duffy`;
}

/**
 * Per-route WebPage + speakable schema for AEO/GEO.
 * Brokerage details remain in root RealEstateAgent schema and footer NAP only.
 * FAQPage schema is emitted by BuyerSellerFaqBand with the visible Q&A.
 */
export function PageSeoSchemas() {
  const pathname = usePathname() || '/';
  const schema = generateSpeakableWebPageSchema({
    title: titleFromPath(pathname),
    description: SEO_CONFIG.defaultDescription,
    url: pathname,
    speakableCssSelectors: ['h1', 'h2', '[data-speakable]'],
  });

  return <JsonLd data={schema} />;
}
