'use client';

import Link from 'next/link';
import { BookConsultationLink } from '@/components/ui/BookConsultationLink';

type ConsultationCTAProps = {
  variant?: 'primary' | 'outline' | 'white';
  source?: string;
  className?: string;
  showPhone?: boolean;
};

export function ConsultationCTA({
  variant = 'primary',
  className = '',
  showPhone = true,
}: ConsultationCTAProps) {
  const bookClass =
    variant === 'white'
      ? 'inline-flex bg-white px-5 py-3 text-sm font-semibold text-[#1c1612] hover:bg-[#f4efe6]'
      : variant === 'outline'
        ? 'inline-flex border border-[#1c1612] px-5 py-3 text-sm font-semibold text-[#1c1612] hover:bg-[#1c1612] hover:text-[#f4efe6]'
        : 'inline-flex bg-[#8f3d2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6e2e22]';

  const phoneClass =
    variant === 'white'
      ? 'inline-flex border border-white px-5 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#1c1612]'
      : 'inline-flex border border-[#1c1612] px-5 py-3 text-sm font-semibold text-[#1c1612] hover:bg-[#1c1612] hover:text-[#f4efe6]';

  return (
    <div className={`flex flex-col items-center justify-center gap-3 sm:flex-row ${className}`}>
      <BookConsultationLink className={bookClass}>Book Consultation</BookConsultationLink>
      {showPhone ? (
        <Link href="tel:702-500-1955" className={phoneClass}>
          Call (702) 500-1955
        </Link>
      ) : null}
    </div>
  );
}
