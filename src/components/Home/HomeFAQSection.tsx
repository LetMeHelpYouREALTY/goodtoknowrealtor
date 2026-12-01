'use client';

import { useState } from 'react';

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What areas do you serve?',
    answer:
      'Las Vegas, Summerlin, Henderson, Green Valley, North Las Vegas, and Downtown Las Vegas. The full list of named neighborhoods is on the communities page.',
  },
  {
    question: 'How long does the home buying process take?',
    answer:
      'Typically 30–45 days from accepted offer to closing. Timeline depends on financing, inspections, and your specific situation. We guide you through each step to keep the process on track.',
  },
  {
    question: 'Do you help with home valuations?',
    answer:
      'Yes. We provide data-driven home valuations and equity tracking. Use our home value tools on this site or schedule a consultation for a detailed comparative market analysis.',
  },
  {
    question: 'What makes you different from other real estate agents?',
    answer:
      'The work is priced and negotiated by street, not by a lifestyle slogan. Dr. Jan Duffy has 20+ years and $127M+ in closed volume with Berkshire Hathaway HomeServices Nevada Properties.',
  },
  {
    question: 'Can you help with investment properties?',
    answer:
      'Yes. We work with investors on single-family, multifamily, and luxury investment properties across Las Vegas and Henderson, including ROI analysis and off-market opportunities.',
  },
  {
    question: 'What are your fees?',
    answer:
      'Commission structure is discussed during your consultation and depends on the type of transaction. As a seller, you typically pay a commission at closing; buyer representation is often at no direct cost to you.',
  },
];

export function HomeFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-[#1c1612]/15 bg-[#f4efe6] py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-[#1c1612]">
            Questions
          </h2>
          <p className="mt-3 text-[#3f3832]">
            Common answers before you call 702-500-1955.
          </p>
        </div>
        <div className="mx-auto max-w-3xl border-t border-[#1c1612]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-b border-[#1c1612]/20">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-baseline justify-between gap-4 py-5 text-left text-[#1c1612] transition-colors hover:text-[#8f3d2c]"
                  aria-expanded={isOpen ? 'true' : 'false'}
                >
                  <span className="font-display text-xl font-semibold sm:text-2xl">
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 font-display text-2xl text-[#8f3d2c] transition-transform ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                {isOpen ? (
                  <p className="pb-5 pr-10 text-[#3f3832] leading-relaxed">{item.answer}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
