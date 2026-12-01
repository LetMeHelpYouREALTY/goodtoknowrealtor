'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { calendlyIntentForPath } from '@/lib/calendly';

/**
 * Mobile sticky engagement bar: Call / Text / Book (Calendly by page intent).
 * Shows after scroll past hero; stays visible while scrolling up.
 */
export function MobileStickyCTA() {
  const pathname = usePathname() || '/';
  const [isVisible, setIsVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const bookHref = `#book-${calendlyIntentForPath(pathname)}`;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      if (scrollTop > 200) {
        if (scrollTop < lastScrollY) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      } else {
        setIsVisible(false);
      }

      setLastScrollY(scrollTop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  if (!isVisible) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
      <div className="border-t border-[#c9a962]/30 bg-[#0f1419] shadow-[0_-8px_24px_rgba(15,20,25,0.35)]">
        <div className="flex h-14 items-center justify-around">
          <Link
            href="tel:702-500-1955"
            className="flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[#e8d5a8] transition-colors active:bg-white/10"
            aria-label="Call Dr. Jan Duffy (702) 500-1955"
          >
            <svg className="h-5 w-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-wider">Call</span>
          </Link>
          <div className="h-8 w-px bg-white/15" />
          <Link
            href="sms:702-500-1955"
            className="flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[#e8d5a8] transition-colors active:bg-white/10"
            aria-label="Text Dr. Jan Duffy (702) 500-1955"
          >
            <svg className="h-5 w-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-wider">Text</span>
          </Link>
          <div className="h-8 w-px bg-white/15" />
          <Link
            href={bookHref}
            className="flex h-full flex-1 flex-col items-center justify-center gap-0.5 bg-[#c9a962] text-[#0f1419] transition-colors active:bg-[#dfc07a]"
            aria-label="Book a consultation with Dr. Jan Duffy"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-wider">Book</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
