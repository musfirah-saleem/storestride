import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — Meet the Founders',
  description: 'You deal with the founders: Muhammad Moin (CEO & founder, strategy) and Usman Azam (co-founder, PPC and audits). A small, senior-led Amazon listing and PPC team — 5.0 from 201 Fiverr reviews.',
  alternates: { canonical: '/team' },
};

export default function Team() {
  return (
    <>
      <section className="hero-light">
        <div className="container">
          <span className="eyebrow">About StoreStride</span>
          <h1>You deal with the founders</h1>
          <p className="lead">Most Amazon sellers we speak to have the same story — they tried running ads themselves, burned through budget, maybe hired a big agency that assigned them a junior account manager and disappeared. That is exactly why we built StoreStride: a small, senior-led team. When you work with us, you work directly with us and our specialists — every campaign treated like our own money is on the line.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
            <article className="card">
              <img className="img-card" src="/images/ceo.webp" alt="Muhammad Moin, CEO and founder of StoreStride" style={{ height: 380, objectFit: 'cover', objectPosition: 'top' }} />
              <h2>Muhammad sets the strategy</h2>
              <p><b>Muhammad Moin</b> · CEO &amp; Founder — Strategy</p>
              <p>5+ years in Amazon PPC. Muhammad agrees targets with you and answers for your account — whether you are launching your first ASIN or doing $200K/month and cutting TACoS to scale.</p>
              <p><b>$754,064 Papa Tools sales in 4 months · 201 Fiverr reviews at 5.0</b></p>
            </article>
            <article className="card">
              <img className="img-card" src="/images/cofounder.webp" alt="Usman Azam, co-founder and head of strategy at StoreStride" style={{ height: 380, objectFit: 'cover', objectPosition: 'top' }} />
              <h2>Usman runs the audit and PPC</h2>
              <p><b>Usman Azam</b> · Co-Founder &amp; Head of Strategy — PPC and audits</p>
              <p>“My focus has always been on the numbers that actually matter — not just impressions or clicks, but net margin, TACoS, and real revenue growth. Every bidding decision is rooted in account data I have personally checked.”</p>
              <p><b>$629,353 ad sales at $0.87 a click · 23,875 orders in 12 weeks</b></p>
            </article>
          </div>
          <div className="card card-dark" style={{ marginTop: 32 }}>
            <h3>Want us to look at your account?</h3>
            <p>Book the free 30-minute audit — bring your ASIN. Three fixes, in order, free even if you never hire us.</p>
            <p><a className="btn" href="/contact">Get My Free Audit →</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
