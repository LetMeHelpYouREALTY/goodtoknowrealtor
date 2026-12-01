import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { HomeValueWidget } from '@/components/Home/HomeValueWidget';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/selling/luxury' },
  title: 'Sell My Luxury House Las Vegas | Luxury Home Sales | Dr. Jan Duffy',
  description: 'Sell your luxury house in Las Vegas with Dr. Jan Duffy, Real Estate Agent. Premium marketing, exclusive networks, and maximum value for luxury properties.',
  keywords: 'sell luxury house Las Vegas, luxury home sales, luxury property marketing, high-end real estate sales',
  openGraph: {
    title: 'Sell My Luxury House Las Vegas | Luxury Home Sales | Dr. Jan Duffy',
    description: 'Sell your luxury house in Las Vegas with Dr. Jan Duffy, Real Estate Agent. Premium marketing, exclusive networks, and maximum value for luxury properties.',
    type: 'website',
  },
};

export default function SellingLuxuryPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Sell Your Luxury House in Las Vegas"}
        subtitle={"Maximize your luxury property's value with Dr. Jan Duffy's exclusive marketing strategies and premium buyer network."}
      />
{/* Luxury Selling Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Why Choose Dr. Jan Duffy for Luxury Home Sales?
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                As a Las Vegas real estate agent, Dr. Jan Duffy provides 
                unparalleled expertise in luxury property marketing and sales.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Premium Marketing</h3>
                <p className='text-gray-600'>
                  Professional photography, virtual tours, and targeted 
                  marketing to high-net-worth buyers worldwide.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Exclusive Network</h3>
                <p className='text-gray-600'>
                  Access to qualified luxury buyers, investors, and 
                  international clients seeking Las Vegas properties.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Maximum Value</h3>
                <p className='text-gray-600'>
                  Strategic pricing and negotiation expertise to achieve 
                  the highest possible sale price for your luxury home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Home Value Widget */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-4xl mx-auto text-center'>
            <h2 className='text-4xl font-bold text-gray-900 mb-4'>
              Get Your Luxury Home's Current Market Value
            </h2>
            <p className='text-xl text-gray-600 mb-8'>
              Discover what your luxury property is worth in today's market 
              with our advanced valuation tool and market analysis.
            </p>
            <HomeValueWidget />
          </div>
        </div>
      </section>

      {/* Luxury Marketing Strategy */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Comprehensive Luxury Marketing Strategy
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Our multi-channel marketing approach ensures your luxury property 
                reaches the right buyers through the most effective channels.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Professional luxury home photography'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Professional Photography</h3>
                  <p className='text-gray-600 mb-4'>
                    High-end photography and videography showcasing your 
                    luxury home's finest features and unique character.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    View Portfolio →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Virtual tour technology'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Virtual Tours</h3>
                  <p className='text-gray-600 mb-4'>
                    360° virtual tours and interactive walkthroughs 
                    for remote luxury buyers worldwide.
                  </p>
                  <Link
                    href='/luxury/virtual-tours'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Experience Tours →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Luxury property marketing materials'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Premium Materials</h3>
                  <p className='text-gray-600 mb-4'>
                    Luxury brochures, floor plans, and marketing 
                    materials designed for high-end clientele.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    View Samples →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selling Process */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  Luxury Home Selling Process
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Our streamlined luxury selling process ensures your property 
                  receives maximum exposure and achieves optimal results in 
                  Las Vegas' competitive luxury market.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>1</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Market Analysis</h3>
                      <p className='text-gray-600'>
                        Comprehensive market analysis and competitive pricing strategy.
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
                        Professional staging and preparation to showcase your home's potential.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>3</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Marketing Launch</h3>
                      <p className='text-gray-600'>
                        Multi-channel marketing campaign targeting luxury buyers.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>4</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Negotiation & Closing</h3>
                      <p className='text-gray-600'>
                        Expert negotiation and seamless transaction management.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Luxury home for sale'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Luxury Listing</h4>
                  <p className='text-sm opacity-90'>Premium marketing and presentation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Market Insights */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Las Vegas Luxury Market Insights
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Understanding the luxury market dynamics helps us position 
                your property for maximum success and optimal pricing.
              </p>
            </div>

            <div className='grid md:grid-cols-2 gap-8'>
              <div className='bg-gray-50 p-8 rounded-lg'>
                <h3 className='text-2xl font-semibold text-gray-900 mb-4'>Market Trends</h3>
                <ul className='space-y-3 text-gray-600'>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Strong demand for luxury properties
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Limited homes for sale in prime locations
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    International buyer interest
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Premium amenities driving value
                  </li>
                </ul>
              </div>

              <div className='bg-gray-50 p-8 rounded-lg'>
                <h3 className='text-2xl font-semibold text-gray-900 mb-4'>Buyer Preferences</h3>
                <ul className='space-y-3 text-gray-600'>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Privacy and security features
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Resort-style amenities
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Smart home technology
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Prime location and views
                  </li>
                </ul>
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
              Ready to Sell Your Luxury Home?
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Let Dr. Jan Duffy help you achieve maximum value for your 
              luxury property with our proven marketing strategies.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Book Consultation
              </Link>
              <Link
                href='/selling'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                Learn About Our Process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
