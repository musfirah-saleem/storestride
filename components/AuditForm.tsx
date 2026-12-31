'use client';
import { useState } from 'react';

// No backend, so the form opens the visitor's own email app with
// everything filled in, addressed to us. Nothing is faked: we only
// say "received" once they actually send that email. WhatsApp is
// there as a one-tap alternative.
export default function AuditForm() {
  const [opened, setOpened] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Free Amazon PPC Audit — ${f.get('brand')}`);
    const body = encodeURIComponent(
      `Hi StoreStride team,\n\nI would like my free 30-minute Amazon PPC audit.\n\n` +
      `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nBrand / store: ${f.get('brand')}\n` +
      `Monthly revenue: ${f.get('revenue')}\nBiggest challenge: ${f.get('challenge')}\n\nThanks!`
    );
    window.location.href = `mailto:amzservices@storestride.com?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  if (opened) {
    return (
      <div className="form" role="status">
        <h3>Almost there — just press send.</h3>
        <p>Your email app should have opened with your audit request filled in. Press send and we will reply from <b>amzservices@storestride.com</b> to book your free 30-minute audit.</p>
        <p>No email app? Message us on WhatsApp instead — same free audit, same team.</p>
        <p>
          <a className="btn" href="https://wa.me/447950471970?text=Hi%20StoreStride%2C%20I%20would%20like%20my%20free%2030-minute%20Amazon%20PPC%20audit." target="_blank" rel="noreferrer">WhatsApp Us →</a>{' '}
          <a className="btn btn-navy" href="mailto:amzservices@storestride.com">Email Us Directly</a>
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} aria-label="Free Amazon PPC audit request">
      <h3>Free Amazon PPC Audit Request</h3>
      <p>Fill this in and press the button — your email app opens with everything ready to send to us. We reply to book your free 30-minute audit.</p>
      <label htmlFor="name">Full Name *</label>
      <input id="name" name="name" required autoComplete="name" />
      <label htmlFor="email">Email Address *</label>
      <input id="email" name="email" type="email" required autoComplete="email" />
      <label htmlFor="brand">Amazon Brand / Store Name *</label>
      <input id="brand" name="brand" required />
      <label htmlFor="revenue">Monthly Revenue *</label>
      <select id="revenue" name="revenue" required defaultValue="">
        <option value="" disabled>Select a range</option>
        <option>Under $10k</option><option>$10k – $50k</option><option>$50k – $200k</option><option>$200k+</option>
      </select>
      <label htmlFor="challenge">Biggest Advertising Challenge</label>
      <select id="challenge" name="challenge" defaultValue="High ACOS / Wasted Spend">
        <option>High ACOS / Wasted Spend</option><option>Low Sales Volume</option><option>Can&apos;t Scale Profitably</option><option>New Product Launch</option><option>Poor Keyword Rankings</option>
      </select>
      <p style={{ marginTop: 18 }}><button className="btn" type="submit">Get My Free Audit</button></p>
      <p style={{ fontSize: '.85rem' }}>Prefer WhatsApp? <a href="https://wa.me/447950471970?text=Hi%20StoreStride%2C%20I%20would%20like%20my%20free%2030-minute%20Amazon%20PPC%20audit." target="_blank" rel="noreferrer"><b>Message us here →</b></a> Your information is 100% private and will never be shared.</p>
    </form>
  );
}
