'use client';

import { usePathname } from 'next/navigation';
import { LuxuryAuthorityBand } from '@/components/ui/LuxuryAuthorityBand';
import { BuyerSellerFaqBand } from '@/components/seo/BuyerSellerFaqBand';
import { PageSeoSchemas } from '@/components/seo/PageSeoSchemas';
import { calendlyIntentForPath } from '@/lib/calendly';

const SKIP_PREFIXES = [
  '/privacy-policy',
  '/terms-of-use',
  '/do-not-sell',
  '/market-insights/full',
];

/**
 * Sitewide mid-funnel engagement: Calendly by intent + AEO FAQ band + WebPage schema.
 * Brokerage NAP stays in the footer only.
 */
export function PageEngagement() {
  const pathname = usePathname() || '/';
  if (SKIP_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return <PageSeoSchemas />;
  }

  const event = calendlyIntentForPath(pathname);
  return (
    <>
      <PageSeoSchemas />
      <LuxuryAuthorityBand key={event} calendlyEvent={event} />
      <BuyerSellerFaqBand intent={event} />
    </>
  );
}
