import Link from 'next/link';
import { AgentPortrait } from '@/components/ui/AgentPortrait';
import { EXPERT_NEIGHBORHOODS, nameToSlug } from '@/data/neighborhoods';

const PHONE_HREF = 'tel:702-500-1955';

const SERVICES = [
  {
    name: 'Sell a home',
    work: 'Price it, prepare it, and carry the offers through close.',
    href: '/selling',
    anchor: 'Selling homes in Las Vegas',
  },
  {
    name: 'Buy a home',
    work: 'Search one street, tour it, and write the offer.',
    href: '/buying',
    anchor: 'Buying homes in Las Vegas',
  },
  {
    name: 'Price a property',
    work: 'A number you can use before you list.',
    href: '/home-value',
    anchor: 'Home value in Las Vegas',
  },
  {
    name: 'Off-market search',
    work: 'Homes that are not on the public feed yet.',
    href: '/exclusive/off-market',
    anchor: 'Off-market Las Vegas homes',
  },
  {
    name: 'Investment review',
    work: 'Rent, price, and hold math for one address.',
    href: '/investing',
    anchor: 'Investing in Las Vegas',
  },
] as const;

type DeskPlace = {
  name: string;
  href: string;
};

type Desk = {
  area: string;
  href: string;
  note: string;
  places: DeskPlace[];
};

function place(name: string, href?: string): DeskPlace {
  return { name, href: href ?? `/areas/${nameToSlug(name)}` };
}

const DESKS: Desk[] = [
  {
    area: 'Summerlin',
    href: '/areas/summerlin',
    note: 'West-side listings, purchases, and pricing.',
    places: [
      place('The Ridges'),
      place('Red Rock Country Club'),
      place('Queensridge'),
      place('Summerlin South'),
      place('The Pueblo'),
      place('Sun City Summerlin'),
    ],
  },
  {
    area: 'Henderson',
    href: '/areas/henderson',
    note: 'The same services, south of the airport.',
    places: [
      place('Green Valley', '/areas/green-valley'),
      place('MacDonald Highlands'),
      place('Seven Hills'),
      place('Anthem'),
      place('Inspirada'),
      place('Lake Las Vegas'),
    ],
  },
  {
    area: 'Las Vegas',
    href: '/listings',
    note: 'Central streets, including Downtown.',
    places: [
      place('Downtown Las Vegas', '/areas/downtown'),
      place('Spanish Trail'),
      place('Southern Highlands'),
      place('Spring Valley'),
      place('The Lakes'),
      place('Las Vegas Country Club'),
    ],
  },
  {
    area: 'North Las Vegas',
    href: '/areas/north-las-vegas',
    note: 'North-valley work, named community by community.',
    places: [
      place('Aliante'),
      place('Skye Canyon'),
      place('Centennial Hills'),
      place('Providence'),
      place('Sun City Aliante'),
    ],
  },
];

/**
 * Homepage masthead. A working desk of services and named streets,
 * not a dark gold mansion brochure.
 */
export function HeroSection() {
  return (
    <div className="bg-[#f4efe6] text-[#1c1612]">
      <section className="border-b border-[#1c1612]/15">
        <div className="container mx-auto grid gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8f3d2c]">
              Good To Know REALTOR®
            </p>
            <h1 className="font-display mt-4 max-w-[14ch] text-[2.6rem] font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              A Las Vegas realtor who works one street at a time.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#3f3832]">
              Dr. Jan Duffy lists, buys, and prices homes in Summerlin, Henderson, and Green Valley.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center bg-[#8f3d2c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6e2e22]"
              >
                Call or text (702) 500-1955
              </a>
              <Link
                href="#book-market"
                className="text-sm font-semibold text-[#1c1612] underline decoration-[#8f3d2c] underline-offset-4"
              >
                Book a 15-minute market call
              </Link>
            </div>
            <p className="mt-6 text-sm text-[#3f3832]">
              20+ years in the valley. $127M+ closed. License S.0197614.LLC.
            </p>
            <p className="mt-1 text-sm text-[#3f3832]">
              Berkshire Hathaway HomeServices Nevada Properties · Las Vegas, Nevada
            </p>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <AgentPortrait variant="plate" priority showCaption className="w-full max-w-xs" />
          </div>
        </div>
      </section>

      <section className="border-b border-[#1c1612]/15" aria-labelledby="service-ledger-heading">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-8 max-w-xl">
            <h2 id="service-ledger-heading" className="font-display text-4xl font-semibold tracking-tight">
              The services
            </h2>
            <p className="mt-3 text-sm text-[#3f3832]">
              Five jobs. One phone. The neighborhood comes after you pick the work.
            </p>
          </div>
          <ol className="border-t border-[#1c1612]">
            {SERVICES.map((service, index) => (
              <li key={service.href} className="grid gap-2 border-b border-[#1c1612]/20 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                <span className="font-display text-2xl text-[#8f3d2c] sm:col-span-1">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-2xl font-semibold sm:col-span-3">{service.name}</h3>
                <p className="text-[#3f3832] sm:col-span-5">{service.work}</p>
                <Link
                  href={service.href}
                  className="text-sm font-semibold underline decoration-[#8f3d2c] underline-offset-4 sm:col-span-3"
                >
                  {service.anchor}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-[#1c1612]/15" aria-labelledby="street-index-heading">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-10 max-w-2xl">
            <h2 id="street-index-heading" className="font-display text-4xl font-semibold tracking-tight">
              The streets
            </h2>
            <p className="mt-3 text-[#3f3832]">
              {EXPERT_NEIGHBORHOODS.length} named neighborhoods. The desks below are where most of the work starts.
            </p>
          </div>
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {DESKS.map((desk) => (
              <div key={desk.area}>
                <h3 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  <Link href={desk.href} className="hover:text-[#8f3d2c]">
                    Homes for sale in {desk.area}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-[#3f3832]">{desk.note}</p>
                <ul className="mt-4 space-y-2 border-t border-[#1c1612]/20 pt-4">
                  {desk.places.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm underline decoration-[#1c1612]/25 underline-offset-4 hover:decoration-[#8f3d2c]"
                      >
                        Homes for sale in {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm">
            <Link href="/communities" className="font-semibold underline decoration-[#8f3d2c] underline-offset-4">
              All Las Vegas and Henderson communities
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
