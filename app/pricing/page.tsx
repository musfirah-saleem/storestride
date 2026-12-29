import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing — From $400/Month, Month-to-Month',
  description: 'Simple StoreStride prices: Amazon management from $400/month month-to-month, A+ Content $350 per product page, product video $300. No lock-in, cancel by email, keep all the work.',
  alternates: { canonical: '/pricing' },
};

export default function Pricing() {
  return (
    <section className="section"><div className="container">
      <span className="eyebrow">Pricing</span>
      <h1>Simple prices, no lock-in</h1>
      <p className="lead">Every engagement is scoped to your products, marketplaces and ad spend — and the exact price is agreed on your free audit call, before you commit to anything. Ad spend is paid to Amazon separately.</p>
      <div className="grid" style={{ marginTop: 28 }}>
        <article className="card">
          <p style={{ color: 'var(--orange-dark)', fontSize: '2rem', fontWeight: 800, margin: '0 0 6px' }}>From $400<span style={{ fontSize: '1rem' }}>/month</span></p>
          <h3>Amazon Management</h3>
          <p>PPC campaigns, bids and search terms worked weekly, listing fixes, and one-page monthly reporting. Month-to-month — cancel by email before the next month and keep all the work and files.</p>
        </article>
        <article className="card">
          <p style={{ color: 'var(--orange-dark)', fontSize: '2rem', fontWeight: 800, margin: '0 0 6px' }}>$350</p>
          <h3>A+ Content</h3>
          <p>One product page — design and text included. Brand Story, comparison modules and imagery that answers buyer questions.</p>
          <p><a href="/services/a-plus-content">See A+ Content →</a></p>
        </article>
        <article className="card">
          <p style={{ color: 'var(--orange-dark)', fontSize: '2rem', fontWeight: 800, margin: '0 0 6px' }}>$300</p>
          <h3>Product Video</h3>
          <p>One video for your listing and Sponsored Brand Video ads — the auto-play format shoppers stop for in search results.</p>
          <p><a href="/services/sponsored-brand-video">See Brand Video →</a></p>
        </article>
      </div>
      <div className="card" style={{ marginTop: 28 }}>
        <h3>Growth &amp; Scale packages</h3>
        <p>Larger catalogues and multiple marketplaces are priced on your audit call, based on products, marketplaces and ad spend — no hidden fees, no percentage of your sales.</p>
        <p><a className="btn" href="/contact">Book the Free Audit Call →</a></p>
      </div>
    </div></section>
  );
}
