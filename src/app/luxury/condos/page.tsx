import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/luxury/condos' },
  title: 'Luxury Condos & High-Rises Las Vegas Strip & Valley | Dr. Jan Duffy',
  description:
    'Las Vegas luxury condos and high-rise residences with Dr. Jan Duffy, Good To Know REALTOR® at Berkshire Hathaway HomeServices Nevada Properties. Strip and valley towers. 702-500-1955.',
  keywords: 'luxury condos Las Vegas, high-rise condos, luxury condominiums, Las Vegas condos, premium condos, luxury high-rise',
  openGraph: {
    title: 'Luxury Condos & High-Rises Las Vegas | Dr. Jan Duffy',
    description:
      'Las Vegas luxury condos and high-rise residences with Dr. Jan Duffy, Good To Know REALTOR®. 702-500-1955.',
    type: 'website',
  },
};

export default function LuxuryCondosPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Luxury Condos & High-Rise Living on the Las Vegas Strip & Valley"}
        subtitle={"Dr. Jan Duffy helps buyers compare tower amenities, HOA reserves, and view premiums—on the Strip, in Summerlin-adjacent towers, and select Henderson addresses. Call or text 702-500-1955."}
      />
{/* Luxury Condo Features */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Why Choose Luxury Condo Living in Las Vegas?
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                High-rise living trades yard work for concierge services, pools, and skyline views—ideal when lock-and-leave matters. Dr. Jan Duffy clarifies rental restrictions and resale history building by building.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Premium Amenities</h3>
                <p className='text-gray-600'>
                  State-of-the-art fitness centers, resort-style pools, concierge services, 
                  and private rooftop terraces with panoramic city views.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>24/7 Security</h3>
                <p className='text-gray-600'>
                  Advanced security systems, controlled access, and professional 
                  concierge services ensure your safety and privacy.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Prime Locations</h3>
                <p className='text-gray-600'>
                  Strategically located in the heart of Las Vegas with easy access 
                  to entertainment, dining, shopping, and business districts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Condo Properties */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Featured Luxury Condo Properties
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Discover our handpicked selection of the finest condos and high-rise 
                residences in Las Vegas' most prestigious locations.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Popular Condo Buildings */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Las Vegas' Most Prestigious Condo Buildings
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                From iconic Strip locations to exclusive residential towers, 
                explore the most sought-after addresses in Las Vegas.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Luxury high-rise condo building'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>The Cosmopolitan</h3>
                  <p className='text-gray-600 mb-4'>
                    Iconic Strip location with resort-style amenities and 
                    breathtaking views of the Las Vegas skyline.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    View Available Units →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Modern luxury condo tower'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Turnberry Place</h3>
                  <p className='text-gray-600 mb-4'>
                    Ultra-luxury residential towers featuring private elevators 
                    and world-class concierge services.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    View Available Units →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/investment-home.jpg'
                  alt='Contemporary condo building'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>One Queensridge Place</h3>
                  <p className='text-gray-600 mb-4'>
                    Sophisticated high-rise living with panoramic mountain views 
                    and exclusive resort-style amenities.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    View Available Units →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Condo Investment Benefits */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  Why Invest in Las Vegas Luxury Condos?
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Las Vegas luxury condos offer exceptional investment potential 
                  with strong rental demand, appreciation potential, and tax benefits 
                  that make them attractive to both investors and primary residents.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <svg className='w-3 h-3 text-white' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                      </svg>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Strong Rental Market</h3>
                      <p className='text-gray-600'>
                        High demand for luxury rentals from tourists, business travelers, and executives.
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
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Appreciation Potential</h3>
                      <p className='text-gray-600'>
                        Limited supply and growing demand drive consistent property value appreciation.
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
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Tax Benefits</h3>
                      <p className='text-gray-600'>
                        Nevada's tax-friendly environment with no state income tax benefits investors.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Luxury condo interior with city views'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Penthouse Living</h4>
                  <p className='text-sm opacity-90'>Unparalleled views and luxury amenities</p>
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
              Find Your Perfect Luxury Condo
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Let Dr. Jan Duffy help you discover the luxury condo that matches 
              your lifestyle and investment goals in Las Vegas.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Schedule Private Showing
              </Link>
              <Link
                href='/luxury'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                Explore All Luxury Properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
