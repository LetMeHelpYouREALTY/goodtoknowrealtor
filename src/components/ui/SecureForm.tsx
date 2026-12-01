'use client';

import { LeadCaptureForm } from '@/components/ui/LeadCaptureForm';
import type { CalendlyEventKey } from '@/lib/calendly';

type SecureFormProps = {
  title?: string;
  subtitle?: string;
  source?: string;
  className?: string;
  intent?: CalendlyEventKey;
};

/** Secure form shell replaced by Calendly booking. */
export function SecureForm(props: SecureFormProps) {
  return <LeadCaptureForm {...props} />;
}
