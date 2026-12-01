import { JsonLd } from '@/components/seo/JsonLd';
import {
  BUYER_SELLER_FAQS,
  generateFAQSchema,
} from '@/lib/seo';
import type { CalendlyEventKey } from '@/lib/calendly';

type BuyerSellerFaqBandProps = {
  intent: CalendlyEventKey;
};

/**
 * Question-led FAQ band for AEO/GEO engagement.
 * Brokerage NAP stays in the footer; this band uses consumer Q&A + phone CTA only.
 */
export function BuyerSellerFaqBand({ intent }: BuyerSellerFaqBandProps) {
  const faqs = [...BUYER_SELLER_FAQS[intent]];
  const schema = generateFAQSchema(faqs);
  const heading =
    intent === 'seller'
      ? 'Seller questions, answered plainly'
      : intent === 'buyer'
        ? 'Buyer questions, answered plainly'
        : 'Quick answers before you call';

  return (
    <section
      className="border-t border-[#1c1612]/15 bg-white py-14 text-[#1c1612]"
      aria-labelledby="buyer-seller-faq-heading"
      data-speakable
    >
      <JsonLd data={schema} />
      <div className="container mx-auto max-w-3xl px-4 sm:px-6">
        <h2
          id="buyer-seller-faq-heading"
          className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {heading}
        </h2>
        <p className="mt-3 text-[#3f3832]">
          Straight answers for Las Vegas homebuyers and homesellers. Call or text{' '}
          <a href="tel:702-500-1955" className="font-semibold text-[#8f3d2c] underline-offset-2 hover:underline">
            (702) 500-1955
          </a>
          .
        </p>
        <dl className="mt-10 space-y-8">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="text-lg font-semibold text-[#1c1612]">{faq.question}</dt>
              <dd className="mt-2 text-[#3f3832]" data-speakable>
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
