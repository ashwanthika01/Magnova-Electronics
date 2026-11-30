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
    active: true,
  },
];

const NVA_COVERS = [
  { label: 'Process & Motion Study (Time & Method)', icon: 'search', phase: 'analysis' },
  { label: 'Non-Value-Added (NVA) Activity Mapping', icon: 'layers', phase: 'analysis' },
  { label: 'Bottleneck & Cycle Time Analysis', icon: 'trend', phase: 'analysis' },
  { label: 'Semi & Full Automation Feasibility & ROI', icon: 'sliders', phase: 'proposal' },
  { label: 'Jigs, Fixtures & Low-Cost Automation (LCA)', icon: 'wrench', phase: 'proposal' },
  { label: 'Automated Winding, Testing & Handling Integration', icon: 'cpu', phase: 'implementation' },
  { label: 'Commissioning, Validation & Operator Training', icon: 'user', phase: 'implementation' },
];

const KEY_BENEFITS = [
  'Eliminates repetitive manual waste and operator fatigue',
  'Significantly reduces cycle time and unit manufacturing cost',
  'Improves repeatability, precision and first-pass yield',
  'Optimises manpower deployment to value-adding tasks',
  'Delivers measurable ROI with scalable automation roadmaps',
];

const DELIVERABLES = [
  'NVA identification & time-motion study report',
  'Process bottleneck & cycle-time reduction analysis',
  'Automation proposal with ROI & payback calculation',
  'Custom jigs, fixtures & automated station build',
  'Integration, trial validation & operator training',
];

const NVA_PROCESS_STEPS = [
  { num: '1.', label: 'Process & NVA Audit', icon: 'search' },
  { num: '2.', label: 'Automation Concept & ROI', icon: 'sliders' },
  { num: '3.', label: 'Design & Build', icon: 'cpu' },
  { num: '4.', label: 'Integration & Trials', icon: 'gear' },
  { num: '5.', label: 'Handover & Handholding', icon: 'check' },
];

const SECTION_FILTERS = [
  { id: 'all', label: 'All Overview' },
  { id: 'scope', label: 'NVA & Automation Scope (7)' },
  { id: 'benefits', label: 'Key Benefits' },
  { id: 'deliverables', label: 'Deliverables' },
  { id: 'process', label: '5-Step Process' },
];

const STAGE_FILTERS = [
  { id: 'all', label: 'All Stages' },
  { id: 'analysis', label: 'NVA & Time Study' },
  { id: 'proposal', label: 'ROI & LCA Design' },
  { id: 'implementation', label: 'Integration & Training' },
];

export default function NvaAutomationPage() {
  const [sectionFilter, setSectionFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');

  const visibleCovers =
    stageFilter === 'all'
      ? NVA_COVERS
      : NVA_COVERS.filter((item) => item.phase === stageFilter);

  const showScope = sectionFilter === 'all' || sectionFilter === 'scope';
  const showBenefits = sectionFilter === 'all' || sectionFilter === 'benefits';
  const showDeliverables = sectionFilter === 'all' || sectionFilter === 'deliverables';
  const showProcess = sectionFilter === 'all' || sectionFilter === 'process';

  return (
    <>
      <Banner
        kicker="Engineering Services"
        title="Identification of NVA and Propose / Implement Automation"
        sub="Eliminating Non-Value-Added Activities and Deploying Practical Automation for Higher Efficiency and Precision"
        img="/images/banner-toroid.jpg"
      />
      <Crumbs
        trail={[
          ['Engineering Services', '/engineering-services'],
          ['Identification of NVA & Automation'],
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
            {/* Top Intro + Product Showcase */}
            <div className="es-intro">
              <div className="es-intro-copy">
                <h2 className="es-h2">Identification of NVA and Propose / Implement Automation</h2>
                <p>
                  We conduct detailed shop-floor process studies to identify Non-Value-Added (NVA)
                  activities, bottlenecks and manual inefficiencies, and propose or implement
                  practical, ROI-driven semi and full automation solutions to boost throughput,
                  consistency and cost competitiveness.
                </p>
              </div>

              <div className="es-intro-img">
                <img
                  src="/images/hero-products.jpg"
                  alt="Automated Winding, Testing and Assembly Solutions"
                />
              </div>
            </div>

            {/* Interactive Section Filter Buttons */}
            <div className="es-filter-bar" role="tablist" aria-label="Filter NVA and Automation sections">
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

            {/* Section 2: Our NVA & Automation Service Covers (7-Card Strip with Stage Filter Buttons) */}
            {showScope && (
              <div className="es-block">
                <div className="es-block-head">
                  <h3 className="es-h3" style={{ marginBottom: 0 }}>
                    Our NVA &amp; Automation Scope Covers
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

                <div className="nva-inc-grid">
                  {visibleCovers.map((step, idx) => (
                    <div className="es-cover-card" key={step.label}>
                      <span className="es-step-num">0{idx + 1}</span>
                      <div className="es-cover-ico">
                        <Icon name={step.icon} size={21} className="" />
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

                {/* Automate Your Process CTA Box */}
                <div className="es-cta-box">
                  <div className="es-cta-ico">
                    <Icon name="cpu" size={24} className="" />
                  </div>
                  <h4>Ready to Eliminate NVA?</h4>
                  <p>
                    Consult our engineering team to identify process waste and implement practical
                    automation.
                  </p>
                  <Link href="/assistance" className="btn es-cta-btn">
                    <span>Enquiry Now</span>
                    <Icon name="right" size={15} className="" />
                  </Link>
                </div>
              </div>
            )}

            {/* Section 4: Horizontal "Our NVA & Automation Process" 5-Step Flow Bar */}
            {showProcess && (
              <div className="nva-flow-bar">
                <div className="nva-flow-lead">
                  <span>Our NVA &amp; Automation Process</span>
                </div>

                <div className="nva-flow-steps">
                  {NVA_PROCESS_STEPS.map((st, idx) => (
                    <div className="nva-flow-item" key={st.label}>
                      <div className="nva-flow-step">
                        <span className="nva-flow-ico">
                          <Icon name={st.icon} size={20} className="" />
                        </span>
                        <div className="nva-flow-txt">
                          <b>{st.num}</b> {st.label}
                        </div>
                      </div>
                      {idx < NVA_PROCESS_STEPS.length - 1 && (
                        <span className="nva-flow-arrow" aria-hidden="true">
                          →
                        </span>
                      )}
                    </div>
                  ))}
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
            font-size: 23px;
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
            height: 180px;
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

          /* 7-Card NVA & Automation Strip */
          .es-block {
            margin-bottom: 24px;
          }

          .nva-inc-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
            gap: 9px;
          }

          .es-cover-card {
            position: relative;
            background: linear-gradient(180deg, #fffaf5 0%, #ffefe2 100%);
            border: 1.5px solid #f2cfb3;
            border-radius: 12px;
            padding: 15px 8px 13px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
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
            top: 5px;
            right: 7px;
            font-size: 9.5px;
            font-weight: 800;
            color: #c77b48;
          }

          .es-cover-ico {
            width: 40px;
            height: 40px;
            border-radius: 10px;
            background: #ffffff;
            border: 1.5px solid #f4c9a6;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
            box-shadow: 0 4px 10px rgba(235, 94, 1, 0.08);
          }

          .es-cover-lbl {
            font-size: 11.8px;
            font-weight: 700;
            line-height: 1.28;
            color: var(--dark, #31190b);
            overflow-wrap: anywhere;
          }

          /* Bottom 3-Column Section (Benefits, Deliverables, Enquiry CTA) */
          .es-bottom-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 240px;
            gap: 18px;
            align-items: stretch;
            margin-bottom: 24px;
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
            gap: 9px;
          }

          .es-list li {
            display: flex;
            align-items: flex-start;
            gap: 9px;
            font-size: 13.5px;
            line-height: 1.42;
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

          /* Right Ready to Eliminate NVA Box */
          .es-cta-box {
            background: linear-gradient(165deg, #fff6ee 0%, #ffe6d1 100%);
            border: 1.5px solid #f0be96;
            border-radius: 15px;
            padding: 20px 16px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 22px rgba(235, 94, 1, 0.1);
          }

          .es-cta-ico {
            width: 46px;
            height: 46px;
            border-radius: 12px;
            background: #ffffff;
            border: 1.5px solid #f2c49f;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
            margin-bottom: 10px;
          }

          .es-cta-box h4 {
            margin: 0 0 6px;
            font-size: 16.5px;
            font-weight: 800;
            color: var(--maroon, #4d100f);
          }

          .es-cta-box p {
            margin: 0 0 15px;
            font-size: 12.8px;
            line-height: 1.45;
            color: var(--muted, #6b5649);
          }

          .es-cta-btn {
            width: 100%;
            justify-content: center;
            gap: 6px;
          }

          /* Horizontal 5-Step "Our NVA & Automation Process" Bar */
          .nva-flow-bar {
            display: flex;
            align-items: stretch;
            background: linear-gradient(180deg, #fffaf5 0%, #fff0e3 100%);
            border: 1.5px solid #f0caa9;
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 6px 18px rgba(49, 25, 11, 0.06);
          }

          .nva-flow-lead {
            flex: 0 0 175px;
            background: linear-gradient(135deg, #31190b 0%, #7a2a0c 100%);
            color: #ffffff;
            font-size: 14px;
            font-weight: 800;
            line-height: 1.3;
            padding: 16px 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            border-right: 3px solid var(--orange, #eb5e01);
          }

          .nva-flow-steps {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 16px;
            gap: 6px;
          }

          .nva-flow-item {
            display: flex;
            align-items: center;
            gap: 8px;
            flex: 1;
            justify-content: center;
          }

          .nva-flow-step {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 6px;
          }

          .nva-flow-ico {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            background: #ffffff;
            border: 1.5px solid #f0c29c;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
            box-shadow: 0 3px 8px rgba(235, 94, 1, 0.08);
          }

          .nva-flow-txt {
            font-size: 11.8px;
            font-weight: 700;
            line-height: 1.25;
            color: var(--dark, #31190b);
          }

          .nva-flow-txt b {
            color: var(--orange, #eb5e01);
          }

          .nva-flow-arrow {
            color: var(--orange, #eb5e01);
            font-size: 18px;
            font-weight: 800;
            flex: 0 0 auto;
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

            /* Wrapped Service Filter Pills on Mobile */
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

            .nva-flow-bar {
              flex-direction: column;
            }

            .nva-flow-lead {
              flex: none;
              border-right: 0;
              border-bottom: 3px solid var(--orange, #eb5e01);
              padding: 11px 14px;
              font-size: 14px;
            }

            .nva-flow-steps {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 12px;
              padding: 14px 12px;
            }

            .nva-flow-item:last-child {
              grid-column: 1 / -1;
            }

            .nva-flow-arrow {
              display: none;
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

            .nva-inc-grid {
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