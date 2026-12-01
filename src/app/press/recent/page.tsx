import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/press/recent' },
  title: 'Recent Press | Dr. Jan Duffy Media Coverage | Las Vegas Real Estate Expert',
  description: 'Recent press coverage and media appearances featuring Dr. Jan Duffy, Las Vegas Real Estate Agent. Expert insights on luxury real estate market.',
  keywords: 'Dr. Jan Duffy recent press, Las Vegas real estate news, luxury real estate expert, media coverage',
  openGraph: {
    title: 'Recent Press | Dr. Jan Duffy Media Coverage | Las Vegas Real Estate Expert',
    description: 'Recent press coverage and media appearances featuring Dr. Jan Duffy, Las Vegas Real Estate Agent. Expert insights on luxury real estate market.',
    type: 'website',
  },
};

export default function RecentPressPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Recent Press Coverage"}
        subtitle={"Latest media coverage and press mentions featuring Dr. Jan Duffy's expertise in Las Vegas luxury real estate."}
      />
{/* Recent Press Articles */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Latest Press Coverage
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Recent media coverage highlighting Dr. Jan Duffy's insights 
                on Las Vegas luxury real estate market trends and opportunities.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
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
                    href='/contact'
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
                    href='/contact'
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
                    href='/contact'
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

      {/* CTA Section */}
      <section className='py-20 bg-[#1c1612]'>
        <div className='container mx-auto px-4'>
          <div className='max-w-4xl mx-auto text-center text-white'>
            <h2 className='text-4xl font-bold mb-6'>
              Media Inquiries & Expert Commentary
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              For media inquiries, expert commentary, or speaking engagements 
              about Las Vegas luxury real estate, contact Dr. Jan Duffy.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Contact for Media
              </Link>
              <Link
                href='/press'
                className='border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#8f3d2c] transition-colors'
              >
                View All Press
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
