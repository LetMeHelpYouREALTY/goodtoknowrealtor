'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { calendlyIntentForPath } from '@/lib/calendly';

type BookConsultationLinkProps = {
  className?: string;
  children?: React.ReactNode;
  'aria-label'?: string;
};

/**
 * Intent-aware Calendly deep link for luxury engagement CTAs.
 * Points to the page's #book-buyer | #book-seller | #book-market band.
 */
export function BookConsultationLink({
  className = '',
  children = 'Book Consultation',
  'aria-label': ariaLabel = 'Book consultation with Dr. Jan Duffy',
}: BookConsultationLinkProps) {
  const pathname = usePathname() || '/';
  const href = `#book-${calendlyIntentForPath(pathname)}`;

  return (
    <Link href={href} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
