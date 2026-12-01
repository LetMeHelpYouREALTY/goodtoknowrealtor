import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/luxury/rentals' },
  title: 'Luxury Rentals Las Vegas | Executive & Furnished | Dr. Jan Duffy',
  description:
    'Executive, furnished, and luxury long-term rentals in Las Vegas with Dr. Jan Duffy, Good To Know REALTOR® at Berkshire Hathaway HomeServices Nevada Properties. Equal opportunity housing. 702-500-1955.',
  keywords: 'luxury rental properties Las Vegas, vacation rentals, executive housing, premium rentals, luxury rentals',
  openGraph: {
    title: 'Luxury Rentals Las Vegas | Dr. Jan Duffy',
    description:
      'Executive and furnished luxury rentals with Dr. Jan Duffy, Good To Know REALTOR®. Fair Housing compliant guidance. 702-500-1955.',
    type: 'website',
  },
};

export default function LuxuryRentalsPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Luxury Rental Homes in Las Vegas, Summerlin & Henderson"}
        subtitle={"Dr. Jan Duffy helps executives and relocating families find furnished and unfurnished luxury leases—with clear lease terms and equal professional service for every qualified applicant. Call or text 702-500-1955."}
      />
{/* Rental Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Why Choose Luxury Rentals in Las Vegas?
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Premium rentals cluster near Summerlin, Henderson, and resort corridors when proximity to golf, security, and furnished turn-key matters. Dr. Jan Duffy confirms pet rules, deposits, and HOA rental caps up front.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8 mb-16'>
              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Premium Amenities</h3>
                <p className='text-gray-600'>
                  Resort-style pools, fitness centers, concierge services, 
                  and private rooftop terraces with panoramic city views.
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

              <div className='text-center p-6 bg-gray-50 rounded-lg'>
                <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center'>
                  <Image src='/images/dr-jan-duffy-brand-seal.png' alt='Dr. Jan Duffy Good To Know REALTOR brand seal' width={64} height={64} className='h-16 w-16 rounded-full object-cover' />
                </div>
                <h3 className='text-xl font-semibold text-gray-900 mb-3'>Flexible Terms</h3>
                <p className='text-gray-600'>
                  Short-term vacation rentals, extended stays, and long-term 
                  leases to accommodate your specific needs and timeline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rental Properties */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Featured Luxury Rental Properties
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Discover our handpicked selection of the finest rental properties 
                in Las Vegas' most prestigious locations and communities.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Rental Property Types */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Types of Luxury Rental Properties
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                From vacation rentals to executive housing, explore diverse rental 
                options that cater to your lifestyle and accommodation needs.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Luxury vacation rental'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Vacation Rentals</h3>
                  <p className='text-gray-600 mb-4'>
                    Short-term luxury rentals perfect for vacations, 
                    business trips, and special occasions in Las Vegas.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    View Vacation Rentals →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Executive housing rental'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Executive Housing</h3>
                  <p className='text-gray-600 mb-4'>
                    Premium long-term rentals designed for executives, 
                    professionals, and corporate relocations.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    View Executive Housing →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Luxury condo rental'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Luxury Condos</h3>
                  <p className='text-gray-600 mb-4'>
                    High-rise condos with resort-style amenities and 
                    stunning views of the Las Vegas skyline.
                  </p>
                  <Link
                    href='/luxury/condos'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    View Luxury Condos →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rental Process */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  Simple Rental Process
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Our streamlined rental process makes it easy to secure your 
                  perfect luxury rental property in Las Vegas with minimal hassle 
                  and maximum convenience.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>1</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Property Search</h3>
                      <p className='text-gray-600'>
                        Browse our curated selection of luxury rental properties 
                        that match your criteria and preferences.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>2</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Virtual Tour</h3>
                      <p className='text-gray-600'>
                        Schedule a virtual or in-person tour to experience 
                        the property and its amenities firsthand.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>3</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Application</h3>
                      <p className='text-gray-600'>
                        Complete a streamlined application process with 
                        our dedicated rental specialists.
                      </p>
                    </div>
                  </div>

                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <span className='text-white text-sm font-bold'>4</span>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Move-In</h3>
                      <p className='text-gray-600'>
                        Enjoy a seamless move-in experience with concierge 
                        services and ongoing property management support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Luxury rental property interior'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Luxury Living</h4>
                  <p className='text-sm opacity-90'>Premium rental experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rental Benefits */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Benefits of Luxury Rental Living
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Discover the advantages of luxury rental living in Las Vegas 
                and why it's the perfect choice for your lifestyle needs.
              </p>
            </div>

            <div className='grid md:grid-cols-2 gap-8'>
              <div className='bg-gray-50 p-8 rounded-lg'>
                <h3 className='text-2xl font-semibold text-gray-900 mb-4'>Lifestyle Benefits</h3>
                <ul className='space-y-3 text-gray-600'>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Access to resort-style amenities
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Concierge and maintenance services
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Prime location convenience
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Flexible lease terms
                  </li>
                </ul>
              </div>

              <div className='bg-gray-50 p-8 rounded-lg'>
                <h3 className='text-2xl font-semibold text-gray-900 mb-4'>Financial Benefits</h3>
                <ul className='space-y-3 text-gray-600'>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    No maintenance costs
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Predictable monthly expenses
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    No property tax responsibility
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Lower upfront costs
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
              Find Your Perfect Luxury Rental
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              Let Dr. Jan Duffy help you discover the luxury rental property 
              that perfectly matches your lifestyle and accommodation needs.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Schedule Property Tour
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
