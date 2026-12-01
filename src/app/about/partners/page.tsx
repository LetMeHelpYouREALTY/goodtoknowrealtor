import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/about/partners' },
  title: 'Our Partners | Las Vegas Real Estate Network | Dr. Jan Duffy',
  description: 'Meet Dr. Jan Duffy\'s trusted network of real estate partners in Las Vegas. Lenders, inspectors, contractors, and service providers.',
  keywords: 'Las Vegas real estate partners, trusted vendors, real estate network, service providers',
  openGraph: {
    title: 'Our Partners | Las Vegas Real Estate Network | Dr. Jan Duffy',
    description: 'Meet Dr. Jan Duffy\'s trusted network of real estate partners in Las Vegas. Lenders, inspectors, contractors, and service providers.',
    type: 'website',
  },
};

export default function PartnersPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Our Trusted Partners"}
        subtitle={"Dr. Jan Duffy works with a carefully selected network of trusted partners to provide comprehensive real estate services."}
      />
{/* Partners Overview */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Trusted Real Estate Partners
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Our network of trusted partners ensures that every aspect of your 
                real estate transaction is handled by qualified professionals.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Financial Partners</h3>
                <p className='text-gray-600'>
                  Preferred lenders and financial institutions offering 
                  competitive rates and personalized service.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Service Providers</h3>
                <p className='text-gray-600'>
                  Licensed inspectors, contractors, and service providers 
                  with proven track records of excellence.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Industry Experts</h3>
                <p className='text-gray-600'>
                  Specialists in various aspects of real estate including 
                  legal, insurance, and property management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Categories */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Partner Categories
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Our comprehensive network covers all aspects of real estate 
                transactions and property ownership.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/market-desk.jpg'
                  alt='Mortgage lenders'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Mortgage Lenders</h3>
                  <p className='text-gray-600 mb-4'>
                    Preferred lenders offering competitive rates and 
                    personalized service for all types of loans.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Connect With Lenders →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Home inspectors'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Home Inspectors</h3>
                  <p className='text-gray-600 mb-4'>
                    Licensed and certified home inspectors providing 
                    comprehensive property evaluations.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Schedule Inspection →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Contractors'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Contractors</h3>
                  <p className='text-gray-600 mb-4'>
                    Licensed contractors specializing in home improvements, 
                    repairs, and renovations.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Get Quote →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 bg-[#1c1612]'>
        <div className='container mx-auto px-4'>
          <div className='max-w-4xl mx-auto text-center text-white'>
            <h2 className='text-4xl font-bold mb-6'>
              Connect With Our Trusted Partners
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Let Dr. Jan Duffy connect you with trusted professionals 
              from our carefully vetted partner network.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Connect With Partners
              </Link>
              <Link
                href='/about'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                Learn About Our Network
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
