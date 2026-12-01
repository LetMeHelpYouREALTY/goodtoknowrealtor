import { Metadata } from 'next';
import { AssessmentForm } from '@/components/ui/AssessmentForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PageHero } from '@/components/ui/PageHero';
import { generatePageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title: 'Buyer Readiness | Book a Las Vegas Buyer Consultation',
  description:
    'Book a 30-minute buyer consultation with Dr. Jan Duffy. Budget, neighborhoods, and what is selling this week in Las Vegas, Summerlin, and Henderson. 702-500-1955.',
  keywords: [
    'buyer readiness assessment',
    'Las Vegas home buyer consultation',
    'first time buyer Las Vegas',
    'Dr. Jan Duffy',
  ],
  url: '/assessments/buyer-readiness',
  image: '/images/dr-jan-duffy-brand-seal.png',
});

export default function BuyerReadinessAssessmentPage() {
  return (
    <div className="min-h-screen bg-[#f4efe6]">
      <div className="border-b border-[#1c1612]/10 bg-white">
        <div className="container py-4">
          <Breadcrumbs />
        </div>
      </div>

      <PageHero
        title="Ready to buy in Las Vegas?"
        subtitle="Skip the quiz. Book a buyer consultation and leave with a clear neighborhood shortlist, budget band, and next showing plan."
        backgroundImageUrl="/images/sections/home-tour.jpg"
      />

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <AssessmentForm type="buyer" />
        </div>
      </section>

      <section className="border-t border-[#1c1612]/10 py-16">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#1c1612]">
            What you will walk away with
          </h2>
          <div className="mt-10 grid gap-8 text-left md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold text-[#1c1612]">Budget clarity</h3>
              <p className="mt-2 text-sm text-[#3f3832]">
                Payment comfort, down-payment options, and which price bands are realistic this week.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#1c1612]">Neighborhood fit</h3>
              <p className="mt-2 text-sm text-[#3f3832]">
                Summerlin, Henderson, Green Valley, and North Las Vegas options matched to commute and lifestyle.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#1c1612]">Next steps</h3>
              <p className="mt-2 text-sm text-[#3f3832]">
                Lender intros if needed, saved searches, and a showing plan—call or text (702) 500-1955 anytime.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
