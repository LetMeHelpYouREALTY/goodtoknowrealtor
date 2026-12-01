'use client';

import { IconSymbol, type IconSymbolKey } from '@/components/ui/IconSymbol';

const CARDS: { title: string; description: string; icon: IconSymbolKey }[] = [
  {
    title: 'Street-level clarity',
    description:
      'Recent sales on your block—not vague city averages—so buyers and sellers decide with real numbers.',
    icon: '📊',
  },
  {
    title: 'One clear contact',
    description:
      'Call or text (702) 500-1955. Dr. Jan Duffy stays on your deal from first tour through closing.',
    icon: '✨',
  },
  {
    title: 'Valley coverage',
    description:
      'Summerlin, Henderson, Green Valley, North Las Vegas, and 100+ neighborhoods matched to your timeline.',
    icon: '🌐',
  },
  {
    title: 'Buyer and seller focus',
    description:
      'Pricing, showings, offers, and negotiation—without jargon that only agents use.',
    icon: '🏛️',
  },
];

const QUOTE =
  "When clients ask why they should work with me, I tell them: you get street-level numbers, a direct line to me, and a plan that fits your timeline—not a script.";

export function WhyBerkshireSection() {
  return (
    <section className="bg-gray-50 py-16" data-speakable>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-gray-900 lg:text-4xl">
            Why Las Vegas buyers and sellers call Dr. Jan Duffy
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Straight answers, local sales data, and a phone that gets answered—(702) 500-1955.
          </p>
        </div>
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <IconSymbol
                symbol={card.icon}
                className="mb-3 h-10 w-10 text-amber-500"
                ariaLabel={card.title}
              />
              <h3 className="mb-2 font-bold text-gray-900">{card.title}</h3>
              <p className="text-sm text-gray-600">{card.description}</p>
            </div>
          ))}
        </div>
        <blockquote className="mx-auto max-w-3xl text-center">
          <p className="text-lg italic text-gray-700">&ldquo;{QUOTE}&rdquo;</p>
          <cite className="mt-3 block font-medium not-italic text-gray-600">
            — Dr. Jan Duffy, Good To Know REALTOR®
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
