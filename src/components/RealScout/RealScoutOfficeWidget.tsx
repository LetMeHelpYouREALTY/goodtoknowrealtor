'use client';

import { useEffect, useRef, useState } from 'react';
import {
  REALSCOUT_AGENT_ENCODED_ID,
  REALSCOUT_OFFICE_LISTINGS_DEFAULTS,
} from '@/lib/realscout';

declare global {
  interface HTMLElementTagNameMap {
    'realscout-office-listings': HTMLElement & {
      'agent-encoded-id': string;
      'sort-order': string;
      'listing-status': string;
      'property-types': string;
    };
  }
}

type RealScoutOfficeWidgetProps = {
  /** When true, omits the section heading (e.g. when embedded via PageHero). */
  compact?: boolean;
  className?: string;
};

/**
 * RealScout office listings band. Mounts the custom element only when near
 * the viewport to reduce above-the-fold main-thread work (CWV).
 */
export function RealScoutOfficeWidget({
  compact = false,
  className = '',
}: RealScoutOfficeWidgetProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '160px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`realscout-office-band border-y border-[#1c1612]/15 bg-[#f4efe6] ${className}`}
      aria-label="Homes for sale in Las Vegas"
    >
      {!compact ? (
        <div className="container mx-auto px-4 py-10 text-left sm:px-6 sm:text-center">
          <h2 className="font-display text-3xl font-semibold text-[#1c1612] lg:text-4xl">
            Homes for sale in Las Vegas
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-[#3f3832]">
            Browse current homes with Dr. Jan Duffy and Berkshire Hathaway
            HomeServices Nevada Properties in Summerlin, Henderson, and Las Vegas.
          </p>
        </div>
      ) : (
        <div className="container mx-auto px-4 pb-2 pt-8 sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-[#1c1612] sm:text-3xl">
            Homes for sale right now
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#3f3832]">
            Tap a home for photos, price, and details—or call/text (702) 500-1955 to tour.
          </p>
        </div>
      )}

      <div className="realscout-office-widget-shell w-full px-0">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .realscout-office-widget-shell realscout-office-listings {
                --rs-listing-divider-color: #8f3d2c;
                display: block;
                width: 100% !important;
                max-width: 100% !important;
                min-height: 480px;
              }
              .realscout-office-widget-shell realscout-office-listings img {
                max-width: 100%;
                height: auto;
              }
            `,
          }}
        />
        {shouldMount ? (
          <realscout-office-listings
            agent-encoded-id={REALSCOUT_AGENT_ENCODED_ID}
            sort-order={REALSCOUT_OFFICE_LISTINGS_DEFAULTS.sortOrder}
            listing-status={REALSCOUT_OFFICE_LISTINGS_DEFAULTS.listingStatus}
            property-types={REALSCOUT_OFFICE_LISTINGS_DEFAULTS.propertyTypes}
            className="block w-full"
          />
        ) : (
          <div
            className="flex min-h-[160px] items-center justify-center text-sm text-[#3f3832]"
            aria-hidden="true"
          >
            Loading homes for sale…
          </div>
        )}
      </div>

      <div className={`container text-center ${compact ? 'pb-10 pt-6' : 'pb-12 pt-8'}`}>
        {!compact ? (
          <a href="/listings" className="inline-flex bg-[#8f3d2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6e2e22]">
            Browse more Las Vegas homes
          </a>
        ) : null}
        <p className={`text-xs text-[#3f3832] ${compact ? '' : 'mt-4'}`}>
          Home details come from public listings. Details are believed accurate but not
          guaranteed. Equal housing opportunity.
        </p>
      </div>
    </section>
  );
}
