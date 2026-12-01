'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CalendlyInline } from '@/components/Calendly/CalendlyInline';
import { calendlyIntentForPath } from '@/lib/calendly';
import { usePathname } from 'next/navigation';

type ConsultationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
};

/**
 * Consultation modal now embeds the route-matched Calendly event.
 */
export function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const pathname = usePathname() || '/';
  const event = calendlyIntentForPath(pathname);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-[#1c1612]/55 p-0 sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close consultation booking"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Book consultation with Dr. Jan Duffy"
        className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#1c1612]/20 bg-[#f4efe6] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#1c1612]/15 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8f3d2c]">
              Good To Know REALTOR®
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1c1612]">
              Book with Dr. Jan Duffy
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-2 text-sm font-semibold text-[#1c1612] hover:text-[#8f3d2c]"
          >
            Close
          </button>
        </div>
        <CalendlyInline event={event} compact minHeight={620} className="border-0" />
      </div>
    </div>,
    document.body
  );
}
