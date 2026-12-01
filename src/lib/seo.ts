import { Metadata } from 'next';
import { getGoogleVerificationMetadata } from '@/lib/google-search-console';

// Base configuration for Dr. Jan Duffy's Las Vegas real estate business
export const SEO_CONFIG = {
  siteName: 'Dr. Jan Duffy - Las Vegas Real Estate Expert',
  siteUrl: 'https://www.goodtoknowrealtor.com',
  defaultTitle: 'Dr. Jan Duffy | Las Vegas Luxury REALTOR® | Summerlin & Henderson',
  defaultDescription: 'Dr. Jan Duffy, Good To Know REALTOR® at Berkshire Hathaway HomeServices Nevada Properties, guides luxury buyers and sellers across Las Vegas, Summerlin, and Henderson. $127M+ sales. Call/Text 702-500-1955.',
  keywords: [
    'Las Vegas real estate',
    'Dr. Jan Duffy',
    'Las Vegas realtor',
    'Las Vegas homes for sale',
    'Las Vegas real estate agent',
    'Summerlin real estate',
    'Henderson real estate',
    'Las Vegas luxury homes',
    'Las Vegas investment properties',
    'Las Vegas home buying',
    'Las Vegas home selling',
    'Berkshire Hathaway HomeServices',
    'Las Vegas property values',
    'Las Vegas market trends',
    'Las Vegas homes for sale',
    'home value calculator',
    'property search tool',
    'Las Vegas market insights',
    'real estate market updates',
    'home equity tracking',
    'property valuation tool'
  ],
  author: 'Dr. Jan Duffy',
  phone: '(702) 500-1955',
  email: 'info@drjanduffy.com',
  address: {
    street: 'Las Vegas, Nevada',
    city: 'Las Vegas',
    state: 'Nevada',
    zipCode: '89101',
    country: 'United States'
  },
  social: {
    facebook: 'https://www.facebook.com/bhhsrealestate',
    instagram: 'https://www.instagram.com/bhhsrealestate',
    linkedin: 'https://www.linkedin.com/company/berkshire-hathaway-homeservices',
    youtube: 'https://www.youtube.com/channel/UCrBKUuQDrkCNFjy4wF5ZWXw'
  },
  images: {
    default:
      '/api/og?title=Las%20Vegas%20Luxury%20Real%20Estate&subtitle=Data-backed%20strategy%20from%20Dr.%20Jan%20Duffy&badge=Summerlin%20%E2%80%A2%20Henderson%20%E2%80%A2%20Strip%20Corridor&highlight=Top%201%25%20Las%20Vegas%20REALTOR%C2%AE&highlight=%24127M%2B%20Sales%20Volume',
    logo: '/images/bhhs/logo.svg',
    agent: '/images/dr-jan-duffy-headshot.png'
  }
};

/**
 * Page OG images under /images/ were never added to /public, so every og:image 404'd.
 * Until real files exist, render the page's card with the /api/og route instead.
 */
const EXISTING_PUBLIC_IMAGES = new Set<string>([
  '/images/bhhs/logo.svg',
  '/images/dr-jan-duffy-headshot.png',
  '/images/dr-jan-duffy-profile.png',
]);

function resolveOgImage(image: string | undefined, title: string | undefined): string {
  if (image && (image.startsWith('http') || !image.startsWith('/images/') || EXISTING_PUBLIC_IMAGES.has(image))) {
    return image.startsWith('http') ? image : `${SEO_CONFIG.siteUrl}${image}`;
  }
  if (image && title) {
    return `${SEO_CONFIG.siteUrl}/api/og?title=${encodeURIComponent(title)}`;
  }
  return `${SEO_CONFIG.siteUrl}${SEO_CONFIG.images.default}`;
}

// Generate page-specific metadata
export function generatePageMetadata({
  title,
  description,
  keywords = [],
  image,
  url,
  type = 'website'
}: {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article';
}): Metadata {
  const fullTitle = title 
    ? `${title} | ${SEO_CONFIG.siteName}`
    : SEO_CONFIG.defaultTitle;
    
  const fullDescription = description || SEO_CONFIG.defaultDescription;
  const allKeywords = [...SEO_CONFIG.keywords, ...keywords];
  const imageUrl = resolveOgImage(image, title);
  const pageUrl = url ? `${SEO_CONFIG.siteUrl}${url}` : SEO_CONFIG.siteUrl;

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: allKeywords.join(', '),
    authors: [{ name: SEO_CONFIG.author }],
    creator: SEO_CONFIG.author,
    publisher: SEO_CONFIG.siteName,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type,
      locale: 'en_US',
      url: pageUrl,
      siteName: SEO_CONFIG.siteName,
      title: fullTitle,
      description: fullDescription,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [imageUrl],
      creator: '@drjanduffy',
    },
    alternates: {
      canonical: pageUrl,
    },
    ...getGoogleVerificationMetadata(),
  };
}

// Generate JSON-LD structured data for Real Estate Agent
export function generateRealEstateAgentSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Dr. Jan Duffy',
    alternateName: 'Las Vegas Real Estate Expert',
    description: 'Dr. Jan Duffy is a Las Vegas luxury REALTOR® with Berkshire Hathaway HomeServices Nevada Properties. $127M+ sales volume across Summerlin, Henderson, and the Las Vegas Valley. License S.0197614.LLC.',
    url: SEO_CONFIG.siteUrl,
    telephone: SEO_CONFIG.phone,
    email: SEO_CONFIG.email,
    identifier: 'S.0197614.LLC',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SEO_CONFIG.address.street,
      addressLocality: SEO_CONFIG.address.city,
      addressRegion: SEO_CONFIG.address.state,
      postalCode: SEO_CONFIG.address.zipCode,
      addressCountry: SEO_CONFIG.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 36.1699,
      longitude: -115.1398,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Las Vegas',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'Summerlin',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'Henderson',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'North Las Vegas',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'Downtown Las Vegas',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'Green Valley',
        addressRegion: 'Nevada',
      },
    ],
    serviceType: [
      'Real Estate Buying',
      'Real Estate Selling',
      'Luxury Real Estate',
      'Investment Properties',
      'Property Valuation',
      'Real Estate Consulting',
      'First-Time Home Buyer Assistance',
      'Luxury Property Specialist',
    ],
    worksFor: {
      '@type': 'RealEstateAgent',
      name: 'Berkshire Hathaway HomeServices Nevada Properties',
      url: 'https://www.bhhsnv.com',
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        name: 'Nevada Real Estate License S.0197614.LLC',
        recognizedBy: {
          '@type': 'Organization',
          name: 'Nevada Real Estate Division',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certification',
        name: 'Luxury Property Specialist (LPS)',
        recognizedBy: {
          '@type': 'Organization',
          name: 'Institute for Luxury Home Marketing',
        },
      },
    ],
    award: [
      '5.0★ from 50 Realtor.com reviews',
      'Berkshire Hathaway Circle of Excellence',
      '5-Star Client Rating Average',
    ],
    sameAs: Object.values(SEO_CONFIG.social),
    image: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.images.agent}`,
    logo: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.images.logo}`,
    knowsAbout: [
      'Las Vegas Real Estate Market',
      'Luxury Homes',
      'Investment Properties',
      'First-Time Home Buyers',
      'Property Valuation',
      'Market Analysis',
      'Negotiation',
      'Transaction Management',
    ],
    memberOf: [
      {
        '@type': 'Organization',
        name: 'National Association of Realtors',
      },
      {
        '@type': 'Organization',
        name: 'Las Vegas Realtors Association',
      },
      {
        '@type': 'Organization',
        name: 'Institute for Luxury Home Marketing',
      },
    ],
  };
}

/** Person entity for ProfilePage mainEntity and standalone JSON-LD. */
export function generatePersonSchema() {
  return {
    '@type': 'Person',
    name: 'Dr. Jan Duffy',
    alternateName: 'Good To Know REALTOR®',
    jobTitle: 'Luxury Real Estate Agent',
    description:
      'Dr. Jan Duffy is a Las Vegas luxury REALTOR® with Berkshire Hathaway HomeServices Nevada Properties. $127M+ sales across Summerlin, Henderson, and the Las Vegas Valley.',
    url: `${SEO_CONFIG.siteUrl}/about`,
    telephone: SEO_CONFIG.phone,
    email: SEO_CONFIG.email,
    image: `${SEO_CONFIG.siteUrl}/images/dr-jan-duffy-headshot.png`,
    worksFor: {
      '@type': 'Organization',
      name: 'Berkshire Hathaway HomeServices Nevada Properties',
    },
    knowsAbout: [
      'Las Vegas luxury real estate',
      'Summerlin homes',
      'Henderson real estate',
      'Investment properties',
    ],
    identifier: {
      '@type': 'PropertyValue',
      name: 'Nevada Real Estate License',
      value: 'S.0197614.LLC',
    },
    sameAs: Object.values(SEO_CONFIG.social),
  };
}

/** ProfilePage wrapper for /about. */
export function generateProfilePageSchema() {
  const person = generatePersonSchema();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: 'About Dr. Jan Duffy',
    description: person.description as string,
    url: `${SEO_CONFIG.siteUrl}/about`,
    mainEntity: person,
  };
}

/** Standalone Person JSON-LD with @context. */
export function generatePersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    ...generatePersonSchema(),
  };
}

// Generate JSON-LD structured data for Local Business (Berkshire Hathaway Office)
export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Berkshire Hathaway HomeServices Nevada Properties',
    alternateName: 'BHHS Nevada Properties — Dr. Jan Duffy',
    description: 'Berkshire Hathaway HomeServices Nevada Properties office supporting Dr. Jan Duffy for buying, selling, and investing across Las Vegas, Summerlin, and Henderson.',
    url: 'https://www.bhhsnv.com',
    telephone: SEO_CONFIG.phone,
    email: SEO_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Las Vegas, Nevada',
      addressLocality: 'Las Vegas',
      addressRegion: 'Nevada',
      postalCode: '89101',
      addressCountry: 'United States',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 36.1699,
      longitude: -115.1398,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Las Vegas',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'Summerlin',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'Henderson',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'North Las Vegas',
        addressRegion: 'Nevada',
      },
    ],
    priceRange: '$$$$',
    openingHours: 'Mo-Fr 09:00-18:00,Sa 10:00-16:00,Su 12:00-16:00',
    sameAs: Object.values(SEO_CONFIG.social),
    image: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.images.agent}`,
    logo: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.images.logo}`,
    employee: {
      '@type': 'RealEstateAgent',
      name: 'Dr. Jan Duffy',
      jobTitle: 'Las Vegas Real Estate Agent',
      telephone: SEO_CONFIG.phone,
      email: SEO_CONFIG.email,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Real Estate Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Real Estate Buying Services',
            description: 'Expert guidance for buying homes in Las Vegas',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Real Estate Selling Services',
            description: 'Professional home selling services with market expertise',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Luxury Real Estate Services',
            description: 'Specialized luxury property services',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Investment Property Services',
            description: 'Strategic investment property guidance',
          },
        },
      ],
    },
  };
}

// Generate breadcrumb schema
export function generateBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SEO_CONFIG.siteUrl}${crumb.url}`,
    })),
  };
}

// Generate FAQ schema
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** WebPage + speakable for AEO/GEO (answer engines and AI overviews). */
export function generateSpeakableWebPageSchema(opts: {
  title: string;
  description: string;
  url: string;
  speakableCssSelectors?: string[];
}) {
  const path = opts.url.startsWith('http') ? opts.url : `${SEO_CONFIG.siteUrl}${opts.url}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: opts.title,
    description: opts.description,
    url: path,
    isPartOf: {
      '@type': 'WebSite',
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.siteUrl,
    },
    about: {
      '@type': 'RealEstateAgent',
      name: 'Dr. Jan Duffy',
      telephone: SEO_CONFIG.phone,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: opts.speakableCssSelectors ?? ['h1', 'h2', '[data-speakable]'],
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.images.agent}`,
    },
  };
}

/** Default buyer/seller FAQs for sitewide AEO engagement. */
export const BUYER_SELLER_FAQS = {
  buyer: [
    {
      question: 'How do I start buying a home in Las Vegas?',
      answer:
        'Call or text Dr. Jan Duffy at (702) 500-1955, share your budget and must-haves, then search homes for sale in Summerlin, Henderson, or Green Valley and book a short buyer consult to plan showings.',
    },
    {
      question: 'What neighborhoods does Dr. Jan Duffy help buyers with?',
      answer:
        'Summerlin, Henderson, Green Valley, North Las Vegas, Downtown Las Vegas, and 100+ valley neighborhoods—matched to commute, home size, and price.',
    },
    {
      question: 'Can I see homes before they are listed publicly?',
      answer:
        'Yes. Ask about private and coming-soon homes during a buyer consult. Call or text (702) 500-1955 to join the early-showing list.',
    },
  ],
  seller: [
    {
      question: 'How do I know what my Las Vegas home is worth?',
      answer:
        'Start with a quick estimate, then book a listing consult with Dr. Jan Duffy for recent nearby sales on your street. Call or text (702) 500-1955.',
    },
    {
      question: 'How long do homes take to sell in Las Vegas?',
      answer:
        'It varies by neighborhood and price. Dr. Jan Duffy reviews how long similar homes took to sell and what they closed for before you set a list price.',
    },
    {
      question: 'What happens after I list my home?',
      answer:
        'Expect professional photos, targeted marketing, showings, offer review, and negotiation through closing—with one clear contact: Dr. Jan Duffy at (702) 500-1955.',
    },
  ],
  market: [
    {
      question: 'Who is Dr. Jan Duffy?',
      answer:
        'Dr. Jan Duffy is a Las Vegas Good To Know REALTOR® who helps buyers and sellers in Summerlin, Henderson, and across the valley. Call or text (702) 500-1955.',
    },
    {
      question: 'How can I get a quick market read?',
      answer:
        'Book a free 15-minute market strategy call or call (702) 500-1955 with your zip or neighborhood so the first minute is useful.',
    },
    {
      question: 'Where should I look for homes for sale?',
      answer:
        'Browse homes for sale on this site, then filter by price, beds, and area—or ask Dr. Jan Duffy for a shortlist that matches your timeline.',
    },
  ],
} as const;

// Generate Review schema for testimonials
export function generateReviewSchema(reviews: Array<{
  author: string;
  rating: number;
  reviewBody: string;
  datePublished: string;
  location?: string;
  community?: string;
}>) {
  return reviews.map(review => ({
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'RealEstateAgent',
      name: 'Dr. Jan Duffy',
      description: 'Las Vegas Real Estate Agent',
    },
    author: {
      '@type': 'Person',
      name: review.author,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: '5',
      worstRating: '1',
    },
    reviewBody: review.reviewBody,
    datePublished: review.datePublished,
    publisher: {
      '@type': 'Organization',
      name: 'Dr. Jan Duffy Real Estate',
    },
    ...(review.location && { location: review.location }),
    ...(review.community && { community: review.community }),
  }));
}

// Generate Product schema for property listings
export function generatePropertySchema(properties: Array<{
  name: string;
  description: string;
  image: string;
  price: string;
  address: string;
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  lotSize?: string;
  yearBuilt?: number;
  propertyType: string;
  listingStatus: string;
  mlsNumber?: string;
}>) {
  return properties.map(property => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: property.name,
    description: property.description,
    image: property.image,
    brand: {
      '@type': 'Brand',
      name: 'Berkshire Hathaway HomeServices',
    },
    category: 'Real Estate',
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'USD',
      availability: property.listingStatus === 'For Sale' ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'RealEstateAgent',
        name: 'Dr. Jan Duffy',
        telephone: SEO_CONFIG.phone,
        email: SEO_CONFIG.email,
      },
    },
    additionalProperty: [
      ...(property.bedrooms ? [{
        '@type': 'PropertyValue',
        name: 'Bedrooms',
        value: property.bedrooms,
      }] : []),
      ...(property.bathrooms ? [{
        '@type': 'PropertyValue',
        name: 'Bathrooms',
        value: property.bathrooms,
      }] : []),
      ...(property.squareFeet ? [{
        '@type': 'PropertyValue',
        name: 'Square Feet',
        value: property.squareFeet,
      }] : []),
      ...(property.lotSize ? [{
        '@type': 'PropertyValue',
        name: 'Lot Size',
        value: property.lotSize,
      }] : []),
      ...(property.yearBuilt ? [{
        '@type': 'PropertyValue',
        name: 'Year Built',
        value: property.yearBuilt,
      }] : []),
      {
        '@type': 'PropertyValue',
        name: 'Property Type',
        value: property.propertyType,
      },
      ...(property.mlsNumber ? [{
        '@type': 'PropertyValue',
        name: 'Listing number',
        value: property.mlsNumber,
      }] : []),
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.address,
      addressLocality: 'Las Vegas',
      addressRegion: 'Nevada',
      addressCountry: 'United States',
    },
  }));
}

// Generate VideoObject schema for videos
export function generateVideoSchema(videos: Array<{
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration: string;
  contentUrl: string;
  embedUrl?: string;
}>) {
  return videos.map(video => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.name,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: video.contentUrl,
    embedUrl: video.embedUrl,
    publisher: {
      '@type': 'Organization',
      name: 'Dr. Jan Duffy Real Estate',
      logo: {
        '@type': 'ImageObject',
        url: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.images.logo}`,
      },
    },
    creator: {
      '@type': 'Person',
      name: 'Dr. Jan Duffy',
    },
  }));
}

// Generate Service schema for real estate services
export function generateServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Las Vegas Real Estate Services',
    description: 'Comprehensive real estate services including buying, selling, luxury properties, and investment properties in Las Vegas.',
    provider: {
      '@type': 'RealEstateAgent',
      name: 'Dr. Jan Duffy',
      telephone: SEO_CONFIG.phone,
      email: SEO_CONFIG.email,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Las Vegas',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'Summerlin',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'Henderson',
        addressRegion: 'Nevada',
      },
      {
        '@type': 'City',
        name: 'North Las Vegas',
        addressRegion: 'Nevada',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Real Estate Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Home Buying Services',
            description: 'Expert guidance for purchasing homes in Las Vegas',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Home Selling Services',
            description: 'Professional home selling with market expertise',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Luxury Real Estate Services',
            description: 'Specialized luxury property services',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Investment Property Services',
            description: 'Strategic investment property guidance',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Property Valuation Services',
            description: 'Accurate property value assessments',
          },
        },
      ],
    },
  };
}

// Page-specific SEO configurations
export const PAGE_SEO = {
  home: {
    title: 'Las Vegas Realtor for Summerlin, Henderson, and Green Valley',
    description:
      'Dr. Jan Duffy lists, buys, and prices homes street by street in Summerlin, Henderson, Green Valley, and Las Vegas. Call or text 702-500-1955. Berkshire Hathaway HomeServices Nevada Properties.',
    keywords: [
      'Las Vegas realtor',
      'Dr. Jan Duffy',
      'homes for sale in Summerlin',
      'homes for sale in Henderson',
      'homes for sale in Green Valley',
      'Good To Know REALTOR',
    ],
  },
  about: {
    title: 'About Dr. Jan Duffy | Las Vegas Luxury REALTOR®',
    description:
      'Dr. Jan Duffy is a Las Vegas luxury REALTOR® with 20+ years and $127M+ in sales at Berkshire Hathaway HomeServices Nevada Properties. License S.0197614.LLC. Call 702-500-1955.',
    keywords: [
      'Dr. Jan Duffy biography',
      'Las Vegas luxury realtor',
      'Good To Know REALTOR',
      'Berkshire Hathaway HomeServices Nevada Properties',
    ],
  },
  contact: {
    title: 'Contact Dr. Jan Duffy | Las Vegas Luxury REALTOR®',
    description:
      'Call or text Dr. Jan Duffy at 702-500-1955 for Las Vegas and Henderson luxury real estate. Berkshire Hathaway HomeServices Nevada Properties. License S.0197614.LLC.',
    keywords: [
      'contact Dr. Jan Duffy',
      'Las Vegas luxury realtor phone',
      'Good To Know REALTOR contact',
      '702-500-1955',
    ],
  },
  services: {
    title: 'Las Vegas Real Estate Services | Buy, Sell & Invest | Dr. Jan Duffy',
    description:
      'Buying, selling, luxury homes, and investment guidance with Dr. Jan Duffy, Good To Know REALTOR® at Berkshire Hathaway HomeServices Nevada Properties. Summerlin, Henderson, and the full valley. 702-500-1955.',
    keywords: [
      'Las Vegas real estate services',
      'luxury realtor Las Vegas',
      'Summerlin Henderson agent',
      'Dr. Jan Duffy',
      'Berkshire Hathaway Nevada Properties',
    ],
  },
  buying: {
    title: 'Buying a Home in Las Vegas | Dr. Jan Duffy - Premier Good To Know REALTOR®',
    description: 'Expert guidance for buying a home in Las Vegas with Premier Good To Know REALTOR® Dr. Jan Duffy. First-time buyer assistance and market insights.',
    keywords: ['buying home Las Vegas', 'first time home buyer Las Vegas', 'Las Vegas homes for sale', 'Las Vegas real estate buying'],
  },
  selling: {
    title: 'Selling Your Home in Las Vegas | Dr. Jan Duffy - Premier Good To Know REALTOR®',
    description: 'Maximize your home\'s value when selling in Las Vegas with Premier Good To Know REALTOR® Dr. Jan Duffy. Expert pricing and marketing strategies.',
    keywords: ['selling home Las Vegas', 'home value Las Vegas', 'Las Vegas home selling tips', 'Las Vegas real estate selling'],
  },
  luxury: {
    title: 'Luxury Real Estate in Las Vegas | Dr. Jan Duffy - Premier Good To Know REALTOR®',
    description: 'Premium luxury real estate services in Las Vegas with Premier Good To Know REALTOR® Dr. Jan Duffy. Summerlin, Henderson, and luxury neighborhoods.',
    keywords: ['luxury homes Las Vegas', 'Summerlin luxury homes', 'Henderson luxury homes', 'Las Vegas luxury real estate'],
  },
  investing: {
    title: 'Real Estate Investment in Las Vegas | Dr. Jan Duffy - Premier Good To Know REALTOR®',
    description: 'Strategic real estate investment opportunities in Las Vegas with Premier Good To Know REALTOR® Dr. Jan Duffy. Rental properties and investment guidance.',
    keywords: ['Las Vegas real estate investment', 'rental properties Las Vegas', 'investment properties Las Vegas', 'Las Vegas real estate investing'],
  },
  blog: {
    title: 'Las Vegas Real Estate Blog | Dr. Jan Duffy - Premier Good To Know REALTOR®',
    description: 'Latest Las Vegas real estate insights, market trends, and expert advice from Premier Good To Know REALTOR® Dr. Jan Duffy.',
    keywords: ['Las Vegas real estate blog', 'Las Vegas market trends', 'real estate news Las Vegas', 'Las Vegas property insights'],
  },
};

// Generate HowTo schema for process pages
export function generateHowToSchema({
  name,
  description,
  steps
}: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string; url?: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      url: step.url ? `https://www.goodtoknowrealtor.com${step.url}` : undefined
    }))
  };
}

// Generate ItemList schema for hub pages
export function generateItemListSchema({
  name,
  description,
  items
}: {
  name: string;
  description: string;
  items: Array<{ name: string; url: string; description?: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    description,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: `https://www.goodtoknowrealtor.com${item.url}`,
      description: item.description
    }))
  };
}

// Generate WebPage schema with breadcrumbs
export function generateWebPageSchema({
  name,
  description,
  url,
  breadcrumbs
}: {
  name: string;
  description: string;
  url: string;
  breadcrumbs: Array<{ name: string; url: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: `https://www.goodtoknowrealtor.com${url}`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `https://www.goodtoknowrealtor.com${crumb.url}`
      }))
    }
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SEO_CONFIG.siteName,
    url: SEO_CONFIG.siteUrl,
    description: SEO_CONFIG.defaultDescription,
    publisher: {
      '@type': 'Organization',
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.siteUrl,
    },
  };
}

export function generateArticleSchema({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  author = SEO_CONFIG.author,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  const pageUrl = `${SEO_CONFIG.siteUrl}${url}`;
  const imageUrl = resolveOgImage(image, title);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: imageUrl,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: SEO_CONFIG.siteName,
      logo: {
        '@type': 'ImageObject',
        url: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.images.logo}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
  };
}

export function generateSiteNavigationElementSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    name: 'Main Navigation',
    url: SEO_CONFIG.siteUrl,
    hasPart: [
      {
        '@type': 'WebPage',
        name: 'Find My Home',
        url: `${SEO_CONFIG.siteUrl}/buying`
      },
      {
        '@type': 'WebPage',
        name: 'Sell My Home',
        url: `${SEO_CONFIG.siteUrl}/selling`
      },
      {
        '@type': 'WebPage',
        name: 'Vegas Areas',
        url: `${SEO_CONFIG.siteUrl}/communities`
      },
      {
        '@type': 'WebPage',
        name: 'Market News',
        url: `${SEO_CONFIG.siteUrl}/blog`
      }
    ]
  };
}