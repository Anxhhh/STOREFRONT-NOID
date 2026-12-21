import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, Youtube, Twitter, ShieldCheck } from 'lucide-react';
import { NoidLogo } from './NoidLogo';

const FOOTER_COLS = [
  {
    heading: 'Shop',
    links: [
      { label: 'All Products', to: '/products' },
      { label: 'NOID Cards', to: '/collections/cards' },
      { label: 'NOID Orbit', to: '/orbit' },
      { label: 'Apparel', to: '/collections/apparel' },
      { label: 'Accessories', to: '/collections/accessories' },
    ],
  },
  {
    heading: 'Discover',
    links: [
      { label: 'About NOID', to: '/about' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Our Technology', to: '/technology' },
      { label: 'FAQs', to: '/faq' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    heading: 'Account',
    links: [
      { label: 'My Account', to: '/account' },
      { label: 'My Orders', to: '/account/orders' },
      { label: 'Track My Order', to: '/track-order' },
      { label: 'My Wishlist', to: '/wishlist' },
      { label: 'My Addresses', to: '/account/addresses' },
    ],
  },
  {
    heading: 'Policies',
    links: [
      { label: 'Privacy Policy', to: '/legal/privacy-policy' },
      { label: 'Terms & Conditions', to: '/legal/terms' },
      { label: 'Return Policy', to: '/legal/return-policy' },
      { label: 'Refund Policy', to: '/legal/refund-policy' },
      { label: 'Shipping Policy', to: '/legal/shipping-policy' },
      { label: 'Cancellation Policy', to: '/legal/cancellation-policy' },
    ],
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050506] border-t border-white/[0.08] mt-14 pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <NoidLogo size="lg" />
            </Link>
            <p className="text-sm text-noid-secondary leading-relaxed max-w-xs">
              Identity beyond reality. Precision metal NFC hardware, Orbit digital profiles, and techwear engineered for Gen Z creators and founders.
            </p>
            <div className="space-y-2 text-xs text-noid-secondary">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-noid-red" />
                <span>support@noid.store</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-noid-red" />
                <span>+91 80471 00912</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-noid-red" />
                <span>Indiranagar Studio, Bengaluru, India</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Youtube, label: 'YouTube' },
                { icon: Twitter, label: 'X / Twitter' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#social"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-noid-secondary hover:text-white hover:border-noid-red/60 transition"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLS.map((col) => (
              <div key={col.heading}>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-3.5">
                  {col.heading}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[13px] text-noid-secondary hover:text-noid-redBright transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-noid-muted">
          <p>© {new Date().getFullYear()} NOID Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-2 text-noid-secondary">
            <ShieldCheck className="w-4 h-4 text-noid-greenText" />
            <span>TLS 1.3 Encrypted Checkout • UPI • Cards • COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
