'use client';

import { CalendlyInline } from '@/components/Calendly/CalendlyInline';
import type { CalendlyEventKey } from '@/lib/calendly';

type PersonaType = 'seller' | 'buyer' | 'investor' | 'exploring';

type PersonalizedFormProps = {
  persona: PersonaType;
  onBack?: () => void;
  onSuccess?: () => void;
  className?: string;
};

function intentForPersona(persona: PersonaType): CalendlyEventKey {
  switch (persona) {
    case 'seller':
      return 'seller';
    case 'buyer':
    case 'investor':
      return 'buyer';
    case 'exploring':
      return 'market';
    default: {
      const _exhaustive: never = persona;
      return _exhaustive;
    }
  }
}

/**
 * Persona form replaced by the matching Calendly event widget.
 */
export function PersonalizedForm({
  persona,
  onBack,
  className = '',
}: PersonalizedFormProps) {
  const event = intentForPersona(persona);

  return (
    <div className={`border border-[#1c1612]/15 bg-[#f4efe6] ${className}`}>
      <div className="flex items-center justify-between border-b border-[#1c1612]/15 px-5 py-4">
        <h3 className="font-display text-2xl font-semibold text-[#1c1612]">
          Book your {persona} consultation
        </h3>
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-semibold text-[#8f3d2c] underline-offset-4 hover:underline"
          >
            Back
          </button>
        ) : null}
      </div>
      <CalendlyInline event={event} compact minHeight={640} className="border-0" />
    </div>
  );
}
