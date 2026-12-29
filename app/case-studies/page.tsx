import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Studies & Portfolio — Real Ad Account Results',
  description: 'Real StoreStride results from Seller Central and the Ads console: Papa Tools $754,064 in four months, $629,353 ad sales at $0.87 a click, 23,875 orders in 12 weeks — plus listing, A+ and storefront portfolio work.',
  alternates: { canonical: '/case-studies' },
};

const cases = [
  { title: 'Papa Tools — $754,064 in Four Months', body: 'A new Amazon US listing with no sales the prior year. Clean campaign structure, tight bids and weekly search-term work took it to $754,064.41 in sales and 21,325 units in four months — including $42,690 in ad sales in April 2024 alone at 22.26% ACoS on $9,501 spend.', stats: '$754,064 sales · 21,325 units · 4 months' },
  { title: '$629,353 Ad Sales at $0.87 a Click', body: 'From a ~$75,000/month baseline, seven months of PPC and listing work produced $629,353 in ad sales on $179,660 spend — 28.55% ACoS at an average $0.87 per click, reported on one page every month.', stats: '$629,353 ad sales · 28.55% ACoS · 7 months' },
  { title: '$411,166 in Five Months, 26.66% ACoS', body: 'May to September 2026: 3,370 orders and $411,166 in ad sales on $109,612 spend. Keyword isolation pushed organic rank while budget shifted to the searches that convert.', stats: '$411,166 ad sales · 3,370 orders · 5 months' },
  { title: '23,875 Orders From Ads in 12 Weeks', body: 'August to October 2026, from a ~$5,000/day ad-sales baseline: 23,875 orders and $463,056 in ad sales on $176,668 spend at 38.15% ACoS.', stats: '23,875 orders · $463,056 ad sales · 12 weeks' },
  { title: 'New Listing — 209 Orders in Five Weeks', body: 'Launch campaigns, main-image testing and search-term cleanup from day one: 209 orders and $7,973 in ad sales on $2,486 spend at 31.17% ACoS.', stats: '209 orders · 31.17% ACoS · new listing' },
  { title: '$102,281 in Ten Months From Zero', body: 'No sales in the same 30 days the prior year; January to October 2026 closed at $102,281 in ordered product sales across 7,118 units.', stats: '$102,281 sales · 7,118 units · Jan–Oct 2026' },
  { title: 'Amazon.ae Launch — 2 to 438 Units a Month', body: 'A full launch on Amazon.ae grew from 2 units a month to 438 — 29,425 dirhams in 30 days.', stats: '2 → 438 units/mo · 29,425 AED in 30 days' },
];

const portfolio = [
  { title: 'Azure Biogenics — 10-Product Line', body: 'Listing SEO and optimization, image design, A+ Content and Brand Story across a full 10-product catalogue.' },
  { title: 'Wellness Simplified — Full A+ & Store', body: 'Complete listing optimization, Amazon Storefront and multi-page A+ Content designed from scratch for a journal and notebook brand.' },
  { title: 'SAVVYDIVAH — Launched A-to-Z', body: 'Brand registered, listings built from scratch, stock sent to Amazon FBA, plus full A+ Content and graphics — a complete private-label launch.' },
  { title: 'WristCoaches & Qlear — Listing Images', body: '9-image listing set for WristCoaches and 7 images for Qlear mouth tape, designed to answer buyer questions at a glance.' },
  { title: 'Fraction One & Bee Ulmo — A+ and Storefronts', body: 'A+ Content for Fraction One and storefronts for Bee Ulmo honey and Wellness Simplified notebooks.' },
  { title: 'SmartiLiving — Main Image A/B Test', body: 'Tested main images head to head: the winner sold 153 units against 122 for the original — then we rolled it out.' },
];

export default function CaseStudies() {
  return (
    <section className="section"><div className="container">
      <span className="eyebrow">Results · Case Studies</span>
      <h1>Real accounts. Real numbers.</h1>
      <p className="lead">Straight from Seller Central and the Ads console. Ad sales, not profit — and past results do not guarantee yours.</p>
      <div className="grid" style={{ marginTop: 28, gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        {cases.map((c) => (<article className="card" key={c.title}><h3>{c.title}</h3><p>{c.body}</p><p style={{ marginTop: 'auto' }}><b>{c.stats}</b></p></article>))}
      </div>
      <span className="eyebrow" style={{ marginTop: 48, display: 'inline-block' }}>Results · Portfolio</span>
      <h2>Design and listing work for Amazon brands</h2>
      <p className="lead">Listing images, A+ Content, brand stories and storefronts for 12+ brands — 48 image sets designed.</p>
      <div className="grid" style={{ marginTop: 24, gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        {portfolio.map((c) => (<article className="card" key={c.title}><h3>{c.title}</h3><p>{c.body}</p></article>))}
      </div>
      <p style={{ marginTop: 28 }}><a className="btn" href="/contact">Get My Free Audit →</a></p>
    </div></section>
  );
}
