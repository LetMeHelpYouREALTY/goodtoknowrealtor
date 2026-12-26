'use client';

import Link from 'next/link';

/**
 * Las Vegas valley market snapshot — valley-wide figures only.
 * Source: Las Vegas REALTORS®, November 2026 statistics (released 2026-12-08):
 * https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Article.pdf
 */

const STATS = [
  { value: '$476K', label: 'Median Single-Family Price', sub: 'Down 2.7% from a year ago' },
  { value: '69.2%', label: 'Homes Sold Within 60 Days', sub: '59.8% of condos and townhomes' },
  { value: '7,753', label: 'Single-Family Homes for Sale', sub: 'Up 10.2% from a year ago' },
  { value: 'Nearly 7', label: 'Months of Supply', sub: 'Five months a year ago' },
];

export function MarketSnapshotSection() {
  return (
    <section className="py-14 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Las Vegas Valley Market, November 2026
          </h2>
          <p className="text-gray-600">
            Las Vegas valley, November 2026 · Source: Las Vegas REALTORS®
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-2xl lg:text-3xl font-bold text-amber-600">{stat.value}</div>
              <div className="text-sm font-medium text-gray-700 mt-1">{stat.label}</div>
              {stat.sub && <div className="text-xs text-gray-500 mt-0.5">{stat.sub}</div>}
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/market-insights"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
          >
            View Full Market Report
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
