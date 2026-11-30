'use client';

import Link from 'next/link';
import Icon from './Icon';
import { COMPANY, PRODUCTS } from '@/lib/data';

// Replace with Ashwanthika's portfolio / LinkedIn / website URL
const DESIGNER_URL = 'https://www.linkedin.com/in/ashwanthika-govindaraja-49a084271/';

export default function Footer() {
  const phones = COMPANY.phones || [COMPANY.phone, COMPANY.phone2].filter(Boolean);
  const emails = COMPANY.emails || [COMPANY.email, COMPANY.supportEmail].filter(Boolean);

  return (
    <footer className="ftr">
      <div className="ftr-top-accent" aria-hidden="true" />

      <div className="wrap ftr-grid">
        {/* Column 1: Brand */}
        <div className="ftr-col ftr-brand">
          <img src="/images/logo.png" alt="Magnova" className="ftr-logo" />
          <p className="ftr-tagline">
            Design | Manufacture | Supply of Magnetic Components for industrial,
            renewable and power electronics applications.
          </p>
        </div>

        {/* Column 2: Company */}
        <div className="ftr-col">
          <h4>Company</h4>
          <ul className="ftr-list">
            <li><Link href="/profile">Profile</Link></li>
            <li><Link href="/online-store">Online Store</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/assistance">Need Assistance?</Link></li>
          </ul>
        </div>

        {/* Column 3: Products */}
        <div className="ftr-col">
          <h4>Products</h4>
          <ul className="ftr-list">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className="ftr-col ftr-contact">
          <h4>Contact Us</h4>

          <div className="ftr-contact-item">
            <span className="ftr-ico">
              <Icon name="pin" size={15} className="" />
            </span>
            <span>
              {COMPANY.legalName}, {COMPANY.address}
            </span>
          </div>

          <div className="ftr-contact-group">
            {phones.map((ph) => (
              <a
                key={ph}
                href={`tel:${ph.replace(/\s+/g, '')}`}
                className="ftr-contact-item ftr-contact-link"
              >
                <span className="ftr-ico">
                  <Icon name="phone" size={14} className="" />
                </span>
                <span>{ph}</span>
              </a>
            ))}
          </div>

          <div className="ftr-contact-group">
            {emails.map((em) => (
              <a
                key={em}
                href={`mailto:${em}`}
                className="ftr-contact-item ftr-contact-link"
              >
                <span className="ftr-ico">
                  <Icon name="mail" size={14} className="" />
                </span>
                <span>{em}</span>
              </a>
            ))}
          </div>

          <Link href="/enquiry" className="ftr-enq-btn">
            <span>Enquiry Now</span>
            <Icon name="right" size={15} className="" />
          </Link>
        </div>
      </div>

      <div className="ftr-bot-wrap">
        <div className="bot">
          <span className="bot-copy">
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </span>

          <nav className="bot-legal" aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <span className="bot-sep" aria-hidden="true">|</span>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </nav>

          <span className="bot-credit">
            Designed with ❤️ by{' '}
            <a href={DESIGNER_URL} target="_blank" rel="noopener noreferrer">
              Ashwanthika Govindaraja
            </a>
          </span>
        </div>
      </div>

      <style jsx global>{`
        .ftr {
          position: relative;
          background: radial-gradient(circle at 85% 15%, #2e1a0d 0%, #190e07 72%) !important;
          color: #e8dccb;
          line-height: 1.6;
          overflow: hidden;
        }

        .ftr-top-accent {
          height: 3px;
          width: 100%;
          background: linear-gradient(90deg, #7a2a0c 0%, #eb5e01 50%, #f5a642 100%);
        }

        .ftr .wrap.ftr-grid {
          max-width: 1240px !important;
          margin: 0 auto;
          padding: 52px 24px 42px !important;
          display: grid !important;
          grid-template-columns: 1.35fr 0.85fr 1fr 1.45fr !important;
          gap: 36px !important;
          align-items: start;
        }

        .ftr-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          min-width: 0;
        }

        .ftr-logo {
          height: 46px !important;
          width: auto;
          object-fit: contain;
        }

        .ftr-tagline {
          font-size: 14px;
          line-height: 1.68;
          color: #cbbba8;
          max-width: 300px;
        }

        .ftr h4 {
          position: relative;
          margin: 0 0 6px !important;
          padding-bottom: 10px;
          font-size: 16.5px;
          font-weight: 700;
          letter-spacing: 0.3px;
          color: #ffffff !important;
        }

        .ftr h4::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 34px;
          height: 2.5px;
          border-radius: 2px;
          background: var(--orange, #eb5e01);
        }

        .ftr-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 9px;
          width: 100%;
          margin: 0;
          padding: 0;
        }

        .ftr-list li a {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 14px;
          color: #dfd1bf;
          text-decoration: none !important;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .ftr-list li a::before {
          content: '›';
          color: var(--orange, #eb5e01);
          font-size: 16px;
          font-weight: 700;
          line-height: 1;
          transition: transform 0.2s ease;
        }

        .ftr-list li a:hover {
          color: #ffffff;
          transform: translateX(4px);
        }

        .ftr-contact-group {
          display: flex;
          flex-direction: column;
          gap: 9px;
          width: 100%;
        }

        .ftr-contact-item {
          display: flex !important;
          align-items: flex-start;
          gap: 11px;
          font-size: 14px;
          line-height: 1.5;
          color: #dfd1bf;
          text-decoration: none !important;
          overflow-wrap: anywhere;
        }

        .ftr-contact-link {
          align-items: center;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .ftr-contact-link:hover {
          color: #ffffff !important;
          transform: translateX(3px);
        }

        .ftr-ico {
          flex: 0 0 28px;
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: rgba(235, 94, 1, 0.14);
          border: 1px solid rgba(235, 94, 1, 0.35);
          color: #ff8c38;
          display: grid;
          place-items: center;
          margin-top: 1px;
        }

        .ftr-enq-btn {
          margin-top: 6px;
          display: inline-flex !important;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 9px;
          background: linear-gradient(180deg, #f27a1a 0%, #c9500a 100%);
          border: 1px solid #f59c42;
          color: #ffffff !important;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none !important;
          box-shadow: 0 4px 14px rgba(235, 94, 1, 0.32);
          transition: filter 0.2s ease, transform 0.2s ease;
        }

        .ftr-enq-btn:hover {
          filter: brightness(1.08);
          transform: translateY(-2px);
        }

        .ftr-bot-wrap {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(0, 0, 0, 0.22);
        }

        .ftr .bot {
          max-width: 1240px !important;
          margin: 0 auto;
          padding: 18px 24px !important;
          border-top: 0 !important;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px 24px;
          flex-wrap: wrap;
          font-size: 13.5px;
          color: #c5b4a2;
        }

        .bot-legal {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .bot-legal a:hover {
          color: #ff9e4d !important;
        }

        .bot-sep {
          opacity: 0.35;
        }

        .bot-credit a {
          color: #ffffff !important;
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .bot-credit a:hover {
          color: #ff9e4d !important;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .ftr .wrap.ftr-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 32px 28px !important;
            padding: 44px 20px 36px !important;
          }
        }

        /* Compact 2-Column Mobile Grid */
        @media (max-width: 600px) {
          .ftr .wrap.ftr-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 18px 14px !important;
            padding: 24px 16px 20px !important;
          }

          /* Brand spans full width cleanly at top */
          .ftr-brand {
            grid-column: 1 / -1;
            gap: 6px;
            padding-bottom: 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          }

          .ftr-logo {
            height: 36px !important;
          }

          .ftr-tagline {
            max-width: none;
            font-size: 12.5px;
            line-height: 1.45;
          }

          /* Company & Products sit side-by-side in 2 columns */
          .ftr-col {
            gap: 8px;
          }

          .ftr h4 {
            font-size: 14px;
            margin: 0 0 2px !important;
            padding-bottom: 6px;
          }

          .ftr h4::after {
            width: 24px;
            height: 2px;
          }

          .ftr-list {
            gap: 5px;
          }

          .ftr-list li a {
            font-size: 12.5px;
            line-height: 1.35;
          }

          /* Contact spans full width in a compact 2-col sub-grid */
          .ftr-contact {
            grid-column: 1 / -1;
            display: grid !important;
            grid-template-columns: repeat(2, 1fr);
            gap: 8px 10px;
            padding-top: 12px;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
          }

          .ftr-contact h4,
          .ftr-contact > .ftr-contact-item:first-of-type {
            grid-column: 1 / -1;
          }

          .ftr-contact-group {
            gap: 6px;
          }

          .ftr-contact-item {
            font-size: 12px;
            line-height: 1.35;
            gap: 7px;
          }

          .ftr-ico {
            flex: 0 0 22px;
            width: 22px;
            height: 22px;
            border-radius: 6px;
          }

          .ftr-enq-btn {
            grid-column: 1 / -1;
            margin-top: 4px;
            padding: 8px 14px;
            font-size: 13px;
            width: 100%;
            justify-content: center;
          }

          .ftr .bot {
            flex-direction: column;
            justify-content: center;
            text-align: center;
            gap: 6px;
            font-size: 12px;
            padding: 14px 14px 18px !important;
          }

          .bot-legal {
            justify-content: center;
            flex-wrap: wrap;
            gap: 8px;
          }
        }
      `}</style>
    </footer>
  );
}