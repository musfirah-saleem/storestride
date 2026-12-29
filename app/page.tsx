import type { Metadata } from 'next';
import AuditForm from '@/components/AuditForm';
import Counter from '@/components/Counter';
import Calculators from '@/components/Calculators';
import Icon from '@/components/Icons';
import CaseCarousel from '@/components/CaseCarousel';
import ProfitSimulator from '@/components/ProfitSimulator';

// Homepage content = StoreStride's real content: real ad-account results,
// real Fiverr reviews, the founders, real pricing. Colours unchanged.
export const metadata: Metadata = {
  title: { absolute: 'StoreStride — Amazon Listing & PPC Agency for Private-Label Brands' },
  description:
    'Your Amazon listing and ads are leaking sales — StoreStride finds where. Amazon PPC, listing optimisation, A+ Content and storefront design for private-label brands. 5.0 from 201 Fiverr reviews. Free 30-minute audit — bring your ASIN.',
  alternates: { canonical: '/' },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What happens in the free audit?', acceptedAnswer: { '@type': 'Answer', text: 'A free 30-minute call with Usman. We check your main image, listing and campaigns, explain where sales are leaking and the order to fix them — free even if you never hire us.' } },
    { '@type': 'Question', name: 'Do I have to share my password?', acceptedAnswer: { '@type': 'Answer', text: 'Never. We work through view-only Seller Central and Ads console access, which you can remove at any time.' } },
    { '@type': 'Question', name: 'How much does StoreStride cost?', acceptedAnswer: { '@type': 'Answer', text: 'Amazon management starts from $400/month, month-to-month. A+ Content is $350 per product page and a product video is $300. Ad spend is paid to Amazon separately.' } },
    { '@type': 'Question', name: 'Is there a contract?', acceptedAnswer: { '@type': 'Answer', text: 'No long-term contract. Cancel by email before the next month and keep all the work and files.' } },
    { '@type': 'Question', name: 'Which marketplaces do you manage?', acceptedAnswer: { '@type': 'Answer', text: 'Amazon.com first, and also the UK and Europe — the same team on every marketplace.' } },
  ],
};

const brands = ['Papa Tools', 'Azure Biogenics', 'Wellness Simplified', 'Fraction One', 'Pro Sports Plans', 'Benson', 'Joua', 'Bee Ulmo', 'Qlear', 'Trotulin', 'Parisian Pet', 'SmartiLiving', 'S1CK ONE', 'SAVVYDIVAH', 'Litnest', 'BOLIZ', 'Panic Zones', 'Desk and Doodle', 'BHRAMA', 'Collective Comforts'];

const results = [
  { metric: '$42,690', label: 'Ad sales in one month — Papa Tools, Amazon US, Apr 2024', detail: 'New listing, no sales the prior year. Spend $9,501 · ACoS 22.26%' },
  { metric: '$629,353', label: 'Ad sales in seven months — Feb to Aug 2026', detail: 'From ~$75,000/month baseline. Spend $179,660 · ACoS 28.55% · $0.87 a click' },
  { metric: '$411,166', label: 'Ad sales in five months — May to Sep 2026', detail: '3,370 orders. Spend $109,612 · ACoS 26.66%' },
  { metric: '23,875', label: 'Orders from ads in 12 weeks — Aug to Oct 2026', detail: '$463,056 in ad sales. Spend $176,668 · ACoS 38.15%' },
  { metric: '209 orders', label: 'New listing launch — Sep to Oct 2026', detail: '$7,973 in ad sales. Spend $2,486 · ACoS 31.17%' },
  { metric: '$102,281', label: 'Sales Jan–Oct 2026 — 7,118 units ordered', detail: 'No sales in the same 30 days the prior year.' },
];

const leaks = [
  { icon: 'search', title: 'Wasted search terms', text: 'Your ads pay for clicks from shoppers looking for a different product. That spend never had a chance to convert.' },
  { icon: 'doc', title: 'A weak listing', text: 'Images and text that do not answer the buyer’s questions send ready-to-buy shoppers to your competitors.' },
  { icon: 'folder', title: 'Poor campaign structure', text: 'Good and bad keywords share one budget, so the winners starve while the losers keep spending.' },
];

const homeServices = [
  { icon: 'target', slug: 'amazon-ppc-management', title: 'Amazon PPC', text: 'Campaigns, bids and search terms worked every week — Sponsored Products built around profit, not clicks.' },
  { icon: 'video', slug: 'sponsored-brand-video', title: 'Sponsored Brands & Video', text: 'Auto-play video and brand ads in search results — one of Amazon’s highest click-through formats.' },
  { icon: 'tv', slug: 'amazon-dsp', title: 'Amazon DSP', text: 'Retarget the shoppers who viewed your product and left, on and off Amazon.' },
  { icon: 'doc', slug: 'listing-optimization', title: 'Listing Optimization', text: 'Titles, bullets and images written to rank higher and turn browsers into buyers.' },
  { icon: 'chart', slug: 'a-plus-content', title: 'A+ Content', text: 'Design and text for your product page that answers questions and lifts conversion — $350 per page.' },
  { icon: 'store', slug: 'storefront-design', title: 'Storefront Design', text: 'An Amazon Brand Store that looks like your brand and sells like your best listing.' },
];

const proof = [
  { metric: '$754,064', label: 'Papa Tools sales in four months — 21,325 units from a standing start' },
  { metric: '$0.87', label: 'Average cost per click across seven months of ad sales' },
  { metric: '23,875', label: 'Orders from ads in 12 weeks on one account' },
  { metric: '26.66%', label: 'ACoS on $411,166 of ad sales in five months' },
  { metric: '9 images', label: 'Full listing image set designed for WristCoaches' },
  { metric: '7 images', label: 'Listing images for Qlear mouth tape' },
  { metric: '10 products', label: 'Azure Biogenics — listing SEO, images, A+ Content and Brand Story' },
  { metric: '153 vs 122', label: 'SmartiLiving A/B test — units sold, winning main image vs original' },
  { metric: '2 → 438', label: 'Units a month on an Amazon.ae launch — 29,425 dirhams in 30 days' },
];

const reviews = [
  { text: 'Understood my PPC goals and optimised keywords and bids into a much better campaign structure. Results beat my expectations — I recommend them.', name: 'rosa_liu', meta: 'Panama · Amazon PPC · Fiverr, Dec 2026' },
  { text: 'Adding many products to Seller Central freed us up for other work. Excellent service, highly recommended.', name: 'discgolf001', meta: 'United States · Seller Central · Fiverr, May 2026' },
  { text: 'Moin and the team are knowledgeable, responsive and consistent, with clear updates and a genuine interest in our growth. Highly recommend.', name: 'grizmann145', meta: 'United Kingdom · Listings & PPC · Fiverr, Apr 2026' },
  { text: 'Young and competent team. We entrusted them with our Amazon brand development from first product launch in Italy. One full year of successful collaboration — remarkable.', name: 'Marco', meta: 'Italian Amazon Brand' },
  { text: 'I was struggling with my Amazon account and Moin was extremely supportive and went beyond my expectation. Very professional and committed.', name: 'Alia', meta: 'Amazon Seller · UAE' },
  { text: 'Muhammad Moin was very patient and helpful right from the beginning. He delivered what he promised. Can’t wait for the next stage.', name: 'Laimon', meta: 'Amazon Seller · United States' },
];

const faqs = [
  { q: 'What happens in the free audit?', a: 'A free 30-minute call with Usman. We check your main image, your listing and your campaigns, explain where sales are leaking and the order to fix them. It is free even if you never hire us — bring your ASIN.' },
  { q: 'Do I have to share my password?', a: 'Never. We work through view-only Seller Central and Ads console access, and you can remove that access at any time.' },
  { q: 'What does it cost after the audit?', a: 'Amazon management starts from $400/month, month-to-month. A+ Content is $350 per product page and a product video is $300. Your ad spend is paid to Amazon separately. The exact price is agreed on the call, based on your products and marketplaces.' },
  { q: 'Is there a contract?', a: 'No long-term contract. Cancel by email before the next month starts, and you keep all the work and files.' },
  { q: 'Do you guarantee results?', a: 'No agency honestly can. We agree targets with you at the start and report against them every month. Past results are real, but they are not a promise of yours.' },
  { q: 'How does reporting work?', a: 'One page every month: spend, sales and ACoS, what changed and what is next. Behind it, weekly bid and search-term work on your campaigns.' },
  { q: 'How fast will I see changes?', a: 'The first fixes land in the first two weeks. Search-term cleanup shows fastest; listing changes need a few weeks of data to judge fairly.' },
  { q: 'Do you work with new products?', a: 'Yes — launch plan, listing images and first campaigns. And if a product is not ready to advertise yet, we will tell you before you spend.' },
  { q: 'Which marketplaces do you manage?', a: 'Amazon.com first. We also manage the UK and Europe, with the same team on every marketplace.' },
  { q: 'Who will I actually deal with?', a: 'The founders. Muhammad sets the strategy and agrees targets with you; Usman runs your audit and PPC. Their team does the design and campaign work — no junior handoffs.' },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Hero — real offer, real numbers, real founders */}
      <section className="hero-light">
        <div className="container hero-grid">
          <div className="fade-up">
            <span className="eyebrow">For Private-Label Brands on Amazon</span>
            <h1>Your Amazon listing and ads are <span className="grad-text">leaking sales</span> — we find where</h1>
            <p className="lead">StoreStride turns more of your Amazon clicks into sales with PPC, listing optimisation and design under one roof. Start with a free 30-minute audit — bring your ASIN.</p>
            <p><a className="btn btn-pulse" href="/contact">Get My Free Audit →</a>{' '}<a className="btn btn-navy" href="/case-studies">See Real Results</a></p>
            <p style={{ fontWeight: 700 }}>★★★★★ 5.0 from 201 reviews on Fiverr</p>
            <div className="hero-stats">
              <div className="stat"><b style={{ color: 'var(--orange-dark)' }}>$<Counter to={754} suffix="K" /></b><span style={{ color: 'var(--muted)' }}>Papa Tools sales, 4 months</span></div>
              <div className="stat"><b style={{ color: 'var(--orange-dark)' }}>$<Counter to={629} suffix="K" /></b><span style={{ color: 'var(--muted)' }}>Ad sales at $0.87 a click</span></div>
              <div className="stat"><b style={{ color: 'var(--orange-dark)' }}><Counter to={23875} /></b><span style={{ color: 'var(--muted)' }}>Orders from ads, 12 weeks</span></div>
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 22, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <img src="/images/ceo.webp" alt="Muhammad Moin, CEO and founder of StoreStride" style={{ width: 46, height: 46, objectFit: 'cover', borderRadius: '50%' }} />
                <span><b>Muhammad Moin</b><br /><small>CEO &amp; founder — sets your strategy. 5+ years in Amazon PPC.</small></span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <img src="/images/cofounder.webp" alt="Usman Azam, co-founder of StoreStride" style={{ width: 46, height: 46, objectFit: 'cover', borderRadius: '50%' }} />
                <span><b>Usman Azam</b><br /><small>Co-founder — leads PPC and your audit.</small></span>
              </div>
            </div>
          </div>
          <div className="hero-visual fade-up-2">
            <div className="hero-shape" />
            <div className="hero-photo">
              <img src="/images/hero-team.jpg" alt="The StoreStride team working on Amazon ad campaigns" />
              <div className="hero-photo-caption">
                <p className="big">$754,064 in 4 months</p>
                <p>Papa Tools, Amazon US — 21,325 units from a standing start</p>
              </div>
            </div>
            <div className="float-card fc-1">★★★★★ Excellent<small>5.0 from 201 Fiverr reviews</small></div>
            <div className="float-card fc-2">✓ UK-registered company<small>StoreStride Limited</small></div>
            <div className="float-card fc-3"><Icon name="chart" size={17} /> $629,353 ad sales<small>At $0.87 a click</small></div>
          </div>
        </div>
      </section>

      {/* Brands worked with */}
      <div className="marquee" aria-label="Brands StoreStride has worked with">
        <div className="marquee-track">
          {[...brands, ...brands].map((b, i) => <span key={i}>{b}</span>)}
        </div>
      </div>

      {/* Results from real ad accounts */}
      <section className="section reveal" id="results" aria-labelledby="results-h">
        <div className="container">
          <span className="eyebrow">Results From Real Ad Accounts</span>
          <h2 id="results-h">Numbers straight from Seller Central and the Ads console</h2>
          <p className="lead">Ad sales, not profit — and past results do not guarantee yours. This is what the accounts actually did.</p>
          <div className="grid" style={{ marginTop: 24 }}>
            {results.map((r) => (
              <article className="card" key={r.metric + r.label}>
                <p style={{ color: 'var(--orange-dark)', fontSize: '2rem', fontWeight: 800, margin: '0 0 6px' }}>{r.metric}</p>
                <h3>{r.label}</h3>
                <p>{r.detail}</p>
                <p style={{ marginTop: 'auto' }}><a href="/case-studies">Read the case →</a></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Case carousel */}
      <section className="section section-soft reveal" aria-labelledby="clients">
        <div className="container">
          <span className="eyebrow">Meet Our Clients</span>
          <h2 id="clients">Real accounts, real growth</h2>
          <div style={{ marginTop: 24 }}><CaseCarousel /></div>
        </div>
      </section>

      {/* Where the money leaks */}
      <section className="section reveal" aria-labelledby="leaks">
        <div className="container">
          <span className="eyebrow">The Problem</span>
          <h2 id="leaks">Where your money leaks</h2>
          <div className="grid" style={{ marginTop: 24 }}>
            {leaks.map((l) => (
              <article className="card" key={l.title}>
                <Icon name={l.icon} size={30} />
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services — the real list */}
      <section className="section section-soft reveal" id="services" aria-labelledby="services-h">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h2 id="services-h">What we fix</h2>
          <p className="lead">Listing and ads together, one team — because a great ad sending traffic to a weak listing still leaks.</p>
          <div className="grid" style={{ marginTop: 24 }}>
            {homeServices.map((s) => (
              <article className="card" key={s.slug}>
                <Icon name={s.icon} size={30} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p style={{ marginTop: 'auto' }}><a href={`/services/${s.slug}`}>Learn more →</a></p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 20 }}><a className="btn btn-navy" href="/services">All Services →</a></p>
        </div>
      </section>

      {/* Proof — see the work */}
      <section className="section reveal" id="portfolio" aria-labelledby="proof">
        <div className="container">
          <span className="eyebrow">Proof</span>
          <h2 id="proof">See the work</h2>
          <p className="lead">Ads, listing images, A+ Content, storefronts and A/B tests for 12+ brands — 48 image sets designed so far.</p>
          <div className="grid" style={{ marginTop: 24 }}>
            {proof.map((p) => (
              <article className="card" key={p.metric + p.label}>
                <p style={{ color: 'var(--orange-dark)', fontSize: '1.7rem', fontWeight: 800, margin: '0 0 6px' }}>{p.metric}</p>
                <p>{p.label}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 20 }}><a className="btn btn-navy" href="/case-studies">Full Portfolio &amp; Case Studies →</a></p>
        </div>
      </section>

      {/* Process — four steps */}
      <section className="section section-soft reveal" id="process" aria-labelledby="process-h">
        <div className="container">
          <span className="eyebrow">How It Works</span>
          <h2 id="process-h">Four steps, no guesswork</h2>
          <div className="steps" style={{ marginTop: 24, gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))' }}>
            <div className="step"><h3>Audit the leaks</h3><p>We map your account — wasted spend, placement inefficiency, keyword gaps and catalogue blind spots. No charge, no fluff.</p></div>
            <div className="step"><h3>Agree targets</h3><p>You approve the numbers before we start: ACoS, spend and sales targets we report against every month.</p></div>
            <div className="step"><h3>Rebuild the structure</h3><p>Single-ASIN campaigns, match-type segmentation and negative keyword foundations. Control first, then scale.</p></div>
            <div className="step"><h3>Weekly optimization</h3><p>Bids, search terms and placements worked every week. Spend scales only when the data proves it.</p></div>
          </div>
        </div>
      </section>

      {/* Reporting */}
      <section className="section reveal" aria-labelledby="reporting">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Reporting</span>
            <h2 id="reporting">One page tells you everything</h2>
            <p className="lead">Every month: spend, sales and ACoS on one page — what changed, what is next. No vanity metrics, no 40-page decks.</p>
            <p><a className="btn" href="/contact">Get My Free Audit →</a></p>
          </div>
          <div className="card">
            <img className="img-card" src="/images/analytics.jpg" alt="Amazon advertising performance report with spend, sales and ACoS" />
            <p className="quote">$629,353 ad sales · $179,660 spend · 28.55% ACoS · $0.87 average click</p>
            <p>One real account, Feb 1 – Aug 31 2026. Ad sales, not profit.</p>
          </div>
        </div>
      </section>

      {/* Profit simulator */}
      <section className="section section-soft reveal" aria-labelledby="simulator">
        <div className="container">
          <span className="eyebrow">Try It Yourself — 30 Seconds</span>
          <h2 id="simulator">See what better ACoS is worth to you</h2>
          <p className="lead">Move the sliders — this is the same maths we run on every free audit.</p>
          <div style={{ marginTop: 24 }}><ProfitSimulator /></div>
        </div>
      </section>

      {/* Compare */}
      <section className="section reveal" aria-labelledby="compare">
        <div className="container">
          <span className="eyebrow">Compare</span>
          <h2 id="compare">StoreStride vs freelancer vs in-house</h2>
          <div style={{ overflowX: 'auto', marginTop: 24 }}>
            <table className="compare">
              <thead><tr><th></th><th>StoreStride</th><th>Freelancer</th><th>In-house</th></tr></thead>
              <tbody>
                <tr><td>Skills</td><td className="tick">✓ PPC + listings + design, one team</td><td>Usually one skill</td><td>Depends who you hire</td></tr>
                <tr><td>Cover</td><td className="tick">✓ Two founders + team</td><td>Stops when they are away</td><td>Slows on holidays</td></tr>
                <tr><td>Cost</td><td className="tick">✓ From $400/month</td><td>Hourly or per project</td><td>Salary, tax, software</td></tr>
                <tr><td>Commitment</td><td className="tick">✓ Month-to-month</td><td>Varies</td><td>Employment contract</td></tr>
                <tr><td>Best when</td><td className="tick">✓ Listing + ads together</td><td>One single task</td><td>You need a full-time person</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Founders — real photos, real roles */}
      <section className="section section-soft reveal" id="about" aria-labelledby="founders">
        <div className="container">
          <span className="eyebrow">About</span>
          <h2 id="founders">You deal with the founders</h2>
          <p className="lead">Most sellers we speak to tried running ads themselves, burned through budget, maybe hired a big agency that assigned a junior account manager and disappeared. That is exactly why we built StoreStride — a small, senior-led team where you work directly with us.</p>
          <div className="grid" style={{ marginTop: 24, gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
            <article className="card">
              <img className="img-card" src="/images/ceo.webp" alt="Muhammad Moin, CEO and founder of StoreStride" style={{ height: 340, objectFit: 'cover', objectPosition: 'top' }} />
              <h3>Muhammad sets the strategy</h3>
              <p><b>Muhammad Moin</b> · CEO &amp; Founder — Strategy</p>
              <p>5+ years in Amazon PPC. Muhammad agrees targets with you and answers for your account. Whether you are launching your first ASIN or doing $200K/month and cutting TACoS, he owns the plan.</p>
            </article>
            <article className="card">
              <img className="img-card" src="/images/cofounder.webp" alt="Usman Azam, co-founder and head of strategy at StoreStride" style={{ height: 340, objectFit: 'cover', objectPosition: 'top' }} />
              <h3>Usman runs the audit and PPC</h3>
              <p><b>Usman Azam</b> · Co-Founder &amp; Head of Strategy — PPC and audits</p>
              <p>Usman finds the leaks. His focus is the numbers that matter — net margin, TACoS and real revenue growth — and every bidding decision is rooted in account data he has personally checked.</p>
            </article>
          </div>
          <p style={{ marginTop: 20 }}><a className="btn btn-navy" href="/team">Read Their Story →</a></p>
        </div>
      </section>

      {/* Pricing — simple, real prices */}
      <section className="section reveal" id="pricing" aria-labelledby="pricing-h">
        <div className="container">
          <span className="eyebrow">Pricing</span>
          <h2 id="pricing-h">Simple prices, no lock-in</h2>
          <div className="grid" style={{ marginTop: 24 }}>
            <article className="card">
              <p style={{ color: 'var(--orange-dark)', fontSize: '2rem', fontWeight: 800, margin: '0 0 6px' }}>From $400<span style={{ fontSize: '1rem' }}>/month</span></p>
              <h3>Amazon Management</h3>
              <p>PPC, listings and reporting, month-to-month. Cancel by email before the next month — keep all the work.</p>
              <p style={{ marginTop: 'auto' }}><a href="/pricing">Find your package →</a></p>
            </article>
            <article className="card">
              <p style={{ color: 'var(--orange-dark)', fontSize: '2rem', fontWeight: 800, margin: '0 0 6px' }}>$350</p>
              <h3>A+ Content</h3>
              <p>One product page, design and text included — built to answer buyer questions and lift conversion.</p>
              <p style={{ marginTop: 'auto' }}><a href="/services/a-plus-content">See A+ Content →</a></p>
            </article>
            <article className="card">
              <p style={{ color: 'var(--orange-dark)', fontSize: '2rem', fontWeight: 800, margin: '0 0 6px' }}>$300</p>
              <h3>Product Video</h3>
              <p>One video for your listing and Sponsored Brand Video ads — the format shoppers actually stop for.</p>
              <p style={{ marginTop: 'auto' }}><a href="/services/sponsored-brand-video">See Brand Video →</a></p>
            </article>
          </div>
        </div>
      </section>

      {/* Reviews — real clients */}
      <section className="section section-soft reveal" id="reviews" aria-labelledby="reviews-h">
        <div className="container">
          <span className="eyebrow">Reviews</span>
          <h2 id="reviews-h">What clients say — ★★★★★ 5.0 from 201 Fiverr reviews</h2>
          <div className="grid" style={{ marginTop: 24 }}>
            {reviews.map((r) => (
              <article className="card" key={r.name}>
                <p style={{ color: 'var(--orange-dark)', fontWeight: 800, margin: '0 0 8px' }}>★★★★★</p>
                <p>“{r.text}”</p>
                <p style={{ marginTop: 'auto' }}><b>{r.name}</b><br /><small>{r.meta}</small></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Free tools / resources */}
      <section className="section reveal" id="tools" aria-labelledby="tools-h">
        <div className="container">
          <span className="eyebrow">Free Resources</span>
          <h2 id="tools-h">Free calculators and the PPC audit guide</h2>
          <p className="lead">140+ expert guides published, plus the 11-page audit checklist we use on real accounts: 10 core formulas, ACoS benchmarks for 15 categories, 160+ action checkboxes.</p>
          <div style={{ marginTop: 24 }}><Calculators /></div>
          <p style={{ marginTop: 20 }}><a className="btn btn-navy" href="/checklist">Get the Free Audit Guide →</a>{' '}<a className="btn" href="/blog">Read the Guides</a></p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-soft faq reveal" aria-labelledby="faq">
        <div className="container">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq">Your questions</h2>
          <div style={{ marginTop: 20 }}>
            {faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* Free audit */}
      <section className="section reveal" aria-labelledby="audit">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Your Free Audit</span>
            <h2 id="audit">Three fixes, in order — free</h2>
            <p className="lead">Tell us about your account and we will review your main image, listing and campaigns with you, then give you the three fixes that matter most, in the order to do them.</p>
            <div className="steps" style={{ gridTemplateColumns: '1fr', marginTop: 20 }}>
              <div className="step"><h3>Answer a few questions</h3><p>Your sales, budget and goals — about a minute. Suspended account? Use a normal month.</p></div>
              <div className="step"><h3>Pick a time</h3><p>Choose a slot in your time zone for the 30-minute call.</p></div>
              <div className="step"><h3>Usman reviews your account with you</h3><p>View-only access, never your password. Three fixes in order, and a price only if it is a fit.</p></div>
            </div>
          </div>
          <AuditForm />
        </div>
      </section>
    </>
  );
}
