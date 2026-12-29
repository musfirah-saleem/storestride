import type { Metadata } from 'next';
import AuditForm from '@/components/AuditForm';
import Counter from '@/components/Counter';
import Calculators from '@/components/Calculators';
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

const secret = [
  { icon: 'chart', title: 'Data driven approach', text: 'Data comes first — it drives our decisions at the macro account level to the micro hourly level, so you get the best results for your campaigns.' },
  { icon: 'bolt', title: 'Advanced bidding', text: 'We use the best features Amazon can offer — Amazon Marketing Stream and DayParting — to spend when it is most profitable for you.' },
  { icon: 'chat', title: 'Clear and proactive communication', text: 'A dedicated team gives fast, efficient and frequent updates, keeping you in the loop. An ‘in-house’ feeling is a rarity in the Amazon space.' },
  { icon: 'chart', title: 'Personalised reporting', text: 'Clean, informative and tailored reporting on the metrics you care about — ACOS, TACOS, ROAS, revenue contribution and organic rank. No vanity metrics.' },
  { icon: 'award', title: 'Experienced', text: 'Our team has 5+ years of Amazon PPC experience across 50+ brands. Whatever you are facing in your Amazon journey, we have seen it before.' },
];

const homeServices = [
  { icon: 'target', slug: 'amazon-ppc-management', title: 'Amazon PPC', note: 'Our most popular service', text: 'Campaigns, bids and search terms worked every week — Sponsored Products built around profit, not clicks.' },
  { icon: 'video', slug: 'sponsored-brand-video', title: 'Sponsored Brands & Video', note: '', text: 'Auto-play video and brand ads in search results — one of Amazon’s highest click-through formats. Product video $300.' },
  { icon: 'tv', slug: 'amazon-dsp', title: 'Amazon DSP', note: '', text: 'Retarget the shoppers who viewed your product and left, on and off Amazon.' },
  { icon: 'doc', slug: 'listing-optimization', title: 'Listing Optimization', note: '', text: 'Titles, bullets and images written to rank higher and turn browsers into buyers.' },
  { icon: 'chart', slug: 'a-plus-content', title: 'A+ Content', note: '', text: 'Product-page design and text that answers buyer questions and lifts conversion — $350 per page.' },
  { icon: 'store', slug: 'storefront-design', title: 'Storefront Design', note: '', text: 'An Amazon Brand Store that looks like your brand and sells like your best listing.' },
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
      <section className="section section-soft reveal" aria-labelledby="simulator">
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

      {/* Why partner */}
      <section className="section section-soft reveal" aria-labelledby="partner">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Why Partner With StoreStride?</span>
            <h2 id="partner">Choosing an agency partner is hard</h2>
            <p className="lead">At StoreStride we put emphasis on clear, effective communication, transparency, accountability and trust. Combined with our expert knowledge of the field, it sets the stage for long-lasting, successful partnerships.</p>
            <p><a className="btn" href="/contact"><Icon name="phone" size={17} /> Book a Call</a></p>
          </div>
          <div className="card">
            <img className="img-card" src="/images/meeting.jpg" alt="StoreStride specialists reviewing a client's growth numbers together" />
            <p className="quote">“A professional service so aligned with your revenue goals and communication style, you&apos;ll swear it&apos;s your own in-house team.”</p>
            <p><b>Muhammad Moin</b>, Founder &amp; CEO, StoreStride</p>
            <p>“Most Amazon sellers I speak to have the same story — they tried running ads themselves, burned through budget, maybe hired a big agency that assigned them a junior account manager and disappeared. That&apos;s exactly why I built StoreStride.”</p>
          </div>
        </div>
      </section>

      {/* Who we work with — niches with real results, like the top agency sites */}
      <section className="section reveal" aria-labelledby="niches">
        <div className="container">
          <span className="eyebrow">Who We Work With</span>
          <h2 id="niches">Brands like yours — and the numbers to prove it</h2>
          <p className="lead">Results straight from Seller Central and the Ads console — ad sales, not profit, and past results do not guarantee yours.</p>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            <article className="card"><img className="img-card" src="/images/warehouse.jpg" alt="Amazon warehouse shelves packed with products ready to ship" /><h3>Papa Tools — Amazon US</h3><p><b>$754,064 in 4 months</b> · 21,325 units from a standing start, including $42,690 ad sales in one month at 22.26% ACoS.</p></article>
            <article className="card"><img className="img-card" src="/images/analytics.jpg" alt="Advertising performance charts on a laptop" /><h3>Seven-Month Account</h3><p><b>$629,353 ad sales</b> · at $0.87 a click — from a ~$75,000/month baseline, 28.55% ACoS.</p></article>
            <article className="card"><img className="img-card" src="/images/checkout.jpg" alt="Customers checking out online" /><h3>Five-Month Account</h3><p><b>$411,166 ad sales</b> · 3,370 orders at 26.66% ACoS, May to September 2026.</p></article>
            <article className="card"><img className="img-card" src="/images/meeting.jpg" alt="StoreStride specialists reviewing a client account together" /><h3>12-Week Account</h3><p><b>23,875 orders from ads</b> · $463,056 ad sales in 12 weeks, from a ~$5,000/day baseline.</p></article>
            <article className="card"><img className="img-card" src="/images/home.jpg" alt="A beautifully styled home interior" /><h3>Listing &amp; Design Work</h3><p><b>48 image sets</b> · for 12+ brands — Azure Biogenics 10 products, WristCoaches 9 images, Qlear 7 images.</p></article>
            <article className="card"><img className="img-card" src="/images/hero-team.jpg" alt="The StoreStride team working on a product launch" /><h3>Product Launches</h3><p><b>209 orders</b> · on a new listing in five weeks — and an Amazon.ae launch grown from 2 to 438 units a month.</p></article>
          </div>
        </div>
      </section>

      {/* Three ways to work with us — the engagement models top agencies show */}
      <section className="section section-soft reveal" aria-labelledby="ways">
        <div className="container">
          <span className="eyebrow">Three Ways To Work With Us</span>
          <h2 id="ways">Pick the level of help you actually need</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            <article className="card"><h3>A+ Content — $350</h3><p>One product page, design and text included. Brand Story and comparison modules that answer buyer questions.</p><p><b>Best for:</b> listings getting clicks but not converting.</p><p><a href="/services/a-plus-content"><b>See A+ Content →</b></a></p></article>
            <article className="card"><h3>Product Video — $300</h3><p>One video for your listing and Sponsored Brand Video ads — the auto-play format shoppers stop for in search results.</p><p><b>Best for:</b> products that need to be seen in action.</p><p><a href="/services/sponsored-brand-video"><b>See Brand Video →</b></a></p></article>
            <article className="card card-dark"><h3>Amazon Management — from $400/month</h3><p>PPC, listings and one-page monthly reporting, month-to-month. Cancel by email before the next month and keep all the work and files.</p><p><b>Best for:</b> brands that want listing + ads fixed together, by the founders.</p><p><a className="btn" href="/pricing">See Pricing →</a></p></article>
          </div>
          <p style={{ marginTop: 20 }}>Every plan starts with the free 30-minute audit — exact price agreed on the call, ad spend paid to Amazon separately, no lock-in.</p>
        </div>
      </section>

      {/* The secret to our success — 5 cards */}
      <section className="section reveal" aria-labelledby="secret">
        <div className="container">
          <span className="eyebrow">The Secret To Our Success</span>
          <h2 id="secret">Five things that make StoreStride different</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {secret.map((s) => (
              <article className="card" key={s.title}>
                <div className="icon" aria-hidden="true"><Icon name={s.icon} size={28} /></div>
                <h3>{s.title}</h3><p>{s.text}</p>
                <p><a href="/contact"><b>Get a Quote →</b></a></p>
              </article>
            ))}
            <article className="card card-dark">
              <h3>Ready to find out what we can do for you?</h3>
              <p>Book a free call — we&apos;ll tell you honestly whether we can help.</p>
              <p><a className="btn" href="/contact">Book a Call →</a></p>
            </article>
          </div>
        </div>
      </section>

      {/* Services cards */}
      <section className="section section-soft reveal" aria-labelledby="services">
        <div className="container">
          <span className="eyebrow">Our Services</span>
          <h2 id="services">Explore the ways our experts can contribute to your growth</h2>
          <p><a className="btn" href="/contact"><Icon name="phone" size={17} /> Book a Call</a></p>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {homeServices.map((s) => (
              <article className="card" key={s.slug}>
                <div className="icon" aria-hidden="true"><Icon name={s.icon} size={28} /></div>
                {s.note && <span className="tag tag-orange">{s.note}</span>}
                <h3>{s.title}</h3><p>{s.text}</p>
                <p><a href={`/services/${s.slug}`}><b>Learn More →</b></a></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Get started survey */}
      <section className="section reveal" aria-labelledby="survey">
        <div className="container" style={{ maxWidth: 760 }}>
          <span className="eyebrow">Get Started Survey</span>
          <h2 id="survey">Tell us where you&apos;re stuck — get a plan in 24 hours</h2>
          <div className="survey-box">
            <AuditForm />
          </div>
        </div>
      </section>

      {/* How does it work — 3 steps */}
      <section className="section section-soft reveal" aria-labelledby="process">
        <div className="container">
          <span className="eyebrow">How Does It Work? Simple!</span>
          <h2 id="process">From first call to first results — in 3 steps</h2>
          <div className="steps" style={{ marginTop: 24 }}>
            <article className="step"><h3>Understanding Now</h3><p>To grow your business we must understand your brand, vision and goals. We start with an intensive audit, looking for trouble spots and opportunities, then build a plan together.</p></article>
            <article className="step"><h3>Build Foundations for Success</h3><p>With our plan in hand we create the building blocks — ramping up an existing account, starting fresh, or designing beautiful listings — and turn the plan into action.</p></article>
            <article className="step"><h3>Assess, Grow and Scale</h3><p>Careful expansion next. We shoot for sales or health targets, use learned data to grow, and keep you in the conversation with regular updates and reports.</p></article>
          </div>
          <p style={{ marginTop: 20 }}><b>Ready to dive in?</b> Schedule a call with one of our PPC specialists. <a className="btn" href="/contact">Book a Call →</a></p>
        </div>
      </section>

      {/* Stats band */}
      <section className="section section-navy reveal" aria-labelledby="stats">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 id="stats">★★★★★ 5.0 from <Counter to={201} /> Fiverr reviews</h2>
          <p className="lead" style={{ margin: '0 auto' }}>$754,064 Papa Tools sales in four months · $629,353 ad sales at $0.87 a click · 23,875 orders in 12 weeks.</p>
          <p style={{ marginTop: 20 }}><a className="btn" href="/case-studies">See Case Studies of Our Work →</a></p>
        </div>
      </section>

      {/* Lead magnet */}
      <section className="section band-peach reveal" aria-labelledby="report">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Free Download</span>
            <h2 id="report">Download StoreStride&apos;s Amazon PPC Audit Guide</h2>
            <p className="lead">The top changes to watch out for in Amazon advertising — ad spend, ROAS and ACoS, explained in plain English.</p>
            <p><a className="btn btn-pulse" href="/contact">Claim Your Copy →</a></p>
          </div>
          <div className="card">
            <h3>What&apos;s inside</h3>
            <p>✓ 10 core formulas — ACoS, break-even, TACoS, ROAS, max CPC<br />✓ ACoS benchmarks for 15 Amazon categories<br />✓ 160+ action checkboxes across 10 audit sections<br />✓ The weekly KPI dashboard — 12 metrics that matter</p>
          </div>
        </div>
      </section>

      {/* In the wild — blog cards */}
      <section className="section reveal" aria-labelledby="wild">
        <div className="container">
          <span className="eyebrow">StoreStride&apos;s In The Wild</span>
          <h2 id="wild">From the blog and the podcast</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            <article className="card"><img className="img-card" src="/images/warehouse.jpg" alt="Amazon warehouse shelves packed with products ready to ship" /><span className="tag">Blog</span><h3>When should your business consider using Amazon DSP?</h3><p>DSP is not just for big brands. Here is how to know when retargeting will pay for itself.</p><p><a href="/blog"><b>Read →</b></a></p></article>
            <article className="card"><img className="img-card" src="/images/analytics.jpg" alt="Laptop showing advertising performance charts and analytics" /><span className="tag">Blog</span><h3>ACOS vs TACOS: the number that actually matters</h3><p>Most sellers optimise the wrong metric. Here is the one we judge every account on.</p><p><a href="/blog"><b>Read →</b></a></p></article>
            <article className="card"><img className="img-card" src="/images/checkout.jpg" alt="Online shopping and checkout on a phone and laptop" /><span className="tag">Podcast</span><h3>Holiday lessons for Q1 wins</h3><p>What the busiest quarter teaches you about the quiet one — and how to plan for it.</p><p><a href="/podcast"><b>Listen →</b></a></p></article>
          </div>
          <p style={{ marginTop: 20 }}><a className="btn btn-navy" href="/blog">View All Blogs →</a></p>
        </div>
      </section>

      {/* Podcast band */}
      <section className="section band-teal reveal" aria-labelledby="podcast">
        <div className="container">
          <span className="eyebrow eyebrow-light">Podcast</span>
          <h2 id="podcast">The StoreStride Podcast — Beyond PPC</h2>
          <p className="lead">A deep dive into the world of eCommerce, offering expert insights into Amazon and Google advertising, and the latest industry trends — with actionable strategies you can apply directly.</p>
          <p><a className="btn" href="/podcast">View All Episodes →</a> <span style={{ marginLeft: 12 }}>Tune in and stay ahead of the curve!</span></p>
        </div>
      </section>

      {/* Reviews */}
      <section className="section section-soft reveal" aria-labelledby="reviews">
        <div className="container">
          <span className="eyebrow">Client Reviews</span>
          <h2 id="reviews">What our clients say</h2>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {reviews.map((r) => (
              <article className="card" key={r.name}>
                <p className="case-metric" style={{ fontSize: '1.4rem' }}>{r.metric}</p>
                <p className="stars" aria-label="5 out of 5 stars">{r.stars}</p>
                <p className="quote">“{r.text}”</p>
                <p><b>{r.name}</b><br />{r.meta}</p>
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

      {/* Free tools */}
      <section className="section section-soft reveal" id="tools" aria-labelledby="tools">
        <div className="container">
          <span className="eyebrow">Free Tools</span>
          <h2 id="tools">Free Amazon PPC Calculators</h2>
          <p className="lead">The same maths we use on client accounts. Try your own numbers.</p>
          <div style={{ marginTop: 24 }}><Calculators /></div>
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
          <details><summary>How much does StoreStride cost?</summary><p>Every quote is custom, scoped to your ad spend, ASINs and goals. You get the exact scope and fee in your free plan, before you sign anything. No hidden fees, no long-term lock-in.</p></details>
          <details><summary>Is there a contract?</summary><p>No. There is no long-term lock-in. If it&apos;s not working, you&apos;re free to walk.</p></details>
          <details><summary>What happens in the free audit?</summary><p>A free 30-minute call with Usman. We check your main image, listing and campaigns, explain where sales are leaking and the order to fix them — free even if you never hire us. Bring your ASIN.</p></details>
          <details><summary>Do I have to share my password?</summary><p>Never. We work through view-only Seller Central and Ads console access, which you can remove at any time.</p></details>
          <details><summary>Who will I actually deal with?</summary><p>The founders. Muhammad sets the strategy and agrees targets with you; Usman runs your audit and PPC. Their team does the design and campaign work — no junior handoffs.</p></details>
          <details><summary>Which marketplaces do you manage?</summary><p>Amazon across the UK, North America, Europe and Australia.</p></details>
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
