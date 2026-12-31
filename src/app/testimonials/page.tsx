import { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';

export const metadata: Metadata = generatePageMetadata({
  title: 'Client Reviews & Testimonials | Dr. Jan Duffy Las Vegas',
  description:
    'Buyer and seller stories from Summerlin, Henderson, and Las Vegas with Dr. Jan Duffy, Good To Know REALTOR® at Berkshire Hathaway HomeServices Nevada Properties. 702-500-1955.',
  keywords: [
    'Dr. Jan Duffy reviews',
    'Las Vegas realtor testimonials',
    'Summerlin Henderson agent reviews',
    'Berkshire Hathaway Nevada Properties',
  ],
  url: '/testimonials',
  image: '/images/testimonials-og.jpg',
});

export default function TestimonialsPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Testimonials', url: '/testimonials' },
  ]);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs),
        }}
      />
      <div className='min-h-screen bg-white'>
        {/* Hero Section */}
        <PageHero
          title='Las Vegas Client Reviews for Dr. Jan Duffy'
          subtitle='Buyers and sellers across Summerlin, Henderson, Green Valley, and Las Vegas share how Dr. Jan Duffy guided their transactions. Call or text 702-500-1955 to discuss your goals.'
        />

        {/* Testimonials Grid */}
        <section className='py-16 bg-white'>
          <div className='container mx-auto px-4'>
            <div className='max-w-6xl mx-auto'>
              <h2 className='text-3xl font-bold text-gray-900 mb-6 text-center'>
                Client Reviews
              </h2>
              <p className='text-center text-lg text-gray-700'>
                <a href='https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1' target='_blank' rel='noopener noreferrer' className='font-semibold text-blue-700 underline'>
                  Read Dr. Jan&apos;s client reviews on Realtor.com (4.9 from 51 reviews, December 2026)
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className='py-16 bg-gray-50'>
          <div className='container mx-auto px-4'>
            <div className='max-w-4xl mx-auto text-center'>
              <h2 className='text-3xl font-bold text-gray-900 mb-8'>
                Trusted by Las Vegas Families
              </h2>
              
              <div className='grid grid-cols-2 gap-8'>
                <div className='text-center'>
                  <div className='text-3xl font-bold text-blue-600 mb-2'>15+</div>
                  <div className='text-gray-600'>Years Experience</div>
                </div>
                <div className='text-center'>
                  <div className='text-3xl font-bold text-blue-600 mb-2'>4.9★</div>
                  <div className='text-gray-600'>Realtor.com (51 reviews, December 2026)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className='py-16 bg-blue-600 text-white'>
          <div className='container mx-auto px-4 text-center'>
            <h2 className='text-3xl font-bold mb-4'>
              Ready to Become Our Next Success Story?
            </h2>
            <p className='text-xl text-blue-100 mb-8 max-w-2xl mx-auto'>
              Dr. Jan Duffy welcomes buyers and sellers throughout the Las Vegas Valley—tell us your timeline and neighborhood targets at 702-500-1955.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                href='/contact'
                className='btn btn-primary'
              >
                Get Started Today
              </Link>
              <Link
                href='tel:702-500-1955'
                className='btn btn-outline'
              >
                Call (702) 500-1955
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
