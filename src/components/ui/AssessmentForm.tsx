'use client';

import { CalendlyInline } from '@/components/Calendly/CalendlyInline';
import type { CalendlyEventKey } from '@/lib/calendly';
import { AgentPortrait } from '@/components/ui/AgentPortrait';

type AssessmentFormProps = {
  type: 'buyer' | 'seller' | 'investor';
};

function intentForType(type: AssessmentFormProps['type']): CalendlyEventKey {
  switch (type) {
    case 'seller':
      return 'seller';
    case 'buyer':
    case 'investor':
      return 'buyer';
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

/**
 * Assessment quiz replaced with the matching Calendly consultation widget.
 */
export function AssessmentForm({ type }: AssessmentFormProps) {
  const event = intentForType(type);

  return (
    <section className="border border-[#1c1612]/15 bg-[#f4efe6]">
      <div className="flex flex-col gap-6 border-b border-[#1c1612]/15 px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8f3d2c]">
            Good To Know REALTOR®
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#1c1612]">
            Book your {type} consultation
          </h2>
          <p className="mt-2 max-w-xl text-[#3f3832]">
            Skip the quiz. Schedule directly with Dr. Jan Duffy and bring your address, budget, or timeline.
          </p>
        </div>
        <AgentPortrait size="md" showCaption />
      </div>
      <CalendlyInline event={event} compact minHeight={680} className="border-0" />
    </section>
  );
}
