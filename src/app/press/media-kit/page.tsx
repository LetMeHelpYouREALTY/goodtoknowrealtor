import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = {
  alternates: { canonical: '/press/media-kit' },
  title: 'Media Kit | Dr. Jan Duffy Press Resources | Las Vegas Real Estate Expert',
  description: 'Download Dr. Jan Duffy\'s media kit including high-resolution photos, bio, credentials, and press materials for Las Vegas luxury real estate coverage.',
  keywords: 'Dr. Jan Duffy media kit, Las Vegas real estate expert bio, press materials, high-res photos',
  openGraph: {
    title: 'Media Kit | Dr. Jan Duffy Press Resources | Las Vegas Real Estate Expert',
    description: 'Download Dr. Jan Duffy\'s media kit including high-resolution photos, bio, credentials, and press materials for Las Vegas luxury real estate coverage.',
    type: 'website',
  },
};

export default function MediaKitPage() {
  return (
    <div className='min-h-screen bg-white'>
      <PageHero
        title={"Media Kit & Press Resources"}
        subtitle={"Download high-resolution photos, bio, credentials, and press materials for Dr. Jan Duffy, Las Vegas luxury real estate expert."}
      />
{/* Media Kit Downloads */}
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='max-w-6xl mx-auto'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold text-gray-900 mb-4'>
                Download Press Materials
              </h2>
              <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
                Professional photos, bio, credentials, and press materials 
                for media coverage and publications.
              </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Dr. Jan Duffy professional headshot'
                  width={400}
                  height={300}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Professional Headshots</h3>
                  <p className='text-gray-600 mb-4'>
                    High-resolution professional photos suitable for 
                    print and digital media coverage.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Download Photos →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/las-vegas-valley.jpg'
                  alt='Professional bio and credentials'
                  width={400}
                  height={300}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Bio & Credentials</h3>
                  <p className='text-gray-600 mb-4'>
                    Professional biography, credentials, and achievements 
                    for press releases and articles.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Download Bio →
                  </Link>
                </div>
              </div>

              <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                <Image
                  src='/images/sections/market-desk.jpg'
                  alt='Press materials and logos'
                  width={400}
                  height={300}
                  className='w-full h-48 object-cover'
                />
                <div className='p-6'>
                  <h3 className='text-xl font-semibold text-gray-900 mb-2'>Logos & Branding</h3>
                  <p className='text-gray-600 mb-4'>
                    Official logos, branding materials, and visual assets 
                    for media coverage and publications.
                  </p>
                  <Link
                    href='/contact'
                    className='text-[#8f3d2c] font-semibold hover:text-[#8f3d2c]'
                  >
                    Download Assets →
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
              Need Additional Press Materials?
            </h2>
            <p className='text-xl mb-8 opacity-90'>
              For custom press materials, interviews, or additional resources, 
              contact Dr. Jan Duffy's media team.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='#book-market'
                className='bg-white text-[#8f3d2c] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors'
              >
                Contact Media Team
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
