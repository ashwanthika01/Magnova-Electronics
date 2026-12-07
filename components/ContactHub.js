'use client';

import { useState } from 'react';
import EnquiryForm from './EnquiryForm';
import Icon from './Icon';
import { COMPANY } from '@/lib/data';

export default function ContactHub() {
  const [copied, setCopied] = useState('');

  const phones = COMPANY.phones || [COMPANY.phone, COMPANY.phone2].filter(Boolean);
  const emails = COMPANY.emails || [COMPANY.email, COMPANY.supportEmail].filter(Boolean);
  const primaryPhoneHref = `tel:${(phones[0] || '').replace(/\s+/g, '')}`;
  const primaryEmailHref = `mailto:${emails[0] || ''}`;
  const mapDirectionsHref =
    'https://www.openstreetmap.org/?mlat=11.1585&mlon=76.9465#map=17/11.1585/76.9465';

  const handleCopy = (e, text) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(''), 1800);
    }
  };

  return (
    <section className="sec ct-sec">
      <div className="ct-bg-orb ct-orb-1" aria-hidden="true" />
      <div className="ct-bg-orb ct-orb-2" aria-hidden="true" />

      <div className="wrap ct-wrap">
        {/* Compact One-Tap Action Strip (Mobile & Tablet) */}
        <div className="ct-quick-bar" aria-label="Quick contact actions">
          <a href={primaryPhoneHref} className="ct-qbtn primary">
            <Icon name="phone" size={16} className="" />
            <span>Call Now</span>
          </a>
          <a href={primaryEmailHref} className="ct-qbtn dark">
            <Icon name="mail" size={16} className="" />
            <span>Email Us</span>
          </a>
          <a
            href={mapDirectionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ct-qbtn"
          >
            <Icon name="pin" size={16} className="" />
            <span>Directions</span>
          </a>
        </div>

        {/* Main Split Layout: Elevated Enquiry Form + Bento Info Grid */}
        <div className="ct-layout">
          {/* Left: Styled Enquiry Card */}
          <div className="card ct-form-card ct-anim" style={{ '--d': '0ms' }}>
            <div className="ct-form-head">
              <div className="ct-fh-top">
                <span className="ct-fh-ico">
                  <Icon name="mail" size={22} className="" />
                </span>
                <div>
                  <h2>Send an Enquiry</h2>
                  <p>Share your requirements and our engineering team will respond promptly.</p>
                </div>
              </div>
              <div className="ct-live-pill">
                <span className="ct-pulse-dot" />
                <span>Fast Engineering Response</span>
              </div>
            </div>
            <EnquiryForm variant="contact" />
          </div>

          {/* Right: Compact Brown, Orange & White Bento Grid */}
          <div className="ct-bento">
            {/* Tile 1: Dark Brown Signature Registered Office Card with Facility Thumbnail */}
            <div className="ct-tile ct-dark-tile ct-span-2 ct-anim" style={{ '--d': '80ms' }}>
              <div className="ct-office-grid">
                <div className="ct-office-info">
                  <div className="ct-tile-head">
                    <span className="ct-ico orange-solid">
                      <Icon name="pin" size={19} className="" />
                    </span>
                    <div>
                      <h3>Registered Office</h3>
                      <span className="ct-tag light">{COMPANY.legalName}</span>
                    </div>
                  </div>

                  <p className="ct-val light">{COMPANY.address}</p>

                  <a
                    href={`https://${COMPANY.web.replace(/^https?:\/\//, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-web-pill"
                  >
                    <Icon name="globe" size={14} className="" />
                    <span>{COMPANY.web}</span>
                  </a>
                </div>

                <div className="ct-office-thumb">
                  <img src="/images/facility.jpg" alt="Magnova manufacturing facility" />
                </div>
              </div>
            </div>

            {/* Tile 2: Direct Phone Numbers (White + Orange Accent) */}
            <div className="ct-tile ct-accent-top ct-anim" style={{ '--d': '150ms' }}>
              <div className="ct-tile-head">
                <span className="ct-ico">
                  <Icon name="phone" size={18} className="" />
                </span>
                <h3>Call Us</h3>
              </div>
              <div className="ct-links">
                {phones.map((ph) => (
                  <div key={ph} className="ct-chip-row">
                    <a href={`tel:${ph.replace(/\s+/g, '')}`} className="ct-chip-link">
                      {ph}
                    </a>
                    <button
                      type="button"
                      className="ct-copy-btn"
                      onClick={(e) => handleCopy(e, ph)}
                      title="Copy phone number"
                      aria-label={`Copy ${ph}`}
                    >
                      {copied === ph ? '✓' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tile 3: Working Hours (White + Brown Accent) */}
            <div className="ct-tile ct-brown-top ct-anim" style={{ '--d': '210ms' }}>
              <div className="ct-tile-head">
                <span className="ct-ico brown-tint">
                  <Icon name="clock" size={18} className="" />
                </span>
                <h3>Working Hours</h3>
              </div>
              <div className="ct-hours">
                {COMPANY.hours.map(([day, time]) => (
                  <div key={day} className="ct-hr-row">
                    <span className="ct-day">{day}</span>
                    <span className={`ct-time ${time === 'Closed' ? 'closed' : ''}`}>
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tile 4: Email & Technical Support */}
            <div className="ct-tile ct-span-2 ct-anim" style={{ '--d': '270ms' }}>
              <div className="ct-tile-head">
                <span className="ct-ico">
                  <Icon name="headset" size={18} className="" />
                </span>
                <div>
                  <h3>Sales &amp; Technical Support</h3>
                  <span className="ct-tag">Direct inbox for quotes, datasheets &amp; product support</span>
                </div>
              </div>
              <div className="ct-mail-grid">
                {emails.map((em) => (
                  <div key={em} className="ct-mail-card">
                    <a href={`mailto:${em}`} className="ct-mail-link">
                      <Icon name="mail" size={15} className="" />
                      <span>{em}</span>
                    </a>
                    <button
                      type="button"
                      className="ct-copy-btn"
                      onClick={(e) => handleCopy(e, em)}
                      title="Copy email"
                      aria-label={`Copy ${em}`}
                    >
                      {copied === em ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tile 5: Clean Full-Width Location Map Card */}
            <div className="ct-tile ct-span-2 ct-map-card ct-anim" style={{ '--d': '330ms' }}>
              <div className="ct-map-bar">
                <div className="ct-map-title">
                  <span className="ct-map-dot" />
                  <span>Location Map · Coimbatore, Tamil Nadu</span>
                </div>
                <a
                  href={mapDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-map-btn"
                >
                  <span>Get Directions</span>
                  <Icon name="right" size={14} className="" />
                </a>
              </div>
              <div className="ct-map-frame">
                <iframe
                  title="Magnova location"
                  loading="lazy"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=76.9390%2C11.1530%2C76.9540%2C11.1640&layer=mapnik&marker=11.1585%2C76.9465"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .ct-sec {
          position: relative;
          padding-top: 34px;
          overflow: hidden;
        }

        .ct-wrap {
          position: relative;
          z-index: 2;
        }

        .ct-bg-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(70px);
          pointer-events: none;
          z-index: 1;
        }

        .ct-orb-1 {
          width: 340px;
          height: 340px;
          top: -60px;
          right: -90px;
          background: rgba(235, 94, 1, 0.12);
        }

        .ct-orb-2 {
          width: 300px;
          height: 300px;
          bottom: 20px;
          left: -100px;
          background: rgba(77, 16, 15, 0.08);
        }

        @keyframes ctFadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .ct-anim {
          opacity: 0;
          animation: ctFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: var(--d, 0ms);
        }

        .ct-quick-bar {
          display: none;
        }

        .ct-layout {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 28px;
          align-items: start;
        }

        /* Elevated Enquiry Form Card */
        .ct-form-card {
          background: #ffffff;
          border: 1.5px solid #ecc6a8;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 14px 34px rgba(49, 25, 11, 0.1);
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .ct-form-card:hover {
          border-color: var(--orange, #eb5e01);
          box-shadow: 0 18px 40px rgba(49, 25, 11, 0.14);
        }

        .ct-form-head {
          background: linear-gradient(125deg, #31190b 0%, #5c270c 55%, #d95b0d 100%);
          color: #ffffff;
          padding: 20px 24px;
          border-bottom: 3px solid var(--orange, #eb5e01);
        }

        .ct-fh-top {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .ct-fh-ico {
          flex: 0 0 42px;
          width: 42px;
          height: 42px;
          border-radius: 11px;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #ffb876;
          display: grid;
          place-items: center;
        }

        .ct-form-head h2 {
          margin: 0;
          font-size: 21px;
          color: #ffffff;
        }

        .ct-form-head p {
          margin: 3px 0 0;
          font-size: 13px;
          color: #fbe5d2;
          line-height: 1.45;
        }

        .ct-live-pill {
          margin-top: 12px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 4px 12px;
          border-radius: 99px;
          background: rgba(0, 0, 0, 0.28);
          border: 1px solid rgba(255, 190, 123, 0.3);
          font-size: 11.5px;
          font-weight: 700;
          color: #ffd3a8;
        }

        @keyframes ctPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.45);
            opacity: 0.55;
          }
        }

        .ct-pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          animation: ctPulse 1.8s infinite ease-in-out;
        }

        /* Bento Grid */
        .ct-bento {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .ct-span-2 {
          grid-column: 1 / -1;
        }

        .ct-tile {
          position: relative;
          background: #ffffff;
          border: 1.5px solid var(--line, #f0d2bd);
          border-radius: 15px;
          padding: 18px 20px;
          box-shadow: 0 6px 20px rgba(49, 25, 11, 0.05);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .ct-tile:hover {
          transform: translateY(-3px);
          border-color: var(--orange, #eb5e01);
          box-shadow: 0 14px 28px rgba(235, 94, 1, 0.13);
        }

        .ct-accent-top {
          border-top: 3.5px solid var(--orange, #eb5e01);
        }

        .ct-brown-top {
          border-top: 3.5px solid var(--dark, #31190b);
        }

        /* Rich Dark Brown Signature Office Card */
        .ct-dark-tile {
          background: linear-gradient(135deg, #31190b 0%, #4d240f 65%, #693012 100%);
          border-color: #c96a24;
          color: #ffffff;
          box-shadow: 0 10px 26px rgba(49, 25, 11, 0.22);
        }

        .ct-dark-tile h3 {
          color: #ffffff !important;
        }

        .ct-office-grid {
          display: grid;
          grid-template-columns: 1.35fr 0.85fr;
          gap: 16px;
          align-items: center;
        }

        .ct-office-thumb {
          border-radius: 11px;
          overflow: hidden;
          border: 1.5px solid rgba(255, 190, 123, 0.35);
          aspect-ratio: 16 / 10;
        }

        .ct-office-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .ct-dark-tile:hover .ct-office-thumb img {
          transform: scale(1.05);
        }

        .ct-tile-head {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
        }

        .ct-tile-head h3 {
          margin: 0;
          font-size: 16.5px;
          font-weight: 700;
          color: var(--maroon, #4d100f);
        }

        .ct-tag {
          display: block;
          font-size: 12.5px;
          color: var(--muted, #6b5649);
          margin-top: 1px;
        }

        .ct-tag.light {
          color: #ffbe7b;
          font-weight: 600;
        }

        .ct-ico {
          flex: 0 0 38px;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #fff1e6;
          border: 1px solid #f7d4b8;
          color: var(--orange, #eb5e01);
          display: grid;
          place-items: center;
          transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
        }

        .ct-tile:hover .ct-ico {
          transform: scale(1.08) rotate(-4deg);
        }

        .ct-ico.orange-solid {
          background: var(--grad, linear-gradient(180deg, #f27a1a, #c9500a));
          border-color: #ffab5e;
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(235, 94, 1, 0.35);
        }

        .ct-ico.brown-tint {
          background: #f5ebe2;
          border-color: #dec4af;
          color: var(--dark, #31190b);
        }

        .ct-val.light {
          color: #f7e6d7;
          font-size: 14px;
          margin: 0 0 12px;
        }

        .ct-web-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 12px;
          border-radius: 99px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 190, 123, 0.4);
          font-size: 12.5px;
          font-weight: 700;
          color: #ffffff;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .ct-web-pill:hover {
          background: var(--orange, #eb5e01);
          border-color: var(--orange, #eb5e01);
          transform: translateY(-1px);
        }

        .ct-links {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ct-chip-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          padding: 6px 8px 6px 12px;
          border-radius: 10px;
          background: var(--card, #fdf9f4);
          border: 1px solid var(--line, #f0d2bd);
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .ct-chip-row:hover {
          background: #fff1e6;
          border-color: var(--orange, #eb5e01);
        }

        .ct-chip-link {
          font-size: 13.5px;
          font-weight: 700;
          color: var(--maroon, #4d100f);
        }

        .ct-chip-link:hover {
          color: var(--orange, #eb5e01);
        }

        .ct-copy-btn {
          flex: 0 0 auto;
          padding: 4px 9px;
          border-radius: 7px;
          border: 1px solid #e6c6ad;
          background: #ffffff;
          color: var(--brown, #7a2a0c);
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
        }

        .ct-copy-btn:hover {
          background: var(--dark, #31190b);
          border-color: var(--dark, #31190b);
          color: #ffffff;
        }

        .ct-hours {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .ct-hr-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          padding-bottom: 6px;
          border-bottom: 1px dashed #eed7c5;
        }

        .ct-hr-row:last-child {
          border-bottom: 0;
          padding-bottom: 0;
        }

        .ct-day {
          font-weight: 700;
          color: var(--dark, #31190b);
        }

        .ct-time {
          color: var(--muted, #6b5649);
          font-weight: 600;
        }

        .ct-time.closed {
          color: #c93b1e;
          font-weight: 700;
        }

        .ct-mail-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }

        .ct-mail-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 9px 10px 9px 12px;
          border-radius: 10px;
          background: var(--card, #fdf9f4);
          border: 1px solid var(--line, #f0d2bd);
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .ct-mail-card:hover {
          background: #fff1e6;
          border-color: var(--orange, #eb5e01);
        }

        .ct-mail-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--brown, #7a2a0c);
          overflow-wrap: anywhere;
        }

        .ct-mail-link svg {
          flex: 0 0 auto;
          color: var(--orange, #eb5e01);
        }

        .ct-mail-link:hover {
          color: var(--orange, #eb5e01);
        }

        /* Clean Full-Width Location Map Card */
        .ct-map-card {
          padding: 0;
          overflow: hidden;
        }

        .ct-map-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 18px;
          background: var(--card, #fdf9f4);
          border-bottom: 1px solid var(--line, #f0d2bd);
        }

        .ct-map-title {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
          font-weight: 700;
          color: var(--maroon, #4d100f);
        }

        .ct-map-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--orange, #eb5e01);
          box-shadow: 0 0 0 3px rgba(235, 94, 1, 0.2);
        }

        .ct-map-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 13px;
          border-radius: 8px;
          background: var(--grad, linear-gradient(180deg, #f27a1a, #c9500a));
          color: #ffffff;
          font-size: 12.5px;
          font-weight: 700;
          box-shadow: 0 2px 8px rgba(235, 94, 1, 0.25);
          transition: filter 0.2s ease, transform 0.2s ease;
        }

        .ct-map-btn:hover {
          filter: brightness(1.08);
          transform: translateY(-1px);
        }

        .ct-map-frame {
          width: 100%;
          height: 210px;
          background: #f5ebe2;
        }

        .ct-map-frame iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
        }

        /* ================= TABLET & MOBILE ================= */
        @media (max-width: 960px) {
          .ct-quick-bar {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
            margin-bottom: 18px;
          }

          .ct-qbtn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 11px 8px;
            border-radius: 11px;
            background: #ffffff;
            border: 1.5px solid var(--line, #f0d2bd);
            color: var(--maroon, #4d100f);
            font-size: 13px;
            font-weight: 700;
            box-shadow: 0 4px 12px rgba(49, 25, 11, 0.06);
            transition: transform 0.18s ease;
          }

          .ct-qbtn:active {
            transform: scale(0.96);
          }

          .ct-qbtn.primary {
            background: var(--grad, linear-gradient(180deg, #f27a1a, #c9500a));
            border-color: var(--orange, #eb5e01);
            color: #ffffff;
          }

          .ct-qbtn.dark {
            background: var(--dark, #31190b);
            border-color: #7a3e1d;
            color: #ffffff;
          }

          .ct-layout {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        /* Compact Mobile Bento Layout */
        @media (max-width: 600px) {
          .ct-sec {
            padding-top: 20px;
          }

          .ct-form-head {
            padding: 16px 18px;
          }

          .ct-form-head h2 {
            font-size: 18.5px;
          }

          .ct-bento {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }

          .ct-tile {
            padding: 13px 12px;
            border-radius: 12px;
          }

          .ct-office-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .ct-office-thumb {
            aspect-ratio: 16 / 8;
          }

          .ct-tile-head {
            gap: 8px;
            margin-bottom: 8px;
          }

          .ct-ico {
            flex: 0 0 30px;
            width: 30px;
            height: 30px;
            border-radius: 8px;
          }

          .ct-tile-head h3 {
            font-size: 14px;
          }

          .ct-tag {
            font-size: 11.5px;
          }

          .ct-val.light {
            font-size: 13px;
            margin-bottom: 10px;
          }

          .ct-chip-row {
            padding: 5px 6px 5px 8px;
          }

          .ct-chip-link {
            font-size: 11.5px;
          }

          .ct-copy-btn {
            padding: 3px 6px;
            font-size: 10px;
          }

          .ct-hr-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 1px;
            font-size: 11.5px;
            padding-bottom: 4px;
          }

          .ct-mail-grid {
            grid-template-columns: 1fr;
            gap: 7px;
          }

          .ct-mail-card {
            padding: 7px 8px 7px 10px;
          }

          .ct-mail-link {
            font-size: 12px;
          }

          .ct-map-card {
            padding: 0;
          }

          .ct-map-bar {
            padding: 10px 12px;
          }

          .ct-map-title {
            font-size: 12.5px;
          }

          .ct-map-btn {
            padding: 5px 10px;
            font-size: 11.5px;
          }

          .ct-map-frame {
            height: 175px;
          }
        }
      `}</style>
    </section>
  );
}