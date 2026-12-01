import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/luxury/communities' },
  title: 'Luxury Master-Planned Communities | Summerlin & Henderson | Dr. Jan Duffy',
  description:
    'Gated and master-planned luxury communities in Summerlin, Henderson, and Las Vegas with Dr. Jan Duffy, Good To Know REALTOR® at Berkshire Hathaway HomeServices Nevada Properties. 702-500-1955.',
  keywords: 'luxury communities Las Vegas, master-planned communities, premium neighborhoods, luxury developments',
  openGraph: {
    title: 'Luxury Master-Planned Communities | Summerlin & Henderson | Dr. Jan Duffy',
    description:
      'Gated and master-planned luxury communities in Summerlin, Henderson, and Las Vegas. Dr. Jan Duffy, Good To Know REALTOR®. 702-500-1955.',
    type: 'website',
  },
};

export default function LuxuryCommunitiesPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Luxury Master-Planned Communities in Summerlin, Henderson & Las Vegas"}
        subtitle={"Dr. Jan Duffy tours buyers through Summerlin, Henderson, and valley guard-gated enclaves—matching HOA lifestyle, schools, and commute to your priorities. Call or text 702-500-1955."}
      />
{/* Community Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Why Choose a Luxury Master-Planned Community?
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Planned neighborhoods bundle trails, pools, and security with consistent design standards—often supporting resale stability. Dr. Jan Duffy explains HOA costs and amenity fit before you tour.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Resort-Style Amenities</h3>
                <p className='text-gray-600'>
                  Championship golf courses, tennis courts, fitness centers, 
                  and resort-style pools with concierge services.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Gated Security</h3>
                <p className='text-gray-600'>
                  24/7 security, controlled access, and professional 
                  concierge services ensure your safety and privacy.
                </p>
              </div>

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Community Events</h3>
                <p className='text-gray-600'>
                  Social events, clubs, and activities that foster 
                  community connections and lasting friendships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Communities */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Featured Luxury Communities
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Discover our handpicked selection of Las Vegas' most prestigious 
                master-planned communities and luxury developments.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Popular Communities */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Las Vegas' Most Prestigious Communities
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                From master-planned communities to exclusive hillside developments, 
                explore the most sought-after addresses in Las Vegas.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/master-planned.jpg'
                  alt='Summerlin master-planned community'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Summerlin</h3>
                  <p className='text-gray-600 mb-4'>
                    Master-planned community with luxury homes, golf courses, 
                    and resort-style amenities in a natural setting.
                  </p>
                  <Link
                    href='/areas/summerlin'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Explore Summerlin →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/master-planned.jpg'
                  alt='Henderson hillside community'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Henderson</h3>
                  <p className='text-gray-600 mb-4'>
                    Hillside communities with panoramic valley views and 
                    proximity to Lake Las Vegas amenities.
                  </p>
                  <Link
                    href='/areas/henderson'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Explore Henderson →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='North Las Vegas development'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>North Las Vegas</h3>
                  <p className='text-gray-600 mb-4'>
                    Growing area with new luxury developments and 
                    excellent potential for future appreciation.
                  </p>
                  <Link
                    href='/areas/north-las-vegas'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Explore North Las Vegas →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Features */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  Luxury Community Features
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Our luxury communities offer an unparalleled lifestyle with 
                  carefully designed amenities, security features, and community 
                  programs that enhance your daily living experience.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <svg className='w-3 h-3 text-white' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                      </svg>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Championship Golf Courses</h3>
                      <p className='text-gray-600'>
                        World-class golf courses designed by renowned architects.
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
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Resort-Style Amenities</h3>
                      <p className='text-gray-600'>
                        Pools, spas, fitness centers, and recreational facilities.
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
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Concierge Services</h3>
                      <p className='text-gray-600'>
                        Professional concierge services for residents' convenience.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Luxury community amenities'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Community Living</h4>
                  <p className='text-sm opacity-90'>Resort-style amenities and lifestyle</p>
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
              Find Your Perfect Luxury Community
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Let Dr. Jan Duffy help you discover the luxury community 
              that perfectly matches your lifestyle and preferences.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Schedule Community Tour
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
