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
      aria-label="Office property listings"
    >
      {!compact ? (
        <div className="container mx-auto px-4 py-10 text-left sm:px-6 sm:text-center">
          <h2 className="font-display text-3xl font-semibold text-[#1c1612] lg:text-4xl">
            Homes for sale in Las Vegas
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg text-[#3f3832]">
            Active MLS listings from Dr. Jan Duffy and Berkshire Hathaway
            HomeServices Nevada Properties in Summerlin, Henderson, and Las Vegas.
          </p>
        </div>
      ) : null}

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
            Loading office listings…
          </div>
        )}
      </div>

      {!compact ? (
        <div className="container pb-12 pt-8 text-center">
          <a href="/listings" className="inline-flex bg-[#8f3d2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6e2e22]">
            Browse Las Vegas listings
          </a>
          <p className="mt-4 text-xs text-[#3f3832]">
            MLS data courtesy of RealScout. Information deemed reliable but not
            guaranteed.
          </p>
        </div>
      ) : null}
    </section>
  );
}
