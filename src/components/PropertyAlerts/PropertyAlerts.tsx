'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CalendlyInline } from '@/components/Calendly/CalendlyInline';
import { IconSymbol } from '@/components/ui/IconSymbol';

type PropertyAlertsProps = {
  className?: string;
};

/**
 * Property alert signup replaced with buyer Calendly consultation.
 */
export function PropertyAlerts({ className = '' }: PropertyAlertsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`btn btn-primary ${className}`}
        aria-label="Book a buyer consultation for property alerts"
      >
        <span className="inline-flex items-center gap-2">
          <IconSymbol symbol="📧" className="h-5 w-5" ariaLabel="Email icon" />
          Set Up Property Alerts
        </span>
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1612]/55 p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#1c1612]/15 bg-[#f4efe6]">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#1c1612]/15 bg-[#f4efe6] px-5 py-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/dr-jan-duffy-brand-seal.png"
                  alt="Dr. Jan Duffy Good To Know REALTOR brand seal"
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#1c1612]">
                    Book property alert setup
                  </h2>
                  <p className="text-sm text-[#3f3832]">
                    Schedule a buyer consult. Call/text (702) 500-1955 anytime.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-sm font-semibold text-[#1c1612] hover:text-[#8f3d2c]"
                aria-label="Close property alerts booking"
              >
                Close
              </button>
            </div>
            <CalendlyInline event="buyer" compact minHeight={640} className="border-0" />
          </div>
        </div>
      ) : null}
    </>
  );
}
