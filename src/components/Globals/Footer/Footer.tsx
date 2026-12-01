'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { ConsultationModal } from '@/components/ui/ConsultationModal';
import { BookConsultationLink } from '@/components/ui/BookConsultationLink';
import { IconSymbol } from '@/components/ui/IconSymbol';

export function Footer() {
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  return (
    <footer className='bg-[#f4efe6] text-[#1c1612]' role='contentinfo' aria-label='Site footer'>
      <div className='luxury-divider' aria-hidden='true' />
      <div className='container mx-auto px-4'>
        {/* Main Footer Content */}
          <div className='border-t border-[#1c1612]/15 py-8'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {/* Logo and Branding */}
            <div className='flex flex-col'>
              <Image
                src='/images/bhhs/logo.svg'
                alt='Berkshire Hathaway HomeServices Nevada Properties'
                width={192}
                height={48}
                className='mb-2'
              />
              <p className='text-sm text-[#3f3832]'>
                Dr. Jan Duffy, REALTOR®
                <br />
                Las Vegas Agent
                <br />
                BHHS Nevada Properties
              </p>
              <div className='mt-4'>
                <p className='text-sm font-semibold text-[#1c1612] mb-2 uppercase tracking-wider'>Contact</p>
                <div className='flex flex-col space-y-2'>
                  <Link
                    href='tel:702-500-1955'
                    className='text-sm text-[#1c1612] hover:text-[#8f3d2c] transition-colors min-h-[44px] flex items-center'
                  >
                    (702) 500-1955
                  </Link>
                  <Link
                    href='sms:702-500-1955'
                    className='text-sm text-[#1c1612] hover:text-[#8f3d2c] transition-colors min-h-[44px] flex items-center'
                  >
                    Send Text
                  </Link>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
              <div>
                <ul className='space-y-2'>
                  <li>
                    <Link
                      href='/buying'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Buying
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/selling'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Selling
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/luxury'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Luxury Properties
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/services'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/about'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/contact'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className='font-semibold text-[#1c1612] mb-3'>Resources</p>
                <ul className='space-y-2 mb-6'>
                  <li>
                    <Link
                      href='/press'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Press & Media
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/vendors'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Preferred Vendors
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/investing'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Investment Properties
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/blog'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Market Insights
                    </Link>
                  </li>
                </ul>
                <p className='font-semibold text-[#1c1612] mb-3'>Legal</p>
                <ul className='space-y-2'>
                  <li>
                    <Link
                      href='/privacy-policy'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/terms-of-use'
                      className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                    >
                      Terms of Use
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social Links */}
            <div className='flex flex-col items-end'>
              <div className='flex space-x-4 mb-4'>
                <Link
                  href='http://www.facebook.com/bhhsrealestate'
                  className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                >
                  Facebook
                </Link>
                <Link
                  href='http://www.instagram.com/bhhsrealestate'
                  className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                >
                  Instagram
                </Link>
                <Link
                  href='https://www.linkedin.com/company/berkshire-hathaway-homeservices'
                  className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                >
                  LinkedIn
                </Link>
                <Link
                  href='https://www.youtube.com/channel/UCrBKUuQDrkCNFjy4wF5ZWXw'
                  className='text-[#1c1612] hover:text-[#8f3d2c] transition-colors'
                >
                  YouTube
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Consultation CTA Block */}
        <div className='border-t border-[#1c1612]/15 py-8'>
          <div className='bg-[#1c1612] p-8 text-center text-white'>
            <h3 className='font-display text-2xl lg:text-3xl font-semibold mb-4'>
              Start with the phone number.
            </h3>
            <p className='text-white mb-6 max-w-2xl mx-auto'>
              Call or text Dr. Jan Duffy about a Las Vegas, Summerlin, or Henderson address.
              Or book the 15-minute market call.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
              <Link
                href='tel:702-500-1955'
                className='inline-flex bg-[#8f3d2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6e2e22]'
              >
                Call (702) 500-1955
              </Link>
              <BookConsultationLink className='inline-flex border border-white px-5 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#1c1612]'>
                Book Your Free Consultation
              </BookConsultationLink>
            </div>
            <div className='mt-6 flex items-center justify-center space-x-6 text-sm text-white'>
              <span className='inline-flex items-center gap-2'>
                <IconSymbol symbol='✓' className='h-4 w-4 text-white' ariaLabel='Free consultation' />
                Free Consultation
              </span>
              <span className='inline-flex items-center gap-2'>
                <IconSymbol symbol='✓' className='h-4 w-4 text-white' ariaLabel='No obligation' />
                No Obligation
              </span>
              <span className='inline-flex items-center gap-2'>
                <IconSymbol symbol='✓' className='h-4 w-4 text-white' ariaLabel='Expert guidance' />
                Expert Guidance
              </span>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className='border-t border-[#1c1612]/15 py-6'>
          <div className='text-center'>
            <p className='text-[#3f3832] text-base mb-2 font-medium'>
              © 2025 BHH Affiliates, LLC.
            </p>
            <p className='text-[#3f3832] text-base mb-4 leading-relaxed max-w-4xl mx-auto'>
              Real Estate Brokerage Services are offered through the network
              member franchisees of BHH Affiliates, LLC. Most franchisees are
              independently owned and operated. Berkshire Hathaway HomeServices
              and the Berkshire Hathaway HomeServices symbol are registered
              marks of Columbia Insurance Company, a Berkshire Hathaway
              affiliate.
            </p>
            <p className='text-[#3f3832] text-base flex items-center justify-center font-medium'>
              Equal Housing Opportunity
            </p>
          </div>
        </div>

        {/* Company Info */}
        <div className='border-t border-[#1c1612]/15 py-4'>
          <div className='text-center'>
            <p className='text-[#3f3832] text-base mb-2 leading-relaxed max-w-4xl mx-auto'>
              BHH Affiliates, LLC is a Delaware limited liability company. Its
              principal office is located at 18500 Von Karman Ave, Suite 400,
              Irvine, California 92612 USA.
            </p>
            <p className='text-[#3f3832] text-base'>
              <Link
                href='/do-not-sell'
                className='text-[#1d4ed8] hover:text-[#1e3a8a] transition-colors font-medium'
              >
                Do Not Sell My Personal Information
              </Link>
            </p>
          </div>
        </div>

        {/* Security Notice */}
        <div className='border-t border-[#1c1612]/15 py-4'>
          <div className='bg-red-50 border border-red-200 rounded-lg p-4'>
            <p className='font-semibold text-red-800 mb-2'>
              IMPORTANT NOTICE: Never trust wiring instructions sent via email.
            </p>
            <p className='text-red-700 text-sm leading-relaxed'>
              Cyber criminals are hacking email accounts and sending emails with
              fake wiring instructions. These emails are convincing and
              sophisticated. Always independently confirm wiring instructions in
              person or via a telephone call to a trusted and verified phone
              number. Never wire money without double-checking that the wiring
              instructions are correct.
            </p>
          </div>
        </div>
      </div>
      <ConsultationModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        source="footer"
      />
    </footer>
  );
}
