import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutSearch } from '@/components/PropertySearch/RealScoutSearch';
import { HomeValueWidget } from '@/components/Home/HomeValueWidget';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/exclusive' },
  title: 'Private & Coming-Soon Homes Las Vegas | Dr. Jan Duffy',
  description:
    'Private and coming-soon home access in Summerlin, Henderson, and Las Vegas luxury corridors with Dr. Jan Duffy, Good To Know REALTOR® at Berkshire Hathaway HomeServices Nevada Properties. 702-500-1955.',
  keywords:
    'private homes Las Vegas, coming-soon listings Summerlin, luxury private showings, Dr. Jan Duffy, Berkshire Hathaway Nevada Properties',
  openGraph: {
    title: 'Private & Coming-Soon Homes Las Vegas | Dr. Jan Duffy',
    description:
      'Private and coming-soon home access in Summerlin, Henderson, and Las Vegas luxury corridors with Dr. Jan Duffy, Good To Know REALTOR®. 702-500-1955.',
    type: 'website',
  },
};

export default function ExclusivePage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Private & Coming-Soon Homes in Las Vegas, Summerlin & Henderson"}
        subtitle={"Dr. Jan Duffy introduces qualified buyers to private home opportunities and homes about to hit public listings—often before public photos appear—so you can preview luxury properties with less competition. Call or text 702-500-1955 to join the buyer network."}
      />
{/* Exclusive Services Section */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                How Does Exclusive Buyer Access Work?
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                After a short buyer consult, Dr. Jan Duffy matches your criteria to private and coming-soon homes in Summerlin, Henderson, and select valley enclaves—with private showings and direct seller feedback when available. Equal opportunity applies; access is based on readiness and fit, not demographics.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Private Home Opportunities</h3>
                <p className='text-gray-600'>
                  Access to exclusive listings that are never publicly advertised, 
                  giving you first pick of the most desirable properties.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Coming-Soon Homes</h3>
                <p className='text-gray-600'>
                  Be the first to know about upcoming listings before they hit 
                  public listings, giving you a significant competitive advantage.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>VIP Client Services</h3>
                <p className='text-gray-600'>
                  Personalized service with private showings, market insights, 
                  and dedicated support throughout your real estate journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Search Section */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Search Exclusive Las Vegas Properties
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Search homes by price, beds, and area to find matches for your 
                exclusive criteria and preferences.
              </p>
            </div>

            <div className='bg-white rounded-lg shadow-lg p-8 mb-16'>
              <RealScoutSearch />
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive Access Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  The Advantage of Exclusive Access
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  In Las Vegas' competitive real estate market, having exclusive access 
                  to private and coming-soon properties can make the difference between 
                  finding your dream home and settling for what's available.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <svg className='w-3 h-3 text-white' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                      </svg>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Reduced Competition</h3>
                      <p className='text-gray-600'>
                        Avoid bidding wars by accessing properties before they go public.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <svg className='w-3 h-3 text-white' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                      </svg>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Better Pricing</h3>
                      <p className='text-gray-600'>
                        Negotiate directly with motivated sellers before market exposure.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <svg className='w-3 h-3 text-white' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                      </svg>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Premium Properties</h3>
                      <p className='text-gray-600'>
                        Access luxury homes and unique properties rarely available publicly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Exclusive luxury home in Las Vegas'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Luxury Estate</h4>
                  <p className='text-sm opacity-90'>Exclusive private home</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Home Value Widget Section */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-4xl mx-auto text-center'>
            <h2 className='text-4xl font-bold text-gray-900 mb-4'>
              Get Your Home's Current Market Value
            </h2>
            <p className='text-xl text-gray-600 mb-8'>
              Whether you're considering selling or just curious about your home's worth, 
              get an instant valuation from our advanced market analysis tool.
            </p>
            <HomeValueWidget />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 bg-[#1c1612]'>
        <div className='container mx-auto px-4'>
          <div className='max-w-4xl mx-auto text-center text-white'>
            <h2 className='text-4xl font-bold mb-6'>
              Ready for Exclusive Access?
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Join our exclusive client list and gain access to Las Vegas' 
              most coveted properties before they hit the market.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Request Exclusive Access
              </Link>
              <Link
                href='/about'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                Learn More About Dr. Duffy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
