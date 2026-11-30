'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Banner, Crumbs } from '@/components/PageBanner';

const ENGINEERING_SERVICES = [
  {
    id: 'magnetics',
    num: '01',
    title: 'Design Support for Magnetics',
    shortTitle: 'Magnetics Design',
    summary:
      'End-to-end magnetic design, thermal & electrical simulation, prototyping, and production readiness.',
    href: '/engineering-services/design-support-for-magnetics',
    image: '/images/banner-toroid.jpg',
    icon: 'wrench',
  },
  {
    id: 'ppap',
    num: '02',
    title: 'PPAP Support for Any Engineering Product',
    shortTitle: 'PPAP Support',
    summary:
      'Complete AIAG-aligned FMEA, MSA, Cp/Cpk capability studies, and PSW documentation for smooth approval.',
    href: '/engineering-services/ppap-support',
    image: '/images/hero-products.jpg',
    icon: 'check',
  },
  {
    id: 'sop',
    num: '03',
    title: 'SOP Preparation',
    shortTitle: 'SOP Preparation',
    summary:
      'Visual, step-by-step Standard Operating Procedures and quality checkpoints for shop-floor consistency.',
    href: '/engineering-services/sop-preparation',
    image: '/images/cap-manufacturing.jpg',
    icon: 'layers',
  },
  {
    id: 'lean',
    num: '04',
    title: 'Lean Line Setup',
    shortTitle: 'Lean Line Setup',
    summary:
      'Value Stream Mapping, takt balancing, 5S workstations, and Kanban flow for waste-free production.',
    href: '/engineering-services/lean-line-setup',
    image: '/images/toroidal-2.jpg',
    icon: 'gear',
  },
  {
    id: 'nva',
    num: '05',
    title: 'Identification of NVA & Automation',
    shortTitle: 'NVA & Automation',
    summary:
      'Time-motion audits to eliminate manual waste and deploy ROI-driven jigs, fixtures, and automation.',
    href: '/engineering-services/nva-automation',
    image: '/images/main-inductors.jpg',
    icon: 'cpu',
  },
];

export default function EngineeringServicesHubPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleServices =
    activeFilter === 'all'
      ? ENGINEERING_SERVICES
      : ENGINEERING_SERVICES.filter((srv) => srv.id === activeFilter);

  return (
    <>
      <Banner
        kicker="Magnova Capabilities"
        title="Engineering Services"
        sub="Magnetic Design, PPAP Qualification, Lean Manufacturing & Shop-Floor Automation"
        img="/images/banner-toroid.jpg"
      />
      <Crumbs trail={[['Engineering Services']]} />

      <section className="sec esh-sec">
        <div className="wrap">
          {/* Clean Header + Minimal Filter Pills */}
          <div className="esh-header">
            <div className="esh-title-block">
              <h2 className="esh-h2">Our Engineering Services</h2>
              <p>
                Practical engineering support from concept and qualification to lean, automated
                production.
              </p>
            </div>

            <div className="esh-pills" role="tablist" aria-label="Filter engineering services">
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'all'}
                className={`esh-pill ${activeFilter === 'all' ? 'on' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                All (5)
              </button>
              {ENGINEERING_SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === srv.id}
                  className={`esh-pill ${activeFilter === srv.id ? 'on' : ''}`}
                  onClick={() => setActiveFilter(srv.id)}
                >
                  {srv.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Spacious Visual Service Cards */}
          <div className={`esh-grid ${visibleServices.length === 1 ? 'single' : ''}`}>
            {visibleServices.map((srv) => (
              <Link href={srv.href} className="esh-card" key={srv.id}>
                <div className="esh-media">
                  <img src={srv.image} alt={srv.title} />
                  <span className="esh-num">{srv.num}</span>
                  <span className="esh-badge-ico">
                    <Icon name={srv.icon} size={18} className="" />
                  </span>
                </div>

                <div className="esh-body">
                  <h3>{srv.title}</h3>
                  <p>{srv.summary}</p>
                  <span className="esh-link">
                    Explore Service <Icon name="right" size={15} className="" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Minimal Bottom CTA */}
          <div className="esh-cta">
            <div>
              <h3>Need Custom Engineering Support?</h3>
              <p>Share your drawings or process goals with our team for a tailored plan.</p>
            </div>
            <Link href="/assistance" className="btn">
              <span>Enquire Now</span>
              <Icon name="right" size={16} className="" />
            </Link>
          </div>
        </div>

        <style>{`
          .esh-sec {
            padding-top: 32px;
            padding-bottom: 52px;
          }

          .esh-header {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 18px;
            margin-bottom: 28px;
          }

          .esh-h2 {
            position: relative;
            padding-left: 14px;
            font-size: 26px;
            font-weight: 800;
            color: var(--maroon, #4d100f);
            margin: 0 0 6px;
          }

          .esh-h2::before {
            content: '';
            position: absolute;
            left: 0;
            top: 4px;
            bottom: 4px;
            width: 4px;
            border-radius: 4px;
            background: var(--orange, #eb5e01);
          }

          .esh-title-block p {
            margin: 0;
            font-size: 14.5px;
            color: var(--muted, #6b5649);
          }

          .esh-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }

          .esh-pill {
            border: 1.5px solid #ecc6a8;
            background: #ffffff;
            color: var(--dark, #31190b);
            font-family: inherit;
            font-size: 13px;
            font-weight: 700;
            padding: 7px 14px;
            border-radius: 999px;
            cursor: pointer;
            transition: all 0.2s ease;
          }

          .esh-pill:hover {
            border-color: var(--orange, #eb5e01);
            color: var(--orange, #eb5e01);
          }

          .esh-pill.on {
            background: var(--orange, #eb5e01);
            border-color: var(--orange, #eb5e01);
            color: #ffffff;
            box-shadow: 0 4px 12px rgba(235, 94, 1, 0.25);
          }

          /* 3-Column Image Cards Grid */
          .esh-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px;
            margin-bottom: 36px;
          }

          .esh-grid.single {
            grid-template-columns: minmax(0, 480px);
          }

          .esh-card {
            display: flex;
            flex-direction: column;
            background: #ffffff;
            border: 1.5px solid var(--line, #f0d2bd);
            border-radius: 16px;
            overflow: hidden;
            text-decoration: none;
            box-shadow: 0 8px 22px rgba(49, 25, 11, 0.06);
            transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
          }

          .esh-card:hover {
            transform: translateY(-5px);
            border-color: var(--orange, #eb5e01);
            box-shadow: 0 16px 32px rgba(235, 94, 1, 0.14);
          }

          .esh-media {
            position: relative;
            height: 185px;
            overflow: hidden;
            background: #2b1408;
          }

          .esh-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.45s ease;
          }

          .esh-card:hover .esh-media img {
            transform: scale(1.06);
          }

          .esh-media::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(43, 20, 8, 0.08) 0%, rgba(43, 20, 8, 0.45) 100%);
          }

          .esh-num {
            position: absolute;
            top: 12px;
            left: 12px;
            z-index: 2;
            padding: 3px 10px;
            border-radius: 999px;
            background: rgba(43, 20, 8, 0.78);
            color: #ffca96;
            font-size: 12px;
            font-weight: 800;
            backdrop-filter: blur(4px);
          }

          .esh-badge-ico {
            position: absolute;
            bottom: 12px;
            right: 12px;
            z-index: 2;
            width: 38px;
            height: 38px;
            border-radius: 10px;
            background: #ffffff;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
          }

          .esh-body {
            padding: 20px 20px 22px;
            display: flex;
            flex-direction: column;
            flex: 1;
          }

          .esh-body h3 {
            margin: 0 0 8px;
            font-size: 18.5px;
            line-height: 1.32;
            font-weight: 800;
            color: var(--maroon, #4d100f);
            transition: color 0.2s ease;
          }

          .esh-card:hover .esh-body h3 {
            color: var(--orange, #eb5e01);
          }

          .esh-body p {
            margin: 0 0 18px;
            font-size: 14px;
            line-height: 1.6;
            color: var(--muted, #6b5649);
          }

          .esh-link {
            margin-top: auto;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 13.5px;
            font-weight: 700;
            color: var(--orange, #eb5e01);
          }

          /* Minimal Bottom CTA */
          .esh-cta {
            background: linear-gradient(135deg, #2b1408 0%, #632a0d 60%, #c9500a 100%);
            border-radius: 16px;
            padding: 24px 28px;
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 18px;
          }

          .esh-cta h3 {
            margin: 0 0 4px;
            font-size: 20px;
            color: #ffffff;
          }

          .esh-cta p {
            margin: 0;
            font-size: 14px;
            color: #f3dcc8;
          }

          /* Responsive */
          @media (max-width: 960px) {
            .esh-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 18px;
            }
          }

          @media (max-width: 600px) {
            .esh-sec {
              padding-top: 20px;
            }

            .esh-h2 {
              font-size: 21px;
            }

            .esh-pill {
              font-size: 12px;
              padding: 6px 11px;
            }

            .esh-grid {
              grid-template-columns: 1fr;
              gap: 16px;
            }

            .esh-media {
              height: 165px;
            }

            .esh-cta {
              padding: 20px 18px;
            }

            .esh-cta .btn {
              width: 100%;
              justify-content: center;
            }
          }
        `}</style>
      </section>
    </>
  );
}