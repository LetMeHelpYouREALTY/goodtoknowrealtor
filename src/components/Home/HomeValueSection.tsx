'use client';

import Image from 'next/image';

// Declare RealScout custom elements
declare global {
  interface HTMLElementTagNameMap {
    'realscout-home-value': HTMLElement & {
      'agent-encoded-id': string;
    };
  }
}

export function HomeValueSection() {
  const features = [
    {
      icon: '/images/sections/market-desk.jpg',
      title: 'Our ProValue Estimate',
      description:
        'Get the most accurate estimate, powered by the same technology used by lenders.',
    },
    {
      icon: '/images/sections/market-desk.jpg',
      title: 'Comparable Sales',
      description:
        'See what other homes are being sold for in and around your neighborhood.',
    },
    {
      icon: '/images/sections/las-vegas-valley.jpg',
      title: 'Price History',
      description: 'See sale dates and prices from years past.',
    },
    {
      icon: '/images/sections/henderson-home.jpg',
      title: 'Local Market Snapshots',
      description: 'Get the scoop on sale prices within your ZIP code.',
    },
  ];

  return (
    <section className='py-20 bg-white'>
      <div className='container'>
        <div className='text-center mb-12'>
          <h2 className='text-4xl font-bold text-gray-900 mb-4'>
            Discover Your Home&apos;s True Market Value
          </h2>
          <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
            Get a comprehensive market analysis that reveals your property&apos;s true worth.
            Dr. Jan Duffy&apos;s data-driven approach combines local market trends, comparable sales,
            and neighborhood insights to give you the most accurate valuation available.
          </p>
          <h4 className='text-2xl font-semibold text-gray-900 mt-8 mb-6'>
            Get Your Free Las Vegas Home Value Report
          </h4>
        </div>

        {/* Home Value Widget */}
        <div className='max-w-2xl mx-auto mb-16'>
          <div className='bg-gray-50 rounded-2xl p-8 shadow-lg'>
            <div className='flex justify-center'>
              <realscout-home-value agent-encoded-id="QWdlbnQtMjI1MDUw"></realscout-home-value>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {features.map((feature, index) => (
            <div key={index} className='text-center'>
              <div className='mb-4 flex justify-center'>
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={32}
                  height={32}
                  className='w-8 h-8 rounded-lg'
                />
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-3'>
                {feature.title}
              </h3>
              <p className='text-gray-600 leading-relaxed'>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
