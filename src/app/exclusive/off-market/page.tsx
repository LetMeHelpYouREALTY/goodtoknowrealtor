import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/exclusive/off-market' },
  title: 'Off-Market Properties Las Vegas | Exclusive Listings | Dr. Jan Duffy',
  description: 'Access exclusive off-market properties in Las Vegas. Private listings, pre-market opportunities, and exclusive real estate deals with Dr. Jan Duffy, Real Estate Agent.',
  keywords: 'off-market properties Las Vegas, exclusive listings, private real estate, pre-market properties, exclusive deals',
  openGraph: {
    title: 'Off-Market Properties Las Vegas | Exclusive Listings | Dr. Jan Duffy',
    description: 'Access exclusive off-market properties in Las Vegas. Private listings, pre-market opportunities, and exclusive real estate deals with Dr. Jan Duffy, Real Estate Agent.',
    type: 'website',
  },
};

export default function OffMarketPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Off-Market Properties in Las Vegas"}
        subtitle={"Access exclusive off-market properties that never hit the public market. Private listings available only to Dr. Jan Duffy's VIP clients."}
      />
{/* Off-Market Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Why Off-Market Properties Offer Superior Value
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Off-market properties provide unique advantages including reduced competition, 
                better pricing, and access to properties that may never be publicly listed.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Exclusive Access</h3>
                <p className='text-gray-600'>
                  Properties available only to our VIP client network, 
                  never exposed to public competition.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Better Pricing</h3>
                <p className='text-gray-600'>
                  Negotiate directly with motivated sellers before 
                  market exposure drives up prices.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Privacy Protection</h3>
                <p className='text-gray-600'>
                  Confidential transactions protect seller privacy 
                  and maintain property discretion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Off-Market Properties */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Featured Off-Market Properties
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Discover exclusive properties available only to our VIP clients. 
                These listings are not available through any public channels.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Off-Market Process */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  How Off-Market Access Works
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Our exclusive off-market program provides qualified clients 
                  with access to properties that are not publicly listed, 
                  ensuring privacy, discretion, and competitive advantage.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>1</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>VIP Client Qualification</h3>
                      <p className='text-gray-600'>
                        Complete our qualification process to join our exclusive client network.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>2</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Property Matching</h3>
                      <p className='text-gray-600'>
                        We match you with off-market properties that meet your specific criteria.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>3</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Private Viewing</h3>
                      <p className='text-gray-600'>
                        Schedule confidential property viewings with complete discretion.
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
                        Negotiate directly with sellers without public competition.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Exclusive off-market property'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Exclusive Access</h4>
                  <p className='text-sm opacity-90'>Private property listings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Off-Market Types */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Types of Off-Market Properties
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Our off-market inventory includes various property types 
                and unique opportunities not available through traditional channels.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Luxury estate off-market'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Luxury Estates</h3>
                  <p className='text-gray-600 mb-4'>
                    High-end estates requiring privacy and discretion 
                    in their sale process.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Request Access →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Investment properties off-market'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Investment Properties</h3>
                  <p className='text-gray-600 mb-4'>
                    Commercial and multi-family properties available 
                    to qualified investors only.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Request Access →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Distressed properties off-market'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Distressed Properties</h3>
                  <p className='text-gray-600 mb-4'>
                    Properties requiring quick sale or special 
                    handling due to unique circumstances.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Request Access →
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
              Join Our Exclusive Off-Market Network
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Gain access to Las Vegas' most exclusive off-market properties 
              available only to Dr. Jan Duffy's VIP clients.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Request VIP Access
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
