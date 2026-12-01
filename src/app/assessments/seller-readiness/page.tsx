import { Metadata } from 'next';
import { AssessmentForm } from '@/components/ui/AssessmentForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHero } from '@/components/ui/PageHero';
import { generatePageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title: 'Vegas Home Seller Readiness | Book a Listing Consultation',
  description:
    'Skip the quiz—book a listing consultation with Dr. Jan Duffy. Street-level recent sales for Las Vegas, Summerlin, and Henderson sellers. Call/text 702-500-1955.',
  keywords: [
    'Las Vegas home seller assessment',
    'listing consultation Las Vegas',
    'sell home Las Vegas',
    'Dr. Jan Duffy',
  ],
  url: '/assessments/seller-readiness',
  image: '/images/dr-jan-duffy-brand-seal.png',
});

export default function SellerReadinessPage() {
  return (
    <div className="min-h-screen bg-[#f4efe6]">
      <div className="border-b border-[#1c1612]/10 bg-white">
        <div className="container py-4">
          <Breadcrumbs />
        </div>
      </div>

      <PageHero
        title="Ready to sell in Las Vegas?"
        subtitle="Book a listing consultation with Dr. Jan Duffy. Bring your address—she starts with recent nearby sales, not a generic quiz."
        backgroundImageUrl="/images/sections/for-sale-sign.jpg"
      />

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <AssessmentForm type="seller" />
        </div>
      </section>

      <section className="border-t border-[#1c1612]/10 py-16">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#1c1612]">
            What we cover on the call
          </h2>
          <div className="mt-10 grid gap-8 text-left md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold text-[#1c1612]">Market timing</h3>
              <p className="mt-2 text-sm text-[#3f3832]">
                Current homes for sale, recent sales on your street, and pricing pressure in your micro-market.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#1c1612]">Prep &amp; positioning</h3>
              <p className="mt-2 text-sm text-[#3f3832]">
                Which repairs pay back, what to leave alone, and how buyers in your price band shop listings.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#1c1612]">Net proceeds</h3>
              <p className="mt-2 text-sm text-[#3f3832]">
                Closing costs, equity math, and whether a cash path or home listing fits your timeline.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
