/**
 * Local section photography for the site desk system.
 * Prefer these over Unsplash placeholders in marketing pages.
 */
export const SITE_IMAGES = {
  brandSeal: '/images/dr-jan-duffy-brand-seal.png',
  agentHeadshot: '/images/dr-jan-duffy-headshot.png',
  agentProfile: '/images/dr-jan-duffy-profile.png',
  summerlin: '/images/sections/summerlin-estate.jpg',
  henderson: '/images/sections/henderson-home.jpg',
  lasVegas: '/images/sections/las-vegas-valley.jpg',
  luxuryInterior: '/images/sections/luxury-interior.jpg',
  condo: '/images/sections/luxury-condo.jpg',
  community: '/images/sections/master-planned.jpg',
  selling: '/images/sections/for-sale-sign.jpg',
  buying: '/images/sections/home-tour.jpg',
  investing: '/images/sections/investment-home.jpg',
  market: '/images/sections/market-desk.jpg',
} as const;

export type SiteImageKey = keyof typeof SITE_IMAGES;

/** Map common Unsplash placeholder hosts to a local section photo. */
export function localizePlaceholderImage(url: string): string {
  if (!url.includes('unsplash.com') && !url.includes('placeholder')) {
    return url;
  }
  const u = url.toLowerCase();
  if (u.includes('1486406146926') || u.includes('building') || u.includes('198630')) {
    return SITE_IMAGES.condo;
  }
  if (u.includes('1554224155') || u.includes('1551288049') || u.includes('chart')) {
    return SITE_IMAGES.market;
  }
  if (u.includes('1516321318423')) {
    return SITE_IMAGES.agentHeadshot;
  }
  if (u.includes('1600585154340') || u.includes('1600596542815')) {
    return SITE_IMAGES.summerlin;
  }
  if (u.includes('1600607687939') || u.includes('1600607687644')) {
    return SITE_IMAGES.luxuryInterior;
  }
  if (u.includes('1564013799919') || u.includes('1560518883')) {
    return SITE_IMAGES.henderson;
  }
  if (u.includes('1500382017468') || u.includes('1441974231531') || u.includes('1506905925346')) {
    return SITE_IMAGES.community;
  }
  return SITE_IMAGES.lasVegas;
}
