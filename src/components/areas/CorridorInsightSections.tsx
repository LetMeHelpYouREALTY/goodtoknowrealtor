import Link from 'next/link';
import { AgentPortrait } from '@/components/ui/AgentPortrait';
import type { PrimaryAreaSlug } from '@/lib/primary-areas';

type InsightBlock = {
  heading: string;
  answer: string;
  bullets?: string[];
  links?: { href: string; label: string }[];
};

const CORRIDOR_INSIGHTS: Record<PrimaryAreaSlug, InsightBlock[]> = {
  summerlin: [
    {
      heading: 'Which Summerlin villages fit luxury buyers?',
      answer:
        'The Ridges, Red Rock Country Club, Queensridge, The Vistas, and Summerlin West concentrate custom estates, golf memberships, and Red Rock canyon views. Resale and townhome homes for sale sits across The Willows, Peccole Ranch, and Sun City Summerlin for lower maintenance footprints.',
      bullets: [
        'Guard-gated golf and custom-estate villages along the western ridge line',
        'Downtown Summerlin retail and Red Rock Casino Resort within short drives',
        'Commute corridors: CC 215, Summerlin Parkway, and Charleston Boulevard',
      ],
      links: [
        { href: '/areas/the-ridges', label: 'Homes in The Ridges' },
        { href: '/areas/red-rock-country-club', label: 'Red Rock Country Club listings' },
        { href: '/luxury', label: 'Las Vegas luxury homes' },
      ],
    },
    {
      heading: 'How large is Summerlin, and what amenities matter?',
      answer:
        'Summerlin spans about 22,500 acres of master-planned villages with parks, trails, golf, and resort retail. Buyers usually compare HOA tiers, lot size, mountain-view orientation, and access to Downtown Summerlin versus quieter interior villages.',
    },
  ],
  henderson: [
    {
      heading: 'What should buyers know about Henderson master plans?',
      answer:
        'Henderson homes for sale ranges from Green Valley and Anthem to Inspirada, Cadence, Seven Hills, and Lake Las Vegas. Compare square footage, golf or lake amenities, and access to the I-215 / I-515 corridors rather than relying on citywide averages.',
      bullets: [
        'Green Valley and Anthem offer established golf and resort-adjacent living',
        'Inspirada and Cadence concentrate newer construction and active-adult options',
        'MacDonald Highlands and Ascaya serve elevated luxury and view lots',
      ],
      links: [
        { href: '/areas/green-valley', label: 'Homes for sale in Green Valley' },
        { href: '/areas/anthem', label: 'Anthem real estate' },
        { href: '/areas/inspirada', label: 'Inspirada homes' },
      ],
    },
    {
      heading: 'How do Henderson commute times compare?',
      answer:
        'Most Henderson villages reach the Strip corridor and McCarran/Harry Reid via I-215 or I-515 in roughly 20–35 minutes depending on time of day. Confirm drive times for your work address before locking a neighborhood shortlist.',
    },
  ],
  'green-valley': [
    {
      heading: 'What housing styles are common in Green Valley?',
      answer:
        'Green Valley and Green Valley Ranch mix single-family homes, townhomes, and golf-course estates near The District and Green Valley Ranch Resort. Lot sizes and remodel levels vary street by street—comps on your block beat ZIP averages.',
      links: [
        { href: '/areas/green-valley-ranch', label: 'Green Valley Ranch homes' },
        { href: '/areas/henderson', label: 'Henderson real estate' },
      ],
    },
    {
      heading: 'What amenities shape Green Valley demand?',
      answer:
        'Buyers weigh proximity to The District retail, golf, parks, and the I-215 beltway. Ask for recent solds by subdivision and HOA fee tables before writing an offer.',
    },
  ],
  downtown: [
    {
      heading: 'What residences define Downtown Las Vegas?',
      answer:
        'Downtown homes for sale centers on high-rise condos, lofts, and mid-rise residences near Fremont Street, the Arts District, and Symphony Park. Compare interior square footage, HOA dues, parking, and view premiums floor by floor.',
      links: [
        { href: '/luxury/condos', label: 'Las Vegas luxury condos' },
        { href: '/listings', label: 'Search Las Vegas listings' },
      ],
    },
    {
      heading: 'Who buys Downtown vs suburban corridors?',
      answer:
        'Urban buyers prioritize walkability to dining and entertainment; suburban Summerlin or Henderson buyers prioritize lot size and gated amenities. Dr. Jan Duffy maps both paths against your commute and holding period.',
    },
  ],
  'north-las-vegas': [
    {
      heading: 'Where are the primary North Las Vegas growth pockets?',
      answer:
        'Aliante, Skye Canyon, Centennial Hills, Providence, and Lone Mountain concentrate new construction and resale single-family homes with parks, trails, and beltway access. Investors often compare HOA rules and rental demand village by village.',
      links: [
        { href: '/areas/aliante', label: 'Aliante homes for sale' },
        { href: '/areas/skye-canyon', label: 'Skye Canyon real estate' },
        { href: '/investing', label: 'Las Vegas investment properties' },
      ],
    },
    {
      heading: 'How should investors underwrite North Las Vegas?',
      answer:
        'Pull rent comps, HOA lease limits, and recent closed sales on the same street before modeling cash flow. Citywide averages hide subdivision-level spreads—request a parcel-level read from Dr. Jan Duffy.',
    },
  ],
};

type CorridorInsightSectionsProps = {
  slug: PrimaryAreaSlug;
  areaName: string;
};

/**
 * Extra AEO/GEO depth for primary /areas/* pages: question H2s, answer-first copy,
 * localized internal links, and agent authority (Fair Housing–safe).
 */
export function CorridorInsightSections({
  slug,
  areaName,
}: CorridorInsightSectionsProps) {
  const blocks = CORRIDOR_INSIGHTS[slug];

  return (
    <section className="border-t border-[#c9a962]/20 bg-[#f8f6f1] py-16 lg:py-20">
      <div className="container">
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center">
          <AgentPortrait size="md" className="mb-4" />
          <h2 className="font-display text-3xl font-semibold text-[#0f1419] lg:text-4xl">
            How does Dr. Jan Duffy advise {areaName} clients?
          </h2>
          <p className="mt-3 text-lg text-gray-600">
            Subdivision-level comps, strategy, and clear next steps—call or text{' '}
            <a href="tel:702-500-1955" className="font-medium text-[#0f1419] underline">
              702-500-1955
            </a>
            .
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-10">
          {blocks.map((block) => (
            <article key={block.heading}>
              <h3 className="font-display text-2xl font-semibold text-[#0f1419]">
                {block.heading}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-gray-700">{block.answer}</p>
              {block.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700">
                  {block.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {block.links ? (
                <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {block.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="font-medium text-[#0f1419] underline-offset-2 hover:underline"
                    >
                      {link.label}
                    </Link>
                  ))}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
