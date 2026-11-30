'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Banner, Crumbs } from '@/components/PageBanner';

const SERVICES_NAV = [
  {
    label: 'Design Support for Magnetics',
    shortLabel: 'Design Support',
    href: '/engineering-services/design-support-for-magnetics',
    icon: 'wrench',
    active: true,
  },
  {
    label: 'PPAP Support for any Engineering Product',
    shortLabel: 'PPAP Support',
    href: '/engineering-services/ppap-support',
    icon: 'check',
  },
  {
    label: 'SOP Preparation',
    shortLabel: 'SOP Preparation',
    href: '/engineering-services/sop-preparation',
    icon: 'layers',
  },
  {
    label: 'Lean Line Setup',
    shortLabel: 'Lean Line Setup',
    href: '/engineering-services/lean-line-setup',
    icon: 'gear',
  },
  {
    label: 'Identification of NVA and Propose / Implement Automation',
    shortLabel: 'NVA & Automation',
    href: '/engineering-services/nva-automation',
    icon: 'cpu',
  },
];

const COVERAGE_STEPS = [
  { label: 'Requirement Analysis', icon: 'search', phase: 'concept' },
  { label: 'Magnetic Design & Calculation', icon: 'cpu', phase: 'concept' },
  { label: 'Simulation & Performance Validation', icon: 'trend', phase: 'concept' },
  { label: 'Prototype Development', icon: 'gear', phase: 'prototype' },
  { label: 'Design Optimisation (Cost, Size, Efficiency)', icon: 'sliders', phase: 'prototype' },
  { label: 'Production Readiness Support', icon: 'check', phase: 'production' },
];

const KEY_BENEFITS = [
  'Application-specific optimised designs',
  'Improved efficiency and lower losses',
  'Compact and reliable solutions',
  'Cost-effective and manufacturable design',
  'Faster time to market',
];

const DELIVERABLES = [
  'Design calculation & component specification',
  'Simulation results & performance reports',
  'Prototype samples',
  'Detailed drawing & build specification',
  'Design review & recommendations',
];

const SECTION_FILTERS = [
  { id: 'all', label: 'All Overview' },
  { id: 'scope', label: 'Design Scope (6)' },
  { id: 'benefits', label: 'Key Benefits' },
  { id: 'deliverables', label: 'Deliverables' },
];

const STAGE_FILTERS = [
  { id: 'all', label: 'All Stages' },
  { id: 'concept', label: 'Concept & Simulation' },
  { id: 'prototype', label: 'Prototype & Optimise' },
  { id: 'production', label: 'Production Ready' },
];

export default function DesignSupportForMagnetics() {
  const [sectionFilter, setSectionFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');

  const visibleSteps =
    stageFilter === 'all'
      ? COVERAGE_STEPS
      : COVERAGE_STEPS.filter((item) => item.phase === stageFilter);

  const showScope = sectionFilter === 'all' || sectionFilter === 'scope';
  const showBenefits = sectionFilter === 'all' || sectionFilter === 'benefits';
  const showDeliverables = sectionFilter === 'all' || sectionFilter === 'deliverables';

  return (
    <>
      <Banner
        kicker="Engineering Services"
        title="Design Support for Magnetics"
        sub="From Concept to Production – Optimised, Reliable and Cost-Effective Magnetic Solutions"
        img="/images/banner-toroid.jpg"
      />
      <Crumbs
        trail={[
          ['Engineering Services', '/engineering-services'],
          ['Design Support for Magnetics'],
        ]}
      />

      <section className="sec es-sec">
        <div className="wrap es-layout">
          {/* Left Sidebar (Desktop) / Wrapped Service Filter Pills (Mobile) */}
          <aside className="es-side" aria-label="Engineering Services">
            <div className="es-side-card">
              <div className="es-side-hd">
                <span className="es-side-ico">
                  <Icon name="gear" size={18} className="" />
                </span>
                <span>Engineering Services</span>
              </div>

              <nav className="es-nav">
                {SERVICES_NAV.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`es-nav-link ${item.active ? 'on' : ''}`}
                    aria-current={item.active ? 'page' : undefined}
                  >
                    <span className="es-nav-ico">
                      <Icon name={item.icon} size={17} className="" />
                    </span>
                    <span className="es-nav-full">{item.label}</span>
                    <span className="es-nav-short">{item.shortLabel}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Right Main Content */}
          <div className="es-main">
            {/* Top Intro + Magnetic Components Showcase */}
            <div className="es-intro">
              <div className="es-intro-copy">
                <h2 className="es-h2">Design Support for Magnetics</h2>
                <p>
                  We provide end-to-end design and development support for magnetic components,
                  tailored to your electrical, thermal, mechanical and regulatory requirements. Our
                  engineering team works with you from concept, design and simulation to prototype
                  and production, ensuring optimal performance, reliability and cost.
                </p>
              </div>

              <div className="es-intro-img">
                <img
                  src="/images/hero-products.jpg"
                  alt="Custom Toroidal, High Frequency, and Current Transformers"
                />
              </div>
            </div>

            {/* Interactive Section Filter Buttons */}
            <div className="es-filter-bar" role="tablist" aria-label="Filter Design Support sections">
              <span className="es-filter-label">
                <Icon name="sliders" size={14} className="" /> Filter:
              </span>
              <div className="es-filter-pills">
                {SECTION_FILTERS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={sectionFilter === tab.id}
                    className={`es-fpill ${sectionFilter === tab.id ? 'on' : ''}`}
                    onClick={() => setSectionFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Section 2: Our Design Support Covers (6-Card Process Strip with Stage Filter Buttons) */}
            {showScope && (
              <div className="es-block">
                <div className="es-block-head">
                  <h3 className="es-h3" style={{ marginBottom: 0 }}>
                    Our Design Support Covers
                  </h3>
                  <div className="es-sub-filters">
                    {STAGE_FILTERS.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        className={`es-spill ${stageFilter === st.id ? 'on' : ''}`}
                        onClick={() => setStageFilter(st.id)}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="es-cover-grid">
                  {visibleSteps.map((step, idx) => (
                    <div className="es-cover-card" key={step.label}>
                      <span className="es-step-num">0{idx + 1}</span>
                      <div className="es-cover-ico">
                        <Icon name={step.icon} size={22} className="" />
                      </div>
                      <div className="es-cover-lbl">{step.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 3: Key Benefits + Typical Deliverables + Enquiry CTA Card */}
            {(showBenefits || showDeliverables) && (
              <div
                className={`es-bottom-grid ${
                  !showBenefits || !showDeliverables ? 'single-info' : ''
                }`}
              >
                {showBenefits && (
                  <div className="es-info-col">
                    <h3 className="es-h3">Key Benefits</h3>
                    <ul className="es-list benefits">
                      {KEY_BENEFITS.map((b) => (
                        <li key={b}>
                          <span className="es-chk">
                            <Icon name="check" size={14} className="" />
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {showDeliverables && (
                  <div className="es-info-col">
                    <h3 className="es-h3">Typical Deliverables</h3>
                    <ul className="es-list deliverables">
                      {DELIVERABLES.map((d) => (
                        <li key={d}>
                          <span className="es-doc">
                            <Icon name="layers" size={14} className="" />
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Need Design Support CTA Card */}
                <div className="es-cta-box">
                  <div className="es-cta-ico">
                    <Icon name="mail" size={24} className="" />
                  </div>
                  <h4>Need Design Support?</h4>
                  <p>Share your requirements with our engineering team.</p>
                  <Link href="/assistance" className="btn es-cta-btn">
                    <span>Enquiry Now</span>
                    <Icon name="right" size={15} className="" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <style>{`
          .es-sec {
            padding-top: 28px;
            overflow-x: hidden;
          }

          .es-layout {
            display: grid;
            grid-template-columns: 270px minmax(0, 1fr);
            gap: 28px;
            align-items: start;
          }

          .es-side,
          .es-main {
            min-width: 0;
            max-width: 100%;
          }

          /* Left Sidebar Card */
          .es-side-card {
            background: #ffffff;
            border: 1.5px solid var(--line, #f0d2bd);
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 8px 24px rgba(49, 25, 11, 0.06);
          }

          .es-side-hd {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 14px 16px;
            background: linear-gradient(125deg, #31190b 0%, #692d0e 65%, #d95b0d 100%);
            color: #ffffff;
            font-size: 15.5px;
            font-weight: 700;
            border-bottom: 2.5px solid var(--orange, #eb5e01);
          }

          .es-side-ico {
            width: 30px;
            height: 30px;
            border-radius: 8px;
            background: rgba(255, 255, 255, 0.14);
            display: grid;
            place-items: center;
            color: #ffbe7b;
            flex: 0 0 auto;
          }

          .es-nav {
            display: flex;
            flex-direction: column;
            padding: 8px;
            gap: 6px;
          }

          .es-nav-link {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 11px 12px;
            border-radius: 10px;
            font-size: 13.5px;
            font-weight: 600;
            line-height: 1.35;
            color: var(--text, #2a1a12);
            border: 1px solid transparent;
            transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
          }

          .es-nav-short {
            display: none;
          }

          .es-nav-link:hover {
            background: #fff4eb;
            color: var(--orange, #eb5e01);
            border-color: #f7d5ba;
          }

          .es-nav-link.on {
            background: linear-gradient(135deg, #fff1e6 0%, #ffe3cc 100%);
            border-color: #f2a974;
            color: var(--maroon, #4d100f);
            font-weight: 700;
            box-shadow: 0 3px 10px rgba(235, 94, 1, 0.1);
          }

          .es-nav-ico {
            flex: 0 0 30px;
            width: 30px;
            height: 30px;
            border-radius: 8px;
            background: #fdf6ef;
            border: 1px solid #f0d7c3;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
          }

          .es-nav-link.on .es-nav-ico {
            background: var(--orange, #eb5e01);
            border-color: var(--orange, #eb5e01);
            color: #ffffff;
          }

          /* Section Headings with Signature Left Orange Bar */
          .es-h2,
          .es-h3 {
            position: relative;
            padding-left: 13px;
            color: var(--maroon, #4d100f);
            font-weight: 800;
            margin: 0 0 12px;
            overflow-wrap: anywhere;
          }

          .es-h2 {
            font-size: 24px;
            line-height: 1.25;
          }

          .es-h3 {
            font-size: 18px;
            line-height: 1.3;
          }

          .es-h2::before,
          .es-h3::before {
            content: '';
            position: absolute;
            left: 0;
            top: 3px;
            bottom: 3px;
            width: 4px;
            border-radius: 4px;
            background: var(--orange, #eb5e01);
          }

          /* Top Intro Split */
          .es-intro {
            display: grid;
            grid-template-columns: 1.25fr 0.85fr;
            gap: 20px;
            align-items: center;
            margin-bottom: 20px;
          }

          .es-intro-copy p {
            margin: 0;
            font-size: 14.5px;
            line-height: 1.65;
            color: var(--text, #2a1a12);
          }

          .es-intro-img {
            border-radius: 14px;
            overflow: hidden;
            border: 1.5px solid var(--line, #f0d2bd);
            background: #ffffff;
            box-shadow: 0 8px 22px rgba(49, 25, 11, 0.08);
          }

          .es-intro-img img {
            width: 100%;
            height: 185px;
            object-fit: cover;
            display: block;
          }

          /* Filter Bars */
          .es-filter-bar {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            background: #fff8f2;
            border: 1.5px solid #f0d2bd;
            border-radius: 12px;
            padding: 10px 14px;
            margin-bottom: 22px;
          }

          .es-filter-label {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            font-size: 12.5px;
            font-weight: 800;
            color: var(--maroon, #4d100f);
          }

          .es-filter-pills,
          .es-sub-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 7px;
          }

          .es-fpill,
          .es-spill {
            border: 1.5px solid #ecc6a8;
            background: #ffffff;
            color: var(--dark, #31190b);
            font-family: inherit;
            font-size: 12.5px;
            font-weight: 700;
            padding: 6px 12px;
            border-radius: 999px;
            cursor: pointer;
            transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
          }

          .es-spill {
            font-size: 11.5px;
            padding: 4px 10px;
          }

          .es-fpill:hover,
          .es-spill:hover {
            border-color: var(--orange, #eb5e01);
            color: var(--orange, #eb5e01);
          }

          .es-fpill.on,
          .es-spill.on {
            background: var(--orange, #eb5e01);
            border-color: var(--orange, #eb5e01);
            color: #ffffff;
            box-shadow: 0 3px 10px rgba(235, 94, 1, 0.25);
          }

          .es-block-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 14px;
          }

          /* 6-Step Coverage Strip */
          .es-block {
            margin-bottom: 24px;
          }

          .es-cover-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(124px, 1fr));
            gap: 10px;
          }

          .es-cover-card {
            position: relative;
            background: linear-gradient(180deg, #fffaf5 0%, #ffefe2 100%);
            border: 1.5px solid #f2cfb3;
            border-radius: 13px;
            padding: 16px 10px 14px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 9px;
            min-width: 0;
            transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
          }

          .es-cover-card:hover {
            transform: translateY(-3px);
            border-color: var(--orange, #eb5e01);
            box-shadow: 0 10px 22px rgba(235, 94, 1, 0.13);
          }

          .es-step-num {
            position: absolute;
            top: 6px;
            right: 8px;
            font-size: 10px;
            font-weight: 800;
            color: #c77b48;
          }

          .es-cover-ico {
            width: 44px;
            height: 44px;
            border-radius: 11px;
            background: #ffffff;
            border: 1.5px solid #f4c9a6;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
            box-shadow: 0 4px 10px rgba(235, 94, 1, 0.08);
          }

          .es-cover-lbl {
            font-size: 12.2px;
            font-weight: 700;
            line-height: 1.3;
            color: var(--dark, #31190b);
            overflow-wrap: anywhere;
          }

          /* Bottom 3-Column Section (Benefits, Deliverables, Enquiry CTA) */
          .es-bottom-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 245px;
            gap: 18px;
            align-items: stretch;
          }

          .es-bottom-grid.single-info {
            grid-template-columns: minmax(0, 1fr) 260px;
          }

          .es-info-col {
            background: #ffffff;
            border: 1.5px solid var(--line, #f0d2bd);
            border-radius: 14px;
            padding: 18px;
            min-width: 0;
          }

          .es-list {
            list-style: none;
            margin: 0;
            padding: 0;
            display: grid;
            gap: 10px;
          }

          .es-list li {
            display: flex;
            align-items: flex-start;
            gap: 9px;
            font-size: 13.5px;
            line-height: 1.45;
            color: var(--text, #2a1a12);
          }

          .es-chk,
          .es-doc {
            flex: 0 0 21px;
            width: 21px;
            height: 21px;
            border-radius: 6px;
            display: grid;
            place-items: center;
            margin-top: 1px;
          }

          .es-chk {
            background: #fff0e3;
            color: var(--orange, #eb5e01);
            border: 1px solid #f6cfa9;
          }

          .es-doc {
            background: #f5ebe2;
            color: var(--brown, #7a2a0c);
            border: 1px solid #e2c7b1;
          }

          /* Right Need Design Support Box */
          .es-cta-box {
            background: linear-gradient(165deg, #fff6ee 0%, #ffe6d1 100%);
            border: 1.5px solid #f0be96;
            border-radius: 15px;
            padding: 22px 18px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 22px rgba(235, 94, 1, 0.1);
          }

          .es-cta-ico {
            width: 48px;
            height: 48px;
            border-radius: 13px;
            background: #ffffff;
            border: 1.5px solid #f2c49f;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
            margin-bottom: 12px;
          }

          .es-cta-box h4 {
            margin: 0 0 6px;
            font-size: 17px;
            font-weight: 800;
            color: var(--maroon, #4d100f);
          }

          .es-cta-box p {
            margin: 0 0 16px;
            font-size: 13px;
            line-height: 1.45;
            color: var(--muted, #6b5649);
          }

          .es-cta-btn {
            width: 100%;
            justify-content: center;
            gap: 6px;
          }

          /* ================= TABLET & MOBILE RESPONSIVE ================= */
          @media (max-width: 1100px) {
            .es-bottom-grid,
            .es-bottom-grid.single-info {
              grid-template-columns: 1fr 1fr;
            }

            .es-cta-box {
              grid-column: 1 / -1;
            }
          }

          @media (max-width: 860px) {
            .es-sec {
              padding-top: 18px;
            }

            .es-layout {
              grid-template-columns: 1fr;
              gap: 18px;
            }

            /* Wrapped Service Filter Pills on Mobile (Fits Screen Width Cleanly) */
            .es-side-hd {
              padding: 11px 14px;
              font-size: 14px;
            }

            .es-nav {
              flex-direction: row;
              flex-wrap: wrap;
              padding: 10px;
              gap: 7px;
            }

            .es-nav-link {
              flex: 0 1 auto;
              padding: 7px 11px;
              font-size: 12px;
              border-radius: 999px;
              border-color: #eed4bf;
              background: #fffaf5;
            }

            .es-nav-full {
              display: none;
            }

            .es-nav-short {
              display: inline;
            }

            .es-nav-ico {
              width: 22px;
              height: 22px;
              flex-basis: 22px;
              border-radius: 50%;
            }

            .es-intro {
              grid-template-columns: 1fr;
              gap: 14px;
            }

            .es-h2 {
              font-size: 20px;
            }

            .es-h3 {
              font-size: 16.5px;
            }
          }

          @media (max-width: 560px) {
            .es-filter-bar {
              padding: 9px 10px;
              gap: 7px;
            }

            .es-fpill {
              font-size: 11.5px;
              padding: 5px 10px;
            }

            .es-cover-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 8px;
            }

            .es-bottom-grid,
            .es-bottom-grid.single-info {
              grid-template-columns: 1fr;
              gap: 14px;
            }

            .es-info-col {
              padding: 15px;
            }
          }
        `}</style>
      </section>
    </>
  );
}