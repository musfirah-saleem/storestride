'use client';
import { useEffect, useState } from 'react';

// Pathfinder-style case carousel — tabs + prev/next, stat blocks per case.
const cases = [
  { brand: 'Papa Tools', metric: '$754,064', label: 'Sales in four months · 21,325 units', story: 'A new Amazon US listing with no sales the year before. Clean structure, tight bids, weekly search-term work — $42,690 in ad sales in April 2024 alone at 22.26% ACoS.', img: '/images/warehouse.jpg', alt: 'Amazon warehouse shelves packed with products ready to ship' },
  { brand: 'Seven-Month Account', metric: '$629,353', label: 'Ad sales · $0.87 average click', story: 'From a ~$75,000/month baseline to $629,353 in ad sales over seven months. Spend $179,660, ACoS 28.55% — reported on one page every month.', img: '/images/analytics.jpg', alt: 'Advertising performance charts on a laptop' },
  { brand: 'Five-Month Account', metric: '$411,166', label: 'Ad sales · 26.66% ACoS · 3,370 orders', story: 'May to September 2026: $411,166 in ad sales on $109,612 spend. Keyword isolation pushed organic rank while budget shifted to what converts.', img: '/images/checkout.jpg', alt: 'Customers checking out online' },
  { brand: '12-Week Account', metric: '23,875', label: 'Orders from ads · $463,056 ad sales', story: 'August to October 2026: 23,875 orders from ads on $176,668 spend at 38.15% ACoS, from a ~$5,000/day baseline.', img: '/images/meeting.jpg', alt: 'StoreStride specialists reviewing a client account together' },
  { brand: 'New Listing Launch', metric: '209 orders', label: 'First weeks live · 31.17% ACoS', story: 'A brand-new listing: launch campaigns, main-image testing and search-term cleanup from day one — 209 orders in the first five weeks.', img: '/images/hero-team.jpg', alt: 'The StoreStride team working on a product launch' },
];

export default function CaseCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  // Cases rotate on their own so the section never sits still;
  // hovering or tapping pauses it, manual clicks restart the timer.
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((v) => (v + 1) % cases.length), 4500);
    return () => clearTimeout(t);
  }, [i, paused]);
  const c = cases[i];
  return (
    <div className="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="carousel-tabs" role="tablist" aria-label="Case studies">
        {cases.map((x, idx) => (
          <button key={x.brand} className={idx === i ? 'active' : ''} onClick={() => setI(idx)}>{x.brand}</button>
        ))}
      </div>
      <div className="card carousel-card" key={c.brand} style={{ padding: 32 }}>
        <img className="img-card" src={c.img} alt={c.alt} />
        <span className="tag">{c.brand}</span>
        <p className="case-metric" style={{ fontSize: '2.6rem' }}>{c.metric}</p>
        <h3>{c.label}</h3>
        <p>{c.story}</p>
        <p><a href="/case-studies"><b>Read the case study →</b></a></p>
      </div>
      <p style={{ marginTop: 16 }}>
        <button className="carousel-arrow" aria-label="Previous case study" onClick={() => setI((i - 1 + cases.length) % cases.length)}>←</button>{' '}
        <button className="carousel-arrow" aria-label="Next case study" onClick={() => setI((i + 1) % cases.length)}>→</button>
        <span style={{ marginLeft: 12 }}>{i + 1} of {cases.length}</span>
      </p>
    </div>
  );
}
