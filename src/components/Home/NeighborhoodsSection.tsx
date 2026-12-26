'use client';

import Link from 'next/link';
import Image from 'next/image';

/** Full expert neighborhoods list: src/data/neighborhoods.ts (EXPERT_NEIGHBORHOODS). This section shows primary areas; /communities lists all. */

interface Neighborhood {
  id: string;
  name: string;
  href: string;
  image: string;
  description: string;
  avgPrice: string;
  propertiesCount: number;
}

export function NeighborhoodsSection() {
  const neighborhoods: Neighborhood[] = [
    {
      id: 'las-vegas',
      name: 'Las Vegas',
      href: '/listings',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Homes for sale in Las Vegas',
      avgPrice: '$427,500',
      propertiesCount: 3119
    },
    {
      id: 'summerlin',
      name: 'Summerlin',
      href: '/areas/summerlin',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Luxury homes in Summerlin',
      avgPrice: '$1,000,000',
      propertiesCount: 320
    },
    {
      id: 'henderson',
      name: 'Henderson',
      href: '/areas/henderson',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Homes for sale in Henderson',
      avgPrice: '$472,375',
      propertiesCount: 2089
    },
    {
      id: 'north-las-vegas',
      name: 'North Las Vegas',
      href: '/areas/north-las-vegas',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Homes for sale in North Las Vegas',
      avgPrice: '$408,000',
      propertiesCount: 974
    },
    {
      id: 'downtown',
      name: 'Downtown Las Vegas',
      href: '/areas/downtown',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Homes for sale in Downtown Las Vegas',
      avgPrice: '$355,000',
      propertiesCount: 161
    },
    {
      id: 'green-valley',
      name: 'Green Valley',
      href: '/areas/green-valley',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      description: 'Homes for sale in Green Valley',
      avgPrice: '$400,000',
      propertiesCount: 137
    }
  ];

  return (
    <section className='py-16 bg-white'>
      <div className='container mx-auto px-4'>
        <div className='text-center mb-12'>
          <h2 className='text-3xl lg:text-4xl font-bold text-gray-900 mb-4'>
            Las Vegas Neighborhoods We Serve
          </h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Berkshire Hathaway HomeServices Nevada Properties covers all of Southern Nevada
          </p>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6'>
          {neighborhoods.map((neighborhood) => (
            <Link
              key={neighborhood.id}
              href={neighborhood.href}
              className='group block bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1'
            >
              <div className='relative h-32'>
                <Image
                  src={neighborhood.image}
                  alt={neighborhood.name}
                  fill
                  className='object-cover group-hover:scale-105 transition-transform duration-300'
                />
                <div className='absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300'></div>
              </div>
              
              <div className='p-4 text-center'>
                <h3 className='font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors'>
                  {neighborhood.name}
                </h3>
                <p className='text-sm text-gray-600 mb-2'>
                  {neighborhood.description}
                </p>
                <div className='text-xs text-gray-500'>
                  <div className='font-semibold text-blue-600'>
                    {neighborhood.avgPrice} median sale price
                  </div>
                  <div>
                    {neighborhood.propertiesCount.toLocaleString("en-US")} for sale · Nov 2026
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <p className='text-center text-xs text-gray-500 mt-6'>
          November 2026 median sale prices and homes for sale: City of Las Vegas, Henderson and
          North Las Vegas; ZIP 89135 for Summerlin, 89101 for Downtown and 89014 for Green Valley.
          Source: Rechat market data, November 2026.
        </p>

        {/* View All Communities Button */}
        <div className='text-center mt-8'>
          <Link
            href='/communities'
            className='inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors'
            aria-label='Explore all Las Vegas and Henderson communities'
          >
            View All Neighborhoods →
          </Link>
        </div>
      </div>
    </section>
  );
}
