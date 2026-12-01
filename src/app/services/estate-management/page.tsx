import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/services/estate-management' },
  title: 'Luxury Estate Management Las Vegas | Property Management Services | Dr. Jan Duffy',
  description: 'Comprehensive luxury estate management services in Las Vegas. Property management, maintenance, and concierge services for luxury properties.',
  keywords: 'luxury estate management Las Vegas, property management, luxury property services, estate concierge',
  openGraph: {
    title: 'Luxury Estate Management Las Vegas | Property Management Services | Dr. Jan Duffy',
    description: 'Comprehensive luxury estate management services in Las Vegas. Property management, maintenance, and concierge services for luxury properties.',
    type: 'website',
  },
};

export default function EstateManagementPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Luxury Estate Management Services"}
        subtitle={"Comprehensive estate management services for Las Vegas luxury properties, ensuring your investment is protected and maintained to the highest standards."}
      />
{/* Estate Management Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Comprehensive Estate Management
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Our luxury estate management services provide complete care for your 
                Las Vegas property, from maintenance to concierge services.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Property Maintenance</h3>
                <p className='text-gray-600'>
                  Regular maintenance and upkeep to preserve your property's 
                  value and ensure optimal condition.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Concierge Services</h3>
                <p className='text-gray-600'>
                  Personal concierge services for property-related needs 
                  and lifestyle management.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Security & Monitoring</h3>
                <p className='text-gray-600'>
                  Advanced security systems and monitoring to protect 
                  your property and ensure peace of mind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Estate Management Services */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Estate Management Services
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Our comprehensive estate management services cover every aspect 
                of luxury property ownership and maintenance.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Property maintenance services'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Property Maintenance</h3>
                  <p className='text-gray-600 mb-4'>
                    Regular maintenance, repairs, and upkeep to preserve 
                    your property's value and condition.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Learn More →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Concierge services'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Concierge Services</h3>
                  <p className='text-gray-600 mb-4'>
                    Personal concierge services for property-related 
                    needs and lifestyle management.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Learn More →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Security and monitoring'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Security & Monitoring</h3>
                  <p className='text-gray-600 mb-4'>
                    Advanced security systems and monitoring to protect 
                    your property and ensure safety.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Learn More →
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
              Protect Your Luxury Investment
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Let Dr. Jan Duffy's estate management services ensure your 
              Las Vegas luxury property is properly maintained and protected.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Request Management Services
              </Link>
              <Link
                href='/services'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
