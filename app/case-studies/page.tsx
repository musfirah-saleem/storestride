import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Amazon PPC Case Studies',
  description: 'Real StoreStride results from Seller Central and the Ads console: Papa Tools $754,064 in four months, $629,353 ad sales at $0.87 a click, 23,875 orders in 12 weeks.',
  alternates: { canonical: '/case-studies' },
};

const cases = [
  { title: 'Papa Tools — $754,064 in Four Months', body: 'A new Amazon US listing with no sales the prior year. Clean campaign structure, tight bids and weekly search-term work took it to $754,064 in sales and 21,325 units in four months — including $42,690 in ad sales in April 2024 alone at 22.26% ACoS.', stats: '$754,064 sales · 21,325 units · 4 months' },
  { title: '$629,353 Ad Sales at $0.87 a Click', body: 'From a ~$75,000/month baseline, seven months of PPC and listing work produced $629,353 in ad sales on $179,660 spend — 28.55% ACoS, reported on one page every month.', stats: '$629,353 ad sales · 28.55% ACoS · 7 months' },
  { title: '$411,166 in Five Months, 26.66% ACoS', body: 'May to September 2026: 3,370 orders and $411,166 in ad sales on $109,612 spend. Keyword isolation pushed organic rank while budget shifted to what converts.', stats: '$411,166 ad sales · 3,370 orders · 5 months' },
  { title: '23,875 Orders From Ads in 12 Weeks', body: 'August to October 2026, from a ~$5,000/day baseline: 23,875 orders and $463,056 in ad sales on $176,668 spend at 38.15% ACoS.', stats: '23,875 orders · $463,056 ad sales · 12 weeks' },
  { title: 'New Listing — 209 Orders in Five Weeks', body: 'Launch campaigns, main-image testing and search-term cleanup from day one: 209 orders and $7,973 in ad sales at 31.17% ACoS.', stats: '209 orders · 31.17% ACoS · new listing' },
  { title: 'Portfolio — Listing, A+ & Storefront Work', body: 'Azure Biogenics 10-product line (SEO, images, A+ Content, Brand Story), Wellness Simplified full A+ and store, SAVVYDIVAH launched A-to-Z, WristCoaches 9 listing images, Qlear 7 images, Bee Ulmo storefront, SmartiLiving main-image A/B test (153 vs 122 units). 48 image sets across 12+ brands.', stats: '48 image sets · 12+ brands · A+ & storefronts' },
];

export default function CaseStudies() {
  return (
    <section className="section"><div className="container">
      <span className="eyebrow">Proof of Results</span>
      <h1>Real Brands. Real Numbers.</h1>
      <p className="lead">Straight from Seller Central and the Ads console. Ad sales, not profit — and past results do not guarantee yours.</p>
      <div className="grid grid-2" style={{ marginTop: 28 }}>
        {cases.map((c) => (<article className="card" key={c.title}><h3>{c.title}</h3><p>{c.body}</p><p><b>{c.stats}</b></p></article>))}
      </div>
      <p style={{ marginTop: 28 }}><a className="btn" href="/contact">Book a Free Audit →</a></p>
    </div></section>
  );
}
