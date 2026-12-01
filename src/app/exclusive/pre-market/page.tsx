import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/exclusive/pre-market' },
  title: 'Coming-Soon Homes Las Vegas | Coming Soon Properties | Dr. Jan Duffy',
  description: 'Access coming-soon listings in Las Vegas. Properties coming to market soon, exclusive previews, and first-look opportunities with Dr. Jan Duffy, Real Estate Agent.',
  keywords: 'coming-soon listings Las Vegas, coming soon properties, first-look real estate, exclusive previews',
  openGraph: {
    title: 'Coming-Soon Homes Las Vegas | Coming Soon Properties | Dr. Jan Duffy',
    description: 'Access coming-soon listings in Las Vegas. Properties coming to market soon, exclusive previews, and first-look opportunities with Dr. Jan Duffy, Real Estate Agent.',
    type: 'website',
  },
};

export default function PreMarketPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Coming-Soon Homes in Las Vegas"}
        subtitle={"Get first access to properties coming to market. Be the first to see and make offers on Las Vegas' most desirable upcoming listings."}
      />
{/* Coming-Soon Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Why Coming-Soon Access Gives You the Edge
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Coming-soon homes provide significant advantages including first-look opportunities, 
                reduced competition, and the ability to secure properties before they hit the public market.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>First Look Advantage</h3>
                <p className='text-gray-600'>
                  Be the first to see and evaluate properties before 
                  they become available to the general public.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Competitive Advantage</h3>
                <p className='text-gray-600'>
                  Submit offers before properties hit the market, 
                  avoiding bidding wars and competition.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Better Terms</h3>
                <p className='text-gray-600'>
                  Negotiate favorable terms and conditions before 
                  market exposure creates seller leverage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Coming-Soon Properties */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Coming Soon to Market
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Preview these exceptional properties before they officially 
                hit the Las Vegas real estate market.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Coming-Soon Process */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  How Coming-Soon Access Works
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Our coming-soon program provides qualified clients with early 
                  access to upcoming listings, giving you a significant advantage 
                  in Las Vegas' competitive real estate market.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>1</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Early Notification</h3>
                      <p className='text-gray-600'>
                        Receive notifications about properties coming to market before public listing.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>2</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Private Preview</h3>
                      <p className='text-gray-600'>
                        Schedule private viewings before properties are officially listed.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>3</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Priority Offers</h3>
                      <p className='text-gray-600'>
                        Submit offers with priority consideration before market competition.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>4</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Exclusive Negotiation</h3>
                      <p className='text-gray-600'>
                        Negotiate terms directly with sellers before public market exposure.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Coming-soon home preview'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Coming Soon</h4>
                  <p className='text-sm opacity-90'>Exclusive coming-soon preview</p>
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
              Get First Access to Coming Listings
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Join Dr. Jan Duffy's coming-soon notification list and 
              be the first to know about Las Vegas' most desirable upcoming properties.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Join Coming-Soon List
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
