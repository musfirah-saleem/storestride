import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Change this when the live domain changes — sitemap + canonical use it too.
const SITE_URL = 'https://storestride.vercel.app';
const inter = Inter({ subsets: ['latin'], display: 'swap' });
const SITE_NAME = 'StoreStride';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#004D6D' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Full-Service Amazon Marketing Agency | StoreStride',
    template: '%s | StoreStride — Amazon PPC Agency UK',
  },
  description:
    'StoreStride is a UK-based Amazon listing and PPC agency for private-label brands. $754,064 Papa Tools sales in four months, 5.0 from 201 Fiverr reviews. Free 30-minute audit — bring your ASIN.',
  keywords: [
    'Amazon PPC agency UK', 'Amazon advertising agency', 'Amazon PPC management',
    'Sponsored Products', 'Amazon DSP', 'Amazon listing optimisation',
    'Amazon account management', 'Amazon PPC agency', 'StoreStride',
  ],
  authors: [{ name: 'StoreStride' }],
  creator: 'StoreStride',
  publisher: 'StoreStride',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', locale: 'en_GB', url: SITE_URL, siteName: SITE_NAME,
    title: 'StoreStride | Amazon PPC Agency UK | Full-Funnel Amazon Advertising',
    description: 'Amazon listing and PPC that scales brands. $629,353 ad sales at $0.87 a click, 5.0 from 201 Fiverr reviews. Free 30-minute audit.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'StoreStride — Amazon PPC Agency UK' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StoreStride | Amazon PPC Agency UK',
    description: 'Full-funnel Amazon advertising that scales brands. Free account audit.',
    images: ['/og.jpg'],
  },
  category: 'Amazon PPC Agency',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService', '@id': `${SITE_URL}/#org`,
      name: 'StoreStride', url: SITE_URL,
      description: 'UK-based Amazon PPC agency offering full-funnel Amazon advertising, DSP, Brand Video, listing optimisation and full account management.',
      email: 'amzservices@storestride.com', telephone: '+44 7950 471970',
      address: { '@type': 'PostalAddress', streetAddress: '13 Holdich Street', addressLocality: 'Peterborough', postalCode: 'PE3 6DH', addressCountry: 'GB' },
      areaServed: ['GB', 'US', 'EU'], priceRange: '$$',
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '5.0', reviewCount: '201' },
    },
    {
      '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#org` },
    },
  ],
};

import Navbar from '@/components/Navbar';
import Effects from '@/components/Effects';
import Icon from '@/components/Icons';
import Logo from '@/components/Logo';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={inter.className}>
        <Effects />
        <Navbar />
        <main>{children}</main>
        <footer className="site">
          <div className="container footer-grid">
            <div>
              <a href="/" aria-label="StoreStride home"><Logo light /></a>
              <p>Full-funnel Amazon advertising agency helping brands scale revenue with data-driven PPC strategies and transparent, no-fluff reporting.</p>
              <p>★★★★★ 5.0 from 201 reviews on Fiverr</p>
              <p><a className="btn" href="/contact"><Icon name="phone" size={17} /> Book a Call</a></p>
            </div>
            <div>
              <h4>Services</h4>
              <p><a href="/services/amazon-ppc-management">PPC Management</a><br /><a href="/services/listing-optimization">Listing Optimization</a><br /><a href="/services/storefront-design">Storefront Design</a><br /><a href="/services/amazon-dsp">DSP Management</a><br /><a href="/services/ad-account-audit">PPC Audit Service</a><br /><a href="/services/google-ads-for-amazon">Google Ads</a><br /><a href="/services/full-account-management">Full Account Management</a><br /><a href="/services/sponsored-brand-video">Brand Video</a><br /><a href="/services/a-plus-content">A+ Content</a></p>
            </div>
            <div>
              <h4>More Info</h4>
              <p><a href="/team">About Us / Team</a><br /><a href="/pricing">Pricing</a><br /><a href="/contact">Contact</a><br /><a href="/case-studies">Case Studies</a></p>
              <h4>Resources</h4>
              <p><a href="/checklist">Ultimate PPC Checklist</a><br /><a href="/#simulator">ACOS Profit Simulator</a><br /><a href="/services">All Services</a></p>
            </div>
            <div>
              <h4>Get In Touch</h4>
              <p><a href="mailto:amzservices@storestride.com">amzservices@storestride.com</a><br /><a href="tel:+447950471970">+44 7950 471 970</a><br />13 Holdich Street<br />Peterborough, PE3 6DH, England, UK</p>
              <p>Subscribe to our newsletter — <a href="/contact">get the free PPC audit guide</a>.</p>
            </div>
          </div>
          <div className="container"><p style={{ marginTop: 28, fontSize: '.85rem' }}>© 2026 StoreStride Limited · Company no. 16766172, registered in England &amp; Wales · <a href="/contact">Privacy Policy</a> · <a href="/contact">Terms &amp; Conditions</a><br />StoreStride is an independent service provider and is not affiliated with or endorsed by Amazon.</p></div>
        </footer>
      </body>
    </html>
  );
}
