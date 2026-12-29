import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing — From $400/Month, Month-to-Month',
  description: 'Simple StoreStride prices: Amazon management from $400/month month-to-month, A+ Content $350 per product page, product video $300. No lock-in.',
  alternates: { canonical: '/pricing' },
};

export default function Pricing() {
  return (
    <section className="section"><div className="container">
      <span className="eyebrow">Pricing</span>
      <h1>Simple Prices — No Hidden Fees, No Lock-In</h1>
      <p className="lead">Exact price is agreed on your free audit call, based on your products, marketplaces and ad spend. Ad spend is paid to Amazon separately.</p>
      <div className="grid grid-3" style={{ marginTop: 28 }}>
        <article className="card"><h3>Amazon Management</h3><p>PPC campaigns, bids and search terms worked weekly, listing fixes, one-page monthly reporting. Month-to-month — cancel by email, keep all the work.</p><p><b>From $400/month</b></p></article>
        <article className="card"><h3>A+ Content</h3><p>One product page, design and text included — Brand Story and comparison modules that answer buyer questions.</p><p><b>$350 per product page</b></p></article>
        <article className="card"><h3>Product Video</h3><p>One video for your listing and Sponsored Brand Video ads — the auto-play format shoppers stop for.</p><p><b>$300 per video</b></p></article>
      </div>
      <p style={{ marginTop: 24 }}>Growth and Scale packages for larger catalogues and multiple marketplaces are priced on your audit call — no percentage of your sales, no hidden fees.</p>
      <p><a className="btn" href="/contact">Book Free Audit Call →</a></p>
    </div></section>
  );
}
