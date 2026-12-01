import React from 'react';
import Link from 'next/link';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';
import { AgentPortrait } from '@/components/ui/AgentPortrait';

export type PageHeroProps = {
  title: string;
  subtitle?: string;
  /** Kept for compatibility; desk heroes ignore gold gradients. */
  gradientFromClassName?: string;
  gradientToClassName?: string;
  children?: React.ReactNode;
  backgroundImageUrl?: string;
  /** When false, skips the office listings band below the hero. Default: true */
  showOfficeListings?: boolean;
  /** When false, hides the agent headshot. Default: true */
  showAgentPortrait?: boolean;
};

/**
 * Sitewide page masthead: one H1, NAP-friendly subtitle, agent seal,
 * then RealScout office listings under the hero.
 */
export function PageHero({
  title,
  subtitle,
  children,
  backgroundImageUrl,
  showOfficeListings = true,
  showAgentPortrait = true,
}: PageHeroProps) {
  return (
    <>
      <section className="relative border-b border-[#1c1612]/15 bg-[#f4efe6] text-[#1c1612]">
        {backgroundImageUrl ? (
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: `url(${backgroundImageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            aria-hidden
          />
        ) : null}
        <div className="container relative mx-auto px-4 py-14 sm:px-6 lg:py-20">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8f3d2c]">
                Good To Know REALTOR®
              </p>
              <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#3f3832]">
                  {subtitle}
                </p>
              ) : null}
              <p className="mt-4 text-sm text-[#3f3832]">
                Dr. Jan Duffy · Call/Text{' '}
                <a href="tel:702-500-1955" className="font-semibold text-[#8f3d2c] underline-offset-2 hover:underline">
                  (702) 500-1955
                </a>
                {' '}
                · Berkshire Hathaway HomeServices Nevada Properties · License S.0197614.LLC
              </p>
              {children ? (
                <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                  {children}
                </div>
              ) : (
                <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                  <a
                    href="tel:702-500-1955"
                    className="inline-flex bg-[#8f3d2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6e2e22]"
                  >
                    Call or text (702) 500-1955
                  </a>
                  <Link
                    href="#book-market"
                    className="text-sm font-semibold underline decoration-[#8f3d2c] underline-offset-4"
                  >
                    Book a consultation
                  </Link>
                </div>
              )}
            </div>
            {showAgentPortrait ? (
              <AgentPortrait size="lg" priority className="justify-self-center lg:justify-self-end" />
            ) : null}
          </div>
        </div>
      </section>
      {showOfficeListings ? <RealScoutOfficeWidget compact /> : null}
    </>
  );
}
