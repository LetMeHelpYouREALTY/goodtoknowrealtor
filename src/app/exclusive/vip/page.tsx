import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/exclusive/vip' },
  title: 'VIP Client Services Las Vegas | Luxury Real Estate Concierge | Dr. Jan Duffy',
  description: 'VIP client services for Las Vegas luxury real estate. Personalized concierge services, exclusive access, and white-glove treatment with Dr. Jan Duffy, Real Estate Agent.',
  keywords: 'VIP client services Las Vegas, luxury real estate concierge, white-glove service, exclusive real estate services',
  openGraph: {
    title: 'VIP Client Services Las Vegas | Luxury Real Estate Concierge | Dr. Jan Duffy',
    description: 'VIP client services for Las Vegas luxury real estate. Personalized concierge services, exclusive access, and white-glove treatment with Dr. Jan Duffy, Real Estate Agent.',
    type: 'website',
  },
};

export default function VIPServicesPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"VIP Client Services"}
        subtitle={"Experience the ultimate in luxury real estate service with our comprehensive VIP client program designed for discerning clients."}
      />
{/* VIP Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                VIP Client Benefits & Services
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Our VIP client program provides unparalleled service, exclusive access, 
                and personalized attention throughout your real estate journey.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Exclusive Access</h3>
                <p className='text-gray-600'>
                  First access to off-market properties, pre-market listings, 
                  and exclusive opportunities not available to the public.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Personal Concierge</h3>
                <p className='text-gray-600'>
                  Dedicated personal concierge service for all your real estate 
                  needs and related services.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Priority Service</h3>
                <p className='text-gray-600'>
                  Priority scheduling, immediate response times, and 
                  expedited processing for all transactions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIP Services */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Comprehensive VIP Services
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Our VIP client program includes a full range of services designed 
                to provide the ultimate luxury real estate experience.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Property search and analysis'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Property Search & Analysis</h3>
                  <p className='text-gray-600 mb-4'>
                    Comprehensive property search with detailed market 
                    analysis and investment potential assessment.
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
                  alt='Transaction management'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Transaction Management</h3>
                  <p className='text-gray-600 mb-4'>
                    Complete transaction management from contract to closing 
                    with dedicated support throughout the process.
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
                  alt='Lifestyle concierge services'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Lifestyle Concierge</h3>
                  <p className='text-gray-600 mb-4'>
                    Personal concierge services including home services, 
                    maintenance, and lifestyle management.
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

      {/* VIP Process */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  VIP Client Experience
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Our VIP client program provides a seamless, personalized experience 
                  that exceeds expectations and delivers exceptional results throughout 
                  your luxury real estate journey.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>1</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Initial Consultation</h3>
                      <p className='text-gray-600'>
                        Comprehensive consultation to understand your needs and preferences.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>2</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Customized Service Plan</h3>
                      <p className='text-gray-600'>
                        Development of a personalized service plan tailored to your needs.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>3</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Dedicated Support</h3>
                      <p className='text-gray-600'>
                        Ongoing dedicated support with priority access and response times.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>4</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Long-term Relationship</h3>
                      <p className='text-gray-600'>
                        Continued relationship management and ongoing service support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='VIP client service'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>VIP Service</h4>
                  <p className='text-sm opacity-90'>White-glove luxury service</p>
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
              Become a VIP Client
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Experience the ultimate in luxury real estate service with our 
              comprehensive VIP client program designed for discerning clients.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Become a VIP Client
              </Link>
              <Link
                href='/exclusive'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                Learn About Exclusive Access
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
