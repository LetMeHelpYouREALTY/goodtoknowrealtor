import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/press' },
  title: 'Press & Media | Dr. Jan Duffy Real Estate | Las Vegas Real Estate Expert',
  description: 'Press coverage, media appearances, and speaking engagements featuring Dr. Jan Duffy, Las Vegas Real Estate Agent. Expert insights on luxury real estate market.',
  keywords: 'Dr. Jan Duffy press, real estate media, Las Vegas real estate expert, luxury real estate news, real estate speaking',
  openGraph: {
    title: 'Press & Media | Dr. Jan Duffy Real Estate | Las Vegas Real Estate Expert',
    description: 'Press coverage, media appearances, and speaking engagements featuring Dr. Jan Duffy, Las Vegas Real Estate Agent. Expert insights on luxury real estate market.',
    type: 'website',
  },
};

export default function PressPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Press & Media"}
        subtitle={"Dr. Jan Duffy's expertise in Las Vegas luxury real estate has been featured in leading publications and media outlets."}
      />
{/* Recent Press */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Recent Press Coverage
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Dr. Jan Duffy's insights on Las Vegas luxury real estate 
                market trends and investment opportunities.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Las Vegas luxury real estate market trends'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Las Vegas Luxury Market Trends 2025</h3>
                  <p className='text-gray-600 mb-4'>
                    Expert analysis of luxury real estate trends and 
                    investment opportunities in Las Vegas.
                  </p>
                  <Link
                    href='/press/recent'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Read Full Article →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/henderson-home.jpg'
                  alt='Real estate investment strategies'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Investment Strategies for Luxury Properties</h3>
                  <p className='text-gray-600 mb-4'>
                    Comprehensive guide to luxury real estate investment 
                    strategies and market analysis.
                  </p>
                  <Link
                    href='/press/recent'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Read Full Article →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Real estate market insights'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Market Insights and Predictions</h3>
                  <p className='text-gray-600 mb-4'>
                    Expert predictions and market insights for Las Vegas 
                    luxury real estate market.
                  </p>
                  <Link
                    href='/press/recent'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Read Full Article →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media Appearances */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Media Appearances & Interviews
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Dr. Jan Duffy has been featured in numerous media outlets 
                discussing Las Vegas luxury real estate trends and insights.
              </p>
            </div>

            <div className='grid md:grid-cols-2 gap-8'>
              <div className='bg-white p-8 rounded-lg shadow-lg'>
                <h3 className='text-2xl font-semibold text-gray-900 mb-4'>Television Appearances</h3>
                <ul className='space-y-3 text-gray-600'>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Las Vegas Real Estate Market Analysis - Local News
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Luxury Property Investment Strategies - Business Channel
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Real Estate Market Predictions - Financial News
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Luxury Home Buying Guide - Lifestyle Show
                  </li>
                </ul>
              </div>

              <div className='bg-white p-8 rounded-lg shadow-lg'>
                <h3 className='text-2xl font-semibold text-gray-900 mb-4'>Print Publications</h3>
                <ul className='space-y-3 text-gray-600'>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Las Vegas Review-Journal - Market Analysis
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Real Estate Weekly - Investment Insights
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Luxury Living Magazine - Property Features
                  </li>
                  <li className='flex items-start'>
                    <svg className='w-5 h-5 text-[#8f3d2c] mr-3 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                    Business Journal - Market Trends
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Speaking Engagements */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Speaking Engagements & Events
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Dr. Jan Duffy regularly speaks at industry conferences, 
                real estate events, and educational seminars.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Real estate conference speaking'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Las Vegas Real Estate Conference</h3>
                  <p className='text-gray-600 mb-4'>
                    Keynote speaker on luxury market trends and 
                    investment opportunities in Las Vegas.
                  </p>
                  <Link
                    href='/press/speaking'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Learn More →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Real estate seminar'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Investment Property Seminar</h3>
                  <p className='text-gray-600 mb-4'>
                    Educational seminar on luxury real estate 
                    investment strategies and market analysis.
                  </p>
                  <Link
                    href='/press/speaking'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Learn More →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Real estate workshop'
                  width={400}
                  height={250}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Luxury Home Workshop</h3>
                  <p className='text-gray-600 mb-4'>
                    Interactive workshop on buying and selling 
                    luxury properties in Las Vegas.
                  </p>
                  <Link
                    href='/press/speaking'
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

      {/* Media Kit */}
      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='grid lg:grid-cols-2 gap-12 items-center'>
              <div>
                <h2 className='text-4xl font-bold text-gray-900 mb-6'>
                  Media Kit & Resources
                </h2>
                <p className='text-lg text-gray-600 mb-6'>
                  Access Dr. Jan Duffy's professional media kit including 
                  high-resolution photos, biography, and expert credentials 
                  for media and speaking engagements.
                </p>
                
                <div className='space-y-4'>
                  <div className='flex items-start'>
                    <div className='w-6 h-6 bg-[#1c1612] rounded-full flex items-center justify-center mr-4 mt-1'>
                      <svg className='w-3 h-3 text-white' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                      </svg>
                    </div>
                    <div>
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Professional Photos</h3>
                      <p className='text-gray-600'>
                        High-resolution professional headshots and lifestyle photos.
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
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Expert Biography</h3>
                      <p className='text-gray-600'>
                        Comprehensive biography highlighting expertise and achievements.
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
                      <h3 className='text-lg font-semibold text-gray-900 mb-2'>Speaking Topics</h3>
                      <p className='text-gray-600'>
                        List of expert topics and speaking engagement capabilities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Dr. Jan Duffy professional headshot'
                  width={600}
                  height={400}
                  className='rounded-lg shadow-lg'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg'></div>
                <div className='absolute bottom-6 left-6 text-white'>
                  <h4 className='text-xl font-semibold mb-2'>Dr. Jan Duffy</h4>
                  <p className='text-sm opacity-90'>Las Vegas Real Estate Agent</p>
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
              Media Inquiries & Speaking Requests
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              For media inquiries, speaking engagements, or expert commentary 
              on Las Vegas luxury real estate, contact Dr. Jan Duffy.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Contact for Media
              </Link>
              <Link
                href='/press/media-kit'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                Download Media Kit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
