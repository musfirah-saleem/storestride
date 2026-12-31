import type { Metadata } from 'next';
import AuditForm from '@/components/AuditForm';
import Counter from '@/components/Counter';
import Icon from '@/components/Icons';
import CaseCarousel from '@/components/CaseCarousel';
import ProfitSimulator from '@/components/ProfitSimulator';

// Homepage rebuilt Pathfinder-style: light hero, floating cards, carousel,
// survey, lead magnet, blog + podcast bands — same StoreStride content.
export const metadata: Metadata = {
  title: { absolute: 'Full-Service Amazon Marketing Agency | StoreStride' },
  description:
    'StoreStride is an Amazon listing and PPC agency for private-label brands: Amazon PPC, Sponsored Brands and video, DSP, listing optimisation, A+ Content and storefront design. 5.0 from 201 Fiverr reviews. Free 30-minute audit — bring your ASIN.',
  alternates: { canonical: '/' },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is StoreStride?', acceptedAnswer: { '@type': 'Answer', text: 'StoreStride is a full-service Amazon agency. Specialists run your whole Amazon account end to end: PPC, DSP, listing optimisation, SEO, brand management and full account management, with targets set on revenue and profit.' } },
    { '@type': 'Question', name: 'What does a full-service Amazon agency do?', acceptedAnswer: { '@type': 'Answer', text: 'We run your whole Amazon channel: advertising (Sponsored Products, Brands, Display and DSP), listings and SEO, A+ Content, catalog, inventory and brand protection, with our team accountable for revenue and profit.' } },
    { '@type': 'Question', name: 'Is StoreStride an Amazon PPC agency?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. PPC is the core of our full-service work. You can hire us for PPC only or for full Amazon account management. Plans are custom-quoted, and onboarding starts with a free audit.' } },
    { '@type': 'Question', name: 'How much does StoreStride cost?', acceptedAnswer: { '@type': 'Answer', text: 'Amazon management starts from $400/month, month-to-month. A+ Content is $350 per product page and a product video is $300. Ad spend is paid to Amazon separately, and the exact price is agreed on your free audit call.' } },
    { '@type': 'Question', name: 'Is there a contract?', acceptedAnswer: { '@type': 'Answer', text: 'No. There is no long-term lock-in. If it is not working, you are free to walk.' } },
    { '@type': 'Question', name: 'Which brands do you work with?', acceptedAnswer: { '@type': 'Answer', text: 'Private-label brands on Amazon.com first, and also the UK and Europe — from new launches to established accounts doing $200K/month. Brands we have worked with include Papa Tools, Azure Biogenics, Wellness Simplified, Fraction One and Bee Ulmo.' } },
    { '@type': 'Question', name: 'Which marketplaces do you manage?', acceptedAnswer: { '@type': 'Answer', text: 'Amazon.com first, and also the UK and Europe — the same team on every marketplace.' } },
  ],
};

const homeServices = [
  { icon: 'target', slug: 'amazon-ppc-management', title: 'Amazon PPC', note: 'Our most popular service', text: 'Campaigns, bids and search terms worked every week — Sponsored Products built around profit, not clicks.' },
  { icon: 'video', slug: 'sponsored-brand-video', title: 'Sponsored Brands & Video', note: '', text: 'Auto-play video and brand ads in search results — one of Amazon’s highest click-through formats. Product video $300.' },
  { icon: 'tv', slug: 'amazon-dsp', title: 'Amazon DSP', note: '', text: 'Retarget the shoppers who viewed your product and left, on and off Amazon.' },
  { icon: 'doc', slug: 'listing-optimization', title: 'Listing Optimization', note: '', text: 'Titles, bullets and images written to rank higher and turn browsers into buyers.' },
  { icon: 'chart', slug: 'a-plus-content', title: 'A+ Content', note: '', text: 'Product-page design and text that answers buyer questions and lifts conversion — $350 per page.' },
  { icon: 'store', slug: 'storefront-design', title: 'Storefront Design', note: '', text: 'An Amazon Brand Store that looks like your brand and sells like your best listing.' },
  { icon: 'search', slug: 'google-ads-for-amazon', title: 'Google Ads for Amazon', note: '', text: 'Send Google shoppers straight to your Amazon listing and earn the Brand Referral Bonus on top.' },
  { icon: 'folder', slug: 'full-account-management', title: 'Full Account Management', note: '', text: 'Your whole Amazon account run end to end — ads, listings, catalog and account health, one team.' },
  { icon: 'audit', slug: 'ad-account-audit', title: 'A–Z Ad Account Audit', note: 'Free to start', text: 'We find where your listing and ads leak sales and give you the three fixes, in order.' },
];

const reviews = [
  { metric: '5.0 · 201 reviews', stars: '★★★★★', text: 'Understood my PPC goals and optimised keywords and bids into a much better campaign structure. Results beat my expectations — I recommend them.', name: 'rosa_liu', meta: 'Panama · Amazon PPC · Fiverr' },
  { metric: 'Highly recommended', stars: '★★★★★', text: 'Adding many products to Seller Central freed us up for other work. Excellent service, highly recommended.', name: 'discgolf001', meta: 'United States · Seller Central · Fiverr' },
  { metric: 'Genuine interest in growth', stars: '★★★★★', text: 'Moin and the team are knowledgeable, responsive and consistent, with clear updates and a genuine interest in our growth. Highly recommend.', name: 'grizmann145', meta: 'United Kingdom · Listings & PPC · Fiverr' },
  { metric: '1 year, Italy launch', stars: '★★★★★', text: 'Young and competent team. We entrusted them with our Amazon brand development from first product launch in Italy. One full year of successful collaboration — remarkable.', name: 'Marco', meta: 'Italian Amazon Brand' },
  { metric: 'Beyond expectation', stars: '★★★★★', text: 'I was struggling with my Amazon account and Moin was extremely supportive and went beyond my expectation. Very professional and committed.', name: 'Alia', meta: 'Amazon Seller · UAE' },
  { metric: 'Delivered what he promised', stars: '★★★★★', text: 'Muhammad Moin was very patient and helpful right from the beginning. He delivered what he promised. Can’t wait for the next stage.', name: 'Laimon', meta: 'Amazon Seller · United States' },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      {/* Hero — light, Pathfinder-style: big headline left, visual + floating cards right */}
      <section className="hero-light">
        <div className="container hero-grid">
          <div className="fade-up">
            <h1>We help great brands scale with <span className="grad-text">Amazon advertising</span></h1>
            <p className="lead">Your listing and ads are leaking sales — we find where. Start with a free 30-minute audit, bring your ASIN. ★★★★★ 5.0 from 201 reviews on Fiverr.</p>
            <p><a className="btn btn-pulse" href="/contact">Schedule a Free Audit With Us →</a>{' '}<a className="btn btn-navy" href="/services">Our Services</a></p>
            <div className="hero-stats">
              <div className="stat"><b style={{ color: 'var(--orange-dark)' }}>$<Counter to={754} suffix="K" /></b><span style={{ color: 'var(--muted)' }}>Papa Tools sales, 4 months</span></div>
              <div className="stat"><b style={{ color: 'var(--orange-dark)' }}>$<Counter to={629} suffix="K" /></b><span style={{ color: 'var(--muted)' }}>Ad sales at $0.87 a click</span></div>
              <div className="stat"><b style={{ color: 'var(--orange-dark)' }}>5.0★</b><span style={{ color: 'var(--muted)' }}>201 Fiverr Reviews</span></div>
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

      <div className="marquee" aria-label="Brands and niches we work with">
        <div className="marquee-track">
          <span>Brands we have worked with</span><span>Papa Tools</span><span>Azure Biogenics</span><span>Wellness Simplified</span><span>Fraction One</span><span>Bee Ulmo</span><span>Qlear</span><span>SAVVYDIVAH</span><span>SmartiLiving</span><span>Parisian Pet</span>
          <span>Brands we have worked with</span><span>Papa Tools</span><span>Azure Biogenics</span><span>Wellness Simplified</span><span>Fraction One</span><span>Bee Ulmo</span><span>Qlear</span><span>SAVVYDIVAH</span><span>SmartiLiving</span><span>Parisian Pet</span>
        </div>
      </div>

      {/* Profit simulator — interactive: move the sliders, see your wasted spend */}
      <section className="section section-navy sim-band reveal" id="simulator" aria-labelledby="simulator">
        <div className="container">
          <span className="eyebrow">Try It Yourself — 30 Seconds</span>
          <h2 id="simulator">See what better ACOS is worth to you</h2>
          <p className="lead">Most sellers lose thousands a month to wasted ad spend without realising it. Move the sliders — this is the same maths we run on every free audit.</p>
          <div style={{ marginTop: 24 }}><ProfitSimulator /></div>
        </div>
      </section>

      {/* Meet our clients — case carousel */}
      <section className="section reveal" aria-labelledby="clients">
        <div className="container">
          <span className="eyebrow">Meet Our Clients</span>
          <h2 id="clients">Explore our client case studies to discover how we&apos;ve helped our partners succeed</h2>
          <div style={{ marginTop: 24 }}><CaseCarousel /></div>
          <p style={{ marginTop: 20 }}><a className="btn btn-navy" href="/case-studies">See Case Studies of Our Work →</a></p>
        </div>
      </section>

      {/* Why partner — editorial split, not a card */}
      <section className="section reveal" aria-labelledby="partner">
        <div className="container partner-split">
          <div className="partner-photo">
            <img src="/images/meeting.jpg" alt="StoreStride specialists reviewing a client's growth numbers together" />
            <div className="partner-badge">★★★★★ 5.0<small>201 Fiverr reviews</small></div>
          </div>
          <div>
            <span className="eyebrow">Why Partner With StoreStride?</span>
            <h2 id="partner">Choosing an agency partner is hard</h2>
            <p className="big-quote">“A professional service so aligned with your revenue goals and communication style, you&apos;ll swear it&apos;s your own in-house team.”</p>
            <p><b>Muhammad Moin</b>, Founder &amp; CEO, StoreStride</p>
            <p className="lead">“Most Amazon sellers I speak to have the same story — they tried running ads themselves, burned through budget, maybe hired a big agency that assigned them a junior account manager and disappeared. That&apos;s exactly why I built StoreStride.”</p>
            <p><a className="btn" href="/contact"><Icon name="phone" size={17} /> Book a Call</a>{' '}<a className="btn btn-navy" href="/team">Meet the Founders</a></p>
          </div>
        </div>
      </section>

      {/* Three ways — pricing rows, price big on the right */}
      <section className="section section-soft reveal" aria-labelledby="ways">
        <div className="container">
          <span className="eyebrow">Three Ways To Work With Us</span>
          <h2 id="ways">Pick the level of help you actually need</h2>
          <div className="price-rows">
            <a className="price-row" href="/services/a-plus-content">
              <span className="price-num">01</span>
              <span className="price-main"><b>A+ Content</b><small>One product page, design and text included. Brand Story and comparison modules that answer buyer questions. Best for listings getting clicks but not converting.</small></span>
              <span className="price-amt">$350<small>one page</small></span>
              <span className="price-arrow">→</span>
            </a>
            <a className="price-row" href="/services/sponsored-brand-video">
              <span className="price-num">02</span>
              <span className="price-main"><b>Product Video</b><small>One video for your listing and Sponsored Brand Video ads — the auto-play format shoppers stop for. Best for products that need to be seen in action.</small></span>
              <span className="price-amt">$300<small>one video</small></span>
              <span className="price-arrow">→</span>
            </a>
            <a className="price-row price-row-hot" href="/pricing">
              <span className="price-num">03</span>
              <span className="price-main"><b>Amazon Management <em>Most popular</em></b><small>PPC, listings and one-page monthly reporting, month-to-month. Cancel by email and keep all the work and files. Best for brands that want listing + ads fixed together, by the founders.</small></span>
              <span className="price-amt">$400<small>from / month</small></span>
              <span className="price-arrow">→</span>
            </a>
          </div>
          <p style={{ marginTop: 20 }}>Every plan starts with the free 30-minute audit — exact price agreed on the call, ad spend paid to Amazon separately, no lock-in.</p>
        </div>
      </section>

      {/* Services — big interactive list, not cards */}
      <section className="section reveal" aria-labelledby="services">
        <div className="container">
          <span className="eyebrow">Our Services</span>
          <h2 id="services">Explore the ways our experts can contribute to your growth</h2>
          <div className="service-list">
            {homeServices.map((s, i) => (
              <a className="service-row" key={s.slug} href={`/services/${s.slug}`}>
                <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="service-icon" aria-hidden="true"><Icon name={s.icon} size={26} /></span>
                <span className="service-main"><b>{s.title}{s.note && <em>{s.note}</em>}</b><small>{s.text}</small></span>
                <span className="service-arrow">→</span>
              </a>
            ))}
          </div>
          <p style={{ marginTop: 24 }}><a className="btn" href="/contact"><Icon name="phone" size={17} /> Book a Call</a></p>
        </div>
      </section>

      {/* How does it work — timeline */}
      <section className="section section-soft reveal" aria-labelledby="process">
        <div className="container">
          <span className="eyebrow">How Does It Work? Simple!</span>
          <h2 id="process">From first call to first results — in 3 steps</h2>
          <div className="timeline">
            <article className="tl-step"><span className="tl-dot">1</span><h3>Understanding Now</h3><p>To grow your business we must understand your brand, vision and goals. We start with an intensive audit, looking for trouble spots and opportunities, then build a plan together.</p></article>
            <article className="tl-step"><span className="tl-dot">2</span><h3>Build Foundations for Success</h3><p>With our plan in hand we create the building blocks — ramping up an existing account, starting fresh, or designing beautiful listings — and turn the plan into action.</p></article>
            <article className="tl-step"><span className="tl-dot">3</span><h3>Assess, Grow and Scale</h3><p>Careful expansion next. We shoot for sales or health targets, use learned data to grow, and keep you in the conversation with regular updates and reports.</p></article>
          </div>
          <p style={{ marginTop: 28 }}><b>Ready to dive in?</b> Schedule a call with one of our PPC specialists. <a className="btn" href="/contact">Book a Call →</a></p>
        </div>
      </section>

      {/* Lead magnet */}
      <section className="section band-peach reveal" aria-labelledby="report">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Free Download</span>
            <h2 id="report">Download StoreStride&apos;s Amazon PPC Audit Guide</h2>
            <p className="lead">The top changes to watch out for in Amazon advertising — ad spend, ROAS and ACoS, explained in plain English.</p>
            <p><a className="btn btn-pulse" href="/checklist">Claim Your Copy →</a></p>
          </div>
          <ul className="tick-list">
            <li><b>10 core formulas</b> — ACoS, break-even, TACoS, ROAS, max CPC</li>
            <li><b>ACoS benchmarks</b> for 15 Amazon categories</li>
            <li><b>160+ action checkboxes</b> across 10 audit sections</li>
            <li><b>Weekly KPI dashboard</b> — the 12 metrics that matter</li>
          </ul>
        </div>
      </section>

      {/* Reviews — moving strip, pause on hover */}
      <section className="section section-soft reveal" aria-labelledby="reviews">
        <div className="container">
          <span className="eyebrow">Client Reviews</span>
          <h2 id="reviews">What our clients say</h2>
          <p className="lead">★★★★★ 5.0 from 201 reviews on Fiverr — real sellers, real accounts.</p>
        </div>
        <div className="review-strip" aria-label="Client reviews">
          <div className="review-track">
            {[...reviews, ...reviews].map((r, i) => (
              <article className="review-item" key={`${r.name}-${i}`} aria-hidden={i >= reviews.length}>
                <p className="stars" aria-label="5 out of 5 stars">{r.stars}</p>
                <p className="quote">“{r.text}”</p>
                <p><b>{r.name}</b> · {r.meta}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compare table */}
      <section className="section reveal" aria-labelledby="compare">
        <div className="container">
          <span className="eyebrow">How StoreStride Compares</span>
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

      {/* FAQ */}
      <section className="section faq reveal" aria-labelledby="faq">
        <div className="container">
          <span className="eyebrow">Questions About StoreStride</span>
          <h2 id="faq">Frequently Asked Questions</h2>
          <details><summary>What is StoreStride?</summary><p>StoreStride is a full-service Amazon agency. Specialists run your whole Amazon account end to end: PPC, DSP, listing optimisation, SEO, brand management and full account management, with targets set on revenue and profit.</p></details>
          <details><summary>What does a full-service Amazon agency do?</summary><p>We run your whole Amazon channel: advertising (Sponsored Products, Brands, Display and DSP), listings and SEO, A+ Content, catalog, inventory and brand protection, with our team accountable for revenue and profit.</p></details>
          <details><summary>Is StoreStride an Amazon PPC agency?</summary><p>Yes. PPC is the core of our full-service work. You can hire us for PPC only or for full Amazon account management. Plans are custom-quoted, and onboarding starts with a free audit.</p></details>
          <details><summary>How much does StoreStride cost?</summary><p>Amazon management starts from $400/month, month-to-month. A+ Content is $350 per product page and a product video is $300. Ad spend is paid to Amazon separately, and the exact price is agreed on your free audit call.</p></details>
          <details><summary>Is there a contract?</summary><p>No. There is no long-term lock-in. If it&apos;s not working, you&apos;re free to walk.</p></details>
          <details><summary>What happens in the free audit?</summary><p>A free 30-minute call with Usman. We check your main image, listing and campaigns, explain where sales are leaking and the order to fix them — free even if you never hire us. Bring your ASIN.</p></details>
          <details><summary>Do I have to share my password?</summary><p>Never. We work through view-only Seller Central and Ads console access, which you can remove at any time.</p></details>
          <details><summary>Who will I actually deal with?</summary><p>The founders. Muhammad sets the strategy and agrees targets with you; Usman runs your audit and PPC. Their team does the design and campaign work — no junior handoffs.</p></details>
          <details><summary>Which marketplaces do you manage?</summary><p>Amazon.com first, and also the UK and Europe — the same team on every marketplace.</p></details>
        </div>
      </section>

      {/* Final CTA + audit form */}
      <section className="section reveal" aria-labelledby="audit">
        <div className="container" style={{ maxWidth: 760 }}>
          <span className="eyebrow">See What Your Brand Could Add</span>
          <h2 id="audit">Find out exactly what it takes to scale your brand</h2>
          <p className="lead">Answer a few quick questions and get your free marketing plan in 24 hours — no commitment, no sales pressure, just real insights.</p>
          <AuditForm />
        </div>
      </section>
    </>
  );
}
