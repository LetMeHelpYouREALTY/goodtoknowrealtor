'use client';

import { useState } from 'react';
import { PersonalizedForm } from './PersonalizedForm';
import { AgentPortrait } from '@/components/ui/AgentPortrait';
import { trackEvent } from '@/lib/analytics';

type PersonaType = 'seller' | 'buyer' | 'investor' | 'exploring';

const PERSONAS: {
  id: PersonaType;
  headline: string;
  description: string;
  buttonText: string;
}[] = [
  {
    id: 'seller',
    headline: 'Selling your home?',
    description: 'Book a listing consultation. Bring the address—comps come first.',
    buttonText: 'Book listing call',
  },
  {
    id: 'buyer',
    headline: 'Buying a home?',
    description: 'Book a buyer consultation for budget, streets, and what is selling.',
    buttonText: 'Book buyer call',
  },
  {
    id: 'investor',
    headline: 'Investing?',
    description: 'Book a buyer consultation focused on rent, price, and hold math.',
    buttonText: 'Book investor call',
  },
  {
    id: 'exploring',
    headline: 'Just checking the market?',
    description: 'Book a free 15-minute market strategy call.',
    buttonText: 'Book market call',
  },
];

type PersonalizedCTAProps = {
  className?: string;
};

export function PersonalizedCTA({ className = '' }: PersonalizedCTAProps) {
  const [selectedPersona, setSelectedPersona] = useState<PersonaType | null>(null);

  if (selectedPersona) {
    return (
      <div className={className}>
        <PersonalizedForm
          persona={selectedPersona}
          onBack={() => setSelectedPersona(null)}
        />
      </div>
    );
  }

  return (
    <section className={`bg-[#f4efe6] py-16 ${className}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[#1c1612]">
              Where are you in the work?
            </h2>
            <p className="mt-3 text-lg text-[#3f3832]">
              Pick the job. Calendly opens the matching consultation with Dr. Jan Duffy.
            </p>
          </div>
          <AgentPortrait size="md" showCaption />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PERSONAS.map((persona) => (
            <button
              key={persona.id}
              type="button"
              onClick={() => {
                trackEvent('persona_select', {
                  action: 'persona_select',
                  label: persona.id,
                });
                setSelectedPersona(persona.id);
              }}
              className="border border-[#1c1612]/20 bg-white p-5 text-left transition-colors hover:border-[#8f3d2c]"
            >
              <h3 className="font-display text-xl font-semibold text-[#1c1612]">
                {persona.headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3f3832]">
                {persona.description}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#8f3d2c] underline underline-offset-4">
                {persona.buttonText}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
