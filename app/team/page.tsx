import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Team | StoreStride — Amazon PPC Experts',
  description: 'You deal with the founders: Muhammad Moin (CEO & founder, strategy) and Usman Azam (co-founder, PPC and audits). 5.0 from 201 Fiverr reviews.',
  alternates: { canonical: '/team' },
};

const values = [
  { title: 'Ownership', text: 'We own the numbers — revenue, profit, TACOS — not just the tasks.' },
  { title: 'Simplicity', text: 'Plain language, clear plans, no jargon. If you can’t understand it, we haven’t explained it.' },
  { title: 'Clients Come First', text: 'Your margin matters more than our retainer. We say so when a spend doesn’t make sense.' },
  { title: 'Continuous Improvement', text: 'Every account, every week, a little better than last week.' },
  { title: 'Radical Honesty', text: 'When results dip, we tell you why and what we are changing. No hiding behind reports.' },
];

export default function Team() {
  return (
    <>
      <section className="hero-light">
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1>Team of Amazon PPC experts</h1>
          <p className="lead">When you work with StoreStride, you work directly with senior Amazon advertising specialists — not junior account managers.</p>
          <img className="img-card img-card-tall" src="/images/hero-team.jpg" alt="The StoreStride team working together on client campaigns" style={{ marginTop: 20 }} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid grid-2 team-grid">
            <article className="card"><img src="/images/ceo.webp" alt="Muhammad Moin, CEO and founder of StoreStride" style={{ width: 'min(100%, 215px)', height: 'auto', display: 'block', margin: '0 auto 16px', borderRadius: 14, background: 'var(--bg-mint)' }} /><h3>Muhammad Moin</h3><p><b>CEO &amp; Founder — Strategy</b></p><p>Muhammad sets the strategy: he agrees targets with you and answers for your account. 5+ years in Amazon PPC — whether you are launching your first ASIN or doing $200K/month and cutting TACoS to scale.</p><p><b>$754,064 Papa Tools sales in 4 months · 201 Fiverr reviews at 5.0</b></p></article>
            <article className="card"><img src="/images/cofounder.webp" alt="Usman Azam, co-founder and head of strategy at StoreStride" style={{ width: 'min(100%, 215px)', height: 'auto', display: 'block', margin: '0 auto 16px', borderRadius: 14, background: 'var(--bg-mint)' }} /><h3>Usman Azam</h3><p><b>Co-Founder &amp; Head of Strategy — PPC and audits</b></p><p>Usman runs your audit and PPC. “My focus has always been on the numbers that actually matter — not just impressions or clicks, but net margin, TACoS, and real revenue growth.”</p><p><b>$629,353 ad sales at $0.87 a click · 23,875 orders in 12 weeks</b></p></article>
          </div>
          <h2 style={{ marginTop: 48 }}>Our core values</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {values.map((v) => (
              <article className="card" key={v.title}><h3>{v.title}</h3><p>{v.text}</p></article>
            ))}
            <article className="card card-dark"><h3>Want to work with us?</h3><p>Book a free call — we&apos;ll tell you honestly whether we can help.</p><p><a className="btn" href="/contact">Book a Call →</a></p></article>
          </div>
        </div>
      </section>
    </>
  );
}
