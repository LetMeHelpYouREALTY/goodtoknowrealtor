import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { RealScoutOfficeWidget } from '@/components/RealScout/RealScoutOfficeWidget';

export const metadata: Metadata = generatePageMetadata({
  title: 'Recent Las Vegas Home Sales | Dr. Jan Duffy Sold Listings',
  description:
    'Representative sold homes in Summerlin, Henderson, Green Valley, and Las Vegas from Dr. Jan Duffy, Good To Know REALTOR® at Berkshire Hathaway HomeServices Nevada Properties. 702-500-1955.',
  keywords: ['sold listings Las Vegas', 'recent sales', 'Dr. Jan Duffy sales', 'Las Vegas real estate sales', 'success stories'],
  url: '/sold-listings',
  image: '/images/sold-listings-og.jpg',
});

export default function SoldListingsPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Sold Listings', url: '/sold-listings' },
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
      
      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumbs */}
        <div className='bg-white border-b border-gray-200'>
          <div className='container py-4'>
            <Breadcrumbs />
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 to-indigo-800 text-white py-20">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container relative">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Recent Las Vegas Home Sales by Dr. Jan Duffy
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed mb-8">
                Ask Dr. Jan Duffy how pricing, marketing, and negotiation apply to your home—702-500-1955.{' '}
                <a href="https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1" target="_blank" rel="noopener noreferrer" className="underline">
                  Read Dr. Jan&apos;s client reviews on Realtor.com (4.9 from 51 reviews, December 2026)
                </a>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="bg-white text-blue-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors"
                >
                  Get Your Home Valued
                </Link>
                <Link
                  href="tel:702-500-1955"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-800 transition-colors"
                >
                  Call (702) 500-1955
                </Link>
              </div>
            </div>
          </div>
        </section>
      <RealScoutOfficeWidget compact />


        {/* Success Factors */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                What Drives Our Success?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The strategies and expertise that consistently deliver exceptional results for our clients
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
                <IconSymbol symbol='📊' className='text-4xl mb-4 text-blue-600' ariaLabel='Market data icon' />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Strategic Pricing</h3>
                <p className="text-gray-600">Data-driven pricing that maximizes value while ensuring competitive positioning</p>
              </div>
              
              <div className="text-center bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
                <IconSymbol symbol='🎯' className='text-4xl mb-4 text-blue-600' ariaLabel='Results icon' />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Targeted Marketing</h3>
                <p className="text-gray-600">Multi-channel marketing that reaches the right buyers at the right time</p>
              </div>
              
              <div className="text-center bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6">
                <IconSymbol symbol='🤝' className='text-4xl mb-4 text-blue-600' ariaLabel='Partnership icon' />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Negotiation</h3>
                <p className="text-gray-600">Skilled negotiation that protects your interests and maximizes profit</p>
              </div>
              
              <div className="text-center bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6">
                <IconSymbol symbol='⚡' className='text-4xl mb-4 text-blue-600' ariaLabel='Speed icon' />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Market Timing</h3>
                <p className="text-gray-600">Optimal timing strategies that capitalize on market conditions</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="container text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Let Dr. Jan Duffy help you achieve exceptional results for your Las Vegas home sale. Get your free home valuation and discover your property's true market value.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              >
                Get Free Home Valuation
              </Link>
              <Link
                href="tel:702-500-1955"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors"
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