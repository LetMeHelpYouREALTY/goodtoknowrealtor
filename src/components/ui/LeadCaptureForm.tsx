'use client';

import { CalendlyInline } from '@/components/Calendly/CalendlyInline';
import { calendlyIntentForPath, type CalendlyEventKey } from '@/lib/calendly';
import { usePathname } from 'next/navigation';

type LeadCaptureFormProps = {
  title?: string;
  subtitle?: string;
  source?: string;
  className?: string;
  /** Force a Calendly intent; otherwise derived from the route. */
  intent?: CalendlyEventKey;
};

/**
 * Former lead form — now the matching Calendly booking widget.
 */
export function LeadCaptureForm({
  title,
  subtitle,
  className = '',
  intent,
}: LeadCaptureFormProps) {
  const pathname = usePathname() || '/';
  const event = intent ?? calendlyIntentForPath(pathname);

  return (
    <div className={`border border-[#1c1612]/15 bg-[#f4efe6] ${className}`}>
      {(title || subtitle) && (
        <div className="border-b border-[#1c1612]/15 px-5 py-4">
          {title ? (
            <h3 className="font-display text-2xl font-semibold text-[#1c1612]">{title}</h3>
          ) : null}
          {subtitle ? <p className="mt-1 text-sm text-[#3f3832]">{subtitle}</p> : null}
        </div>
      )}
      <CalendlyInline event={event} compact minHeight={640} className="border-0" />
    </div>
  );
}
