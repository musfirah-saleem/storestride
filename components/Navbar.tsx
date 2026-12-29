'use client';
import { useState } from 'react';
import Icon from '@/components/Icons';

// Pathfinder-style nav: white bar, logo left, menu centre with hover dropdowns,
// orange pill CTA right. Clean white line icons — no emojis.
const services = [
  { icon: 'target', href: '/services/amazon-ppc-management', label: 'Amazon PPC' },
  { icon: 'video', href: '/services/sponsored-brand-video', label: 'Sponsored Brands & Video' },
  { icon: 'tv', href: '/services/amazon-dsp', label: 'Amazon DSP' },
  { icon: 'doc', href: '/services/listing-optimization', label: 'Listing Optimization' },
  { icon: 'chart', href: '/services/a-plus-content', label: 'A+ Content' },
  { icon: 'store', href: '/services/storefront-design', label: 'Storefront Design' },
  { icon: 'folder', href: '/services/full-account-management', label: 'Full Account Management' },
  { icon: 'audit', href: '/services/ad-account-audit', label: 'Free Account Audit' },
];
const resources = [
  { icon: 'news', href: '/blog', label: 'All Guides' },
  { icon: 'calc', href: '/#tools', label: 'ACoS Calculator' },
  { icon: 'checklist', href: '/checklist', label: 'PPC Audit Guide (PDF)' },
  { icon: 'mic', href: '/podcast', label: 'Podcast' },
];

function Chevron() {
  return (
    <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site">
      <div className="container nav">
        <a className="logo" href="/" aria-label="StoreStride home">Store<span>Stride</span></a>
        <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          <div className="nav-item">
            <span className="nav-label">Services <Chevron /></span>
            <div className="dropdown">
              {services.map((s) => (
                <a key={s.href} href={s.href}><Icon name={s.icon} size={18} /> {s.label}</a>
              ))}
            </div>
          </div>
          <div className="nav-item">
            <span className="nav-label">Results <Chevron /></span>
            <div className="dropdown">
              <a href="/#reviews"><Icon name="award" size={18} /> Reviews</a>
              <a href="/#portfolio"><Icon name="chart" size={18} /> Portfolio</a>
              <a href="/case-studies"><Icon name="trophy" size={18} /> Case Studies</a>
            </div>
          </div>
          <a href="/#process">Process</a>
          <a href="/pricing">Pricing</a>
          <a href="/team">About</a>
          <div className="nav-item">
            <span className="nav-label">Resources <Chevron /></span>
            <div className="dropdown">
              {resources.map((s) => (
                <a key={s.href} href={s.href}><Icon name={s.icon} size={18} /> {s.label}</a>
              ))}
            </div>
          </div>
          <a href="/contact">Contact</a>
        </nav>
        <a className="btn nav-cta" href="/contact"><Icon name="phone" size={17} /> Get My Free Audit</a>
      </div>
    </header>
  );
}
