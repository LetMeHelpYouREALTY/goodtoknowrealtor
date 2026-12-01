import Link from 'next/link';
import { AgentPortrait } from '@/components/ui/AgentPortrait';
import { CalendlyInline } from '@/components/Calendly/CalendlyInline';
import {
  CALENDLY_EVENTS,
  type CalendlyEventKey,
} from '@/lib/calendly';

type LuxuryAuthorityBandProps = {
  /** Page-intent Calendly event (one of three). */
  calendlyEvent: CalendlyEventKey;
  /** Optional override for the H2 (defaults to event heading). */
  heading?: string;
  /** Optional override for supporting copy. */
  subheading?: string;
  /** When false, skip the Calendly embed (portrait + phone only). */
  showCalendly?: boolean;
  className?: string;
};

/**
 * Mid-page engagement band: agent portrait + NAP/CTA + one Calendly widget.
 * Place once per page in the primary conversion section.
 */
export function LuxuryAuthorityBand({
  calendlyEvent,
  heading,
  subheading,
  showCalendly = true,
  className = '',
}: LuxuryAuthorityBandProps) {
  const event = CALENDLY_EVENTS[calendlyEvent];
  const h2 = heading ?? event.heading;
  const lead = subheading ?? event.subheading;

  return (
    <div className={className}>
      <section
        className="border-y border-[#1c1612]/15 bg-[#f4efe6] py-14 text-[#1c1612] lg:py-16"
        aria-labelledby="authority-band-heading"
      >
        <div className="container">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center md:flex-row md:items-start md:text-left">
            <AgentPortrait size="lg" priority={false} className="shrink-0" />
            <div className="flex-1">
              <h2
                id="authority-band-heading"
                className="font-display mt-4 text-3xl font-semibold tracking-tight lg:text-4xl"
              >
                {h2}
              </h2>
              <p className="mt-3 max-w-2xl text-lg text-[#3f3832]">
                {lead}
              </p>
              <p className="mt-4 text-sm text-[#3f3832]">
                Dr. Jan Duffy · Call/Text{' '}
                <a
                  href="tel:702-500-1955"
                  className="font-medium text-[#8f3d2c] underline-offset-2 hover:underline"
                >
                  (702) 500-1955
                </a>{' '}
                · Berkshire Hathaway HomeServices Nevada Properties · License
                S.0197614.LLC
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
                <a href="tel:702-500-1955" className="inline-flex bg-[#8f3d2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6e2e22]">
                  Call (702) 500-1955
                </a>
                <a href="sms:702-500-1955" className="inline-flex border border-[#1c1612] px-5 py-3 text-sm font-semibold text-[#1c1612] hover:bg-[#1c1612] hover:text-[#f4efe6]">
                  Text Dr. Jan
                </a>
                <Link
                  href={`#book-${calendlyEvent}`}
                  className="text-sm font-medium text-[#8f3d2c] underline-offset-4 hover:underline"
                >
                  Or book {event.name} ↓
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {showCalendly ? <CalendlyInline event={calendlyEvent} compact /> : null}
    </div>
  );
}
