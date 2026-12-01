import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/exclusive/showings' },
  title: 'Private Showings Las Vegas | Exclusive Property Tours | Dr. Jan Duffy',
  description: 'Schedule private showings of Las Vegas luxury properties. Exclusive property tours, personalized viewing experiences, and VIP client services with Dr. Jan Duffy.',
  keywords: 'private showings Las Vegas, exclusive property tours, VIP real estate service, luxury property viewings',
  openGraph: {
    title: 'Private Showings Las Vegas | Exclusive Property Tours | Dr. Jan Duffy',
    description: 'Schedule private showings of Las Vegas luxury properties. Exclusive property tours, personalized viewing experiences, and VIP client services with Dr. Jan Duffy.',
    type: 'website',
  },
};

export default function PrivateShowingsPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Private Showings & Exclusive Tours"}
        subtitle={"Experience Las Vegas luxury properties through personalized, private showings designed exclusively for VIP clients."}
      />
{/* Private Showing Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Why Choose Private Showings?
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Private showings provide an intimate, focused experience that allows 
                you to thoroughly evaluate properties without distractions or time pressure.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Flexible Scheduling</h3>
                <p className='text-gray-600'>
                  Schedule showings at your convenience, including evenings 
                  and weekends to fit your busy lifestyle.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Personalized Attention</h3>
                <p className='text-gray-600'>
                  Dedicated one-on-one attention with detailed property 
                  analysis and market insights.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Privacy & Discretion</h3>
                <p className='text-gray-600'>
                  Confidential viewings that protect your privacy and 
                  maintain discretion throughout the process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Showing Process */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  Private Showing Experience
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Our private showing service provides a comprehensive, 
                  personalized experience designed to help you make informed 
                  decisions about Las Vegas luxury properties.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>1</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Pre-Viewing Consultation</h3>
                      <p className='text-gray-600'>
                        Discuss your criteria and preferences before scheduling viewings.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>2</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Property Preparation</h3>
                      <p className='text-gray-600'>
                        Ensure properties are properly prepared and staged for optimal viewing.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>3</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Detailed Tour</h3>
                      <p className='text-gray-600'>
                        Comprehensive property tour with detailed analysis and insights.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>4</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Follow-Up Analysis</h3>
                      <p className='text-gray-600'>
                        Post-viewing analysis and recommendations for next steps.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Private property showing'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Private Tour</h4>
                  <p className='text-sm opacity-90'>Exclusive viewing experience</p>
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
              Schedule Your Private Showing
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Experience Las Vegas luxury properties through personalized, 
              private showings designed exclusively for VIP clients.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Schedule Private Showing
              </Link>
              <Link
                href='/exclusive'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                Learn About VIP Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
