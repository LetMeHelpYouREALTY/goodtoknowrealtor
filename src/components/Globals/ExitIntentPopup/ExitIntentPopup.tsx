'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { BookConsultationLink } from '@/components/ui/BookConsultationLink';

type ExitIntentPopupProps = {
  onClose: () => void;
};

export function ExitIntentPopup({ onClose }: ExitIntentPopupProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) setIsVisible(true);
    };

    const hasSeenPopup = localStorage.getItem('exitIntentPopupSeen');
    const lastSeen = localStorage.getItem('exitIntentPopupLastSeen');
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;

    if (!hasSeenPopup || !lastSeen || now - parseInt(lastSeen, 10) > oneDay) {
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('exitIntentPopupSeen', 'true');
    localStorage.setItem('exitIntentPopupLastSeen', Date.now().toString());
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1612]/55 p-4">
      <div className="relative w-full max-w-md border border-[#1c1612]/15 bg-[#f4efe6] p-8">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 text-sm font-semibold text-[#1c1612] hover:text-[#8f3d2c]"
          aria-label="Close popup"
        >
          Close
        </button>

        <div className="text-center">
          <Image
            src="/images/dr-jan-duffy-brand-seal.png"
            alt="Dr. Jan Duffy Good To Know REALTOR brand seal"
            width={88}
            height={88}
            className="mx-auto rounded-full"
          />
          <h2 className="font-display mt-4 text-2xl font-semibold text-[#1c1612]">
            Before you go
          </h2>
          <p className="mt-2 text-[#3f3832]">
            Book a short call with Dr. Jan Duffy, or call/text (702) 500-1955.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <BookConsultationLink className="inline-flex justify-center bg-[#8f3d2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6e2e22]">
              Book Consultation
            </BookConsultationLink>
            <a
              href="tel:702-500-1955"
              className="inline-flex justify-center border border-[#1c1612] px-5 py-3 text-sm font-semibold text-[#1c1612]"
            >
              Call (702) 500-1955
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
