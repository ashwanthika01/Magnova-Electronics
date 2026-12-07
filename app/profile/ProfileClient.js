'use client';

import { useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { Banner, Crumbs, Cta, H2 } from '@/components/PageBanner';
import { ABOUT_LONG, CAPABILITIES, MISSION, VISION } from '@/lib/data';

export default function ProfileClient() {
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [vmTab, setVmTab] = useState('vision');
  const [capIdx, setCapIdx] = useState(0);
  const [expandedCaps, setExpandedCaps] = useState({});
  const [certIdx, setCertIdx] = useState(0);

  const capTrackRef = useRef(null);
  const certTrackRef = useRef(null);

  const toggleCapReadMore = (id) => {
    setExpandedCaps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCapScroll = () => {
    const el = capTrackRef.current;
    if (!el || CAPABILITIES.length <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const next = Math.min(
      CAPABILITIES.length - 1,
      Math.max(0, Math.round(ratio * (CAPABILITIES.length - 1)))
    );
    if (next !== capIdx) setCapIdx(next);
  };

  const scrollToCap = (idx) => {
    setCapIdx(idx);
    const el = capTrackRef.current;
    if (!el) return;
    const card = el.children[idx];
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleCertScroll = () => {
    const el = certTrackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const next = Math.min(2, Math.max(0, Math.round(ratio * 2)));
    if (next !== certIdx) setCertIdx(next);
  };

  const scrollToCert = (idx) => {
    setCertIdx(idx);
    const el = certTrackRef.current;
    if (!el) return;
    const card = el.children[idx];
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <Banner
        title="Company Profile"
        sub="Engineering and Manufacturing of High-Performance Magnetic Components | Design | Manufacture | Supply of Magnetic Components"
      />
      <Crumbs trail={[['Profile']]} />

      {/* =========================================================
          DESKTOP VIEW (> 768px): ONLY UL & CE LOGOS UPDATED
         ========================================================= */}
      <div className="prof-desk-only">
        <section className="sec">
          <div className="wrap about">
            <img className="fac" src="/images/facility.jpg" alt="Magnova facility" />
            <div>
              <h2 className="h2" style={{ color: 'var(--brown)' }}>
                About Magnova
              </h2>
              <p>{ABOUT_LONG}</p>
              <br />
              <div className="grid g2">
                <div className="card vm">
                  <Icon name="target" size={44} />
                  <div>
                    <h3>Our Vision</h3>
                    <p>{VISION}</p>
                  </div>
                </div>
                <div className="card vm">
                  <Icon name="mountain" size={44} />
                  <div>
                    <h3>Our Mission</h3>
                    <p>{MISSION}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <H2>Our Capabilities</H2>
            <div className="grid g4">
              {CAPABILITIES.map((c) => (
                <a key={c.id} href={`#${c.id}`} className="card capcard">
                  <img src={c.img} alt={c.title} />
                  <div className="bd">
                    <h3>
                      <Icon name={c.icon} />
                      {c.title}
                    </h3>
                    <p>{c.summary}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            {CAPABILITIES.map((c) => (
              <article
                id={c.id}
                key={c.id}
                className="card cap"
                style={{ scrollMarginTop: 90 }}
              >
                <div className="ph">
                  <img src={c.img} alt={c.title} />
                </div>
                <div>
                  <h3>
                    <Icon name={c.icon} size={28} /> {c.title}
                  </h3>
                  <div className="sub">{c.sub}</div>
                  <p>{c.intro}</p>
                  <ul>
                    {c.items.map(([i, t]) => (
                      <li key={t}>
                        <Icon name={i} size={19} />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <div style={{ marginBottom: 36 }}>
              <H2>Certifications</H2>

              <div className="cert-banner">
                {/* Column 1: ISO 9001:2015 + Certification in Progress */}
                <div className="cert-col">
                  <div className="iso-globe-wrap" aria-hidden="true">
                    <svg viewBox="0 0 120 100" className="iso-globe-svg">
                      <circle
                        cx="60"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="#6b2508"
                        strokeWidth="2.4"
                      />
                      <ellipse
                        cx="60"
                        cy="50"
                        rx="28"
                        ry="44"
                        fill="none"
                        stroke="#6b2508"
                        strokeWidth="1.8"
                      />
                      <ellipse
                        cx="60"
                        cy="50"
                        rx="13"
                        ry="44"
                        fill="none"
                        stroke="#6b2508"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M 20 33 Q 60 40 100 33"
                        fill="none"
                        stroke="#6b2508"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M 20 67 Q 60 60 100 67"
                        fill="none"
                        stroke="#6b2508"
                        strokeWidth="1.8"
                      />
                      <rect x="8" y="34" width="104" height="32" fill="#fcf5ed" />
                      <text
                        x="60"
                        y="60"
                        textAnchor="middle"
                        fill="#6b2508"
                        fontSize="33"
                        fontWeight="900"
                        fontFamily="Arial Black, Impact, sans-serif"
                        letterSpacing="1"
                      >
                        ISO
                      </text>
                    </svg>
                  </div>

                  <div className="iso-year">9001:2015</div>

                  <div className="iso-pill">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path d="M6 2h12M6 22h12M8 2v4l4 6-4 6v4M16 2v4l-4 6 4 6v4" />
                    </svg>
                    <span>Certification in Progress</span>
                  </div>
                </div>

                {/* Column 2: UL & CE Standards */}
                <div className="cert-col">
                  <div className="ulce-logos">
                    <svg
                      width="52"
                      height="52"
                      viewBox="0 0 100 100"
                      role="img"
                      aria-label="UL"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="#b5092b"
                        strokeWidth="7.5"
                      />
                      <path
                        d="M 29 25 V 48 C 29 56.5 34.5 61 41.5 61 C 48.5 61 54 56.5 54 48 V 25 H 46.5 V 47.5 C 46.5 52 44.5 54.5 41.5 54.5 C 38.5 54.5 36.5 52 36.5 47.5 V 25 Z"
                        fill="#b5092b"
                      />
                      <path
                        d="M 55 41 H 62.5 V 70 H 76 V 76.5 H 55 Z"
                        fill="#b5092b"
                      />
                    </svg>

                    <svg
                      width="66"
                      height="48"
                      viewBox="0 0 130 96"
                      role="img"
                      aria-label="CE"
                    >
                      <path
                        d="M 52 14 A 34 34 0 1 0 52 82"
                        fill="none"
                        stroke="#111111"
                        strokeWidth="10.5"
                        strokeLinecap="butt"
                      />
                      <path
                        d="M 116 14 A 34 34 0 1 0 116 82"
                        fill="none"
                        stroke="#111111"
                        strokeWidth="10.5"
                        strokeLinecap="butt"
                      />
                      <line
                        x1="82"
                        y1="48"
                        x2="111"
                        y2="48"
                        stroke="#111111"
                        strokeWidth="10.5"
                        strokeLinecap="butt"
                      />
                    </svg>
                  </div>

                  <p className="cert-desc">
                    Our Transformers are
                    <br />
                    Manufactured as per
                    <strong>UL &amp; CE Standards</strong>
                  </p>
                </div>

                {/* Column 3: RoHS & REACH Compliant */}
                <div className="cert-col">
                  <div className="eco-logos">
                    <div className="rohs-box">
                      <svg
                        className="rohs-leaf"
                        viewBox="0 0 36 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 16 C10 4, 24 2, 33 3 C31 13, 20 18, 7 16 Z"
                          fill="#2b8a2e"
                        />
                        <path
                          d="M5 16 C14 12, 22 9, 31 4"
                          stroke="#ffffff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="rohs-main">RoHS</span>
                      <span className="rohs-sub">Compliant</span>
                    </div>

                    <div className="eco-sep" aria-hidden="true" />

                    <div className="reach-box">
                      <svg
                        className="reach-check"
                        viewBox="0 0 36 22"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 12 L14 19 L30 4"
                          stroke="#0d5cab"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="reach-main">REACH</span>
                      <span className="reach-sub">Compliant</span>
                    </div>
                  </div>

                  <p className="cert-desc">
                    Our Products Complies to
                    <strong>Reach and RoHS Standards</strong>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <H2>Our Infrastructure</H2>
              <div className="row" style={{ justifyContent: 'flex-start', gap: 16 }}>
                <Icon name="factory" size={48} />
                <p>
                  Well-equipped facility with modern machines, test systems and a skilled team to
                  deliver high-quality magnetic components.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          MOBILE VIEW (<= 768px): ONLY UL & CE LOGOS UPDATED
         ========================================================= */}
      <div className="prof-mob-only">
        {/* 1. Compact About + Expandable Story + Vision/Mission Tab Toggle */}
        <section className="sec pm-sec">
          <div className="wrap">
            <div className="pm-hero-card">
              <div className="pm-hero-img">
                <img src="/images/facility.jpg" alt="Magnova facility" />
                <span className="pm-hero-badge">Precision Magnetics</span>
              </div>

              <div className="pm-hero-bd">
                <h2 className="pm-h2">About Magnova</h2>
                <p className={`pm-about-txt ${aboutExpanded ? 'open' : ''}`}>{ABOUT_LONG}</p>
                <button
                  type="button"
                  className="pm-read-btn"
                  onClick={() => setAboutExpanded((v) => !v)}
                  aria-expanded={aboutExpanded}
                >
                  <span>{aboutExpanded ? 'Show Less' : 'Read Full Story'}</span>
                  <Icon name={aboutExpanded ? 'up' : 'down'} size={14} className="" />
                </button>
              </div>
            </div>

            {/* Interactive Vision / Mission Segmented Switcher */}
            <div className="pm-vm-box">
              <div className="pm-vm-tabs" role="tablist" aria-label="Vision and Mission">
                <button
                  type="button"
                  role="tab"
                  aria-selected={vmTab === 'vision'}
                  className={`pm-vm-tab ${vmTab === 'vision' ? 'on' : ''}`}
                  onClick={() => setVmTab('vision')}
                >
                  <Icon name="target" size={16} className="" />
                  <span>Our Vision</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={vmTab === 'mission'}
                  className={`pm-vm-tab ${vmTab === 'mission' ? 'on' : ''}`}
                  onClick={() => setVmTab('mission')}
                >
                  <Icon name="mountain" size={16} className="" />
                  <span>Our Mission</span>
                </button>
              </div>

              <div className="pm-vm-panel" key={vmTab}>
                <div className="pm-vm-ico">
                  <Icon name={vmTab === 'vision' ? 'target' : 'mountain'} size={26} className="" />
                </div>
                <div>
                  <h3>{vmTab === 'vision' ? 'Our Vision' : 'Our Mission'}</h3>
                  <p>{vmTab === 'vision' ? VISION : MISSION}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Horizontal Swipeable Capabilities Carousel with Read More + Progress Bar */}
        <section className="sec alt pm-sec">
          <div className="wrap">
            <div className="pm-sec-hd">
              <h2 className="pm-h2">Our Capabilities</h2>
              <span className="pm-step-count">
                0{capIdx + 1} / 0{CAPABILITIES.length}
              </span>
            </div>

            <div
              ref={capTrackRef}
              className="pm-cap-track"
              onScroll={handleCapScroll}
              role="region"
              aria-label="Our Capabilities carousel"
            >
              {CAPABILITIES.map((c) => {
                const isOpen = !!expandedCaps[c.id];
                return (
                  <article className="pm-cap-slide" key={c.id}>
                    <div className="pm-cap-media">
                      <img src={c.img} alt={c.title} />
                      <div className="pm-cap-media-overlay">
                        <span className="pm-cap-sub">{c.sub}</span>
                        <h3>
                          <Icon name={c.icon} size={18} className="" />
                          <span>{c.title}</span>
                        </h3>
                      </div>
                    </div>

                    <div className="pm-cap-body">
                      <p className={`pm-cap-intro ${isOpen ? 'open' : ''}`}>{c.intro}</p>

                      {isOpen && (
                        <ul className="pm-cap-list">
                          {c.items.map(([ico, txt]) => (
                            <li key={txt}>
                              <span className="pm-cap-chk">
                                <Icon name={ico} size={14} className="" />
                              </span>
                              <span>{txt}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <button
                        type="button"
                        className="pm-read-btn"
                        onClick={() => toggleCapReadMore(c.id)}
                        aria-expanded={isOpen}
                      >
                        <span>
                          {isOpen ? 'Show Less' : `Read More (${c.items.length} Highlights)`}
                        </span>
                        <Icon name={isOpen ? 'up' : 'down'} size={14} className="" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Segmented Progress Line Indicator */}
            <div className="pm-progress-bar" role="tablist" aria-label="Capability slides">
              <span
                className="pm-progress-fill"
                style={{
                  width: `${100 / CAPABILITIES.length}%`,
                  transform: `translateX(${capIdx * 100}%)`,
                }}
              />
              {CAPABILITIES.map((c, k) => (
                <button
                  key={`${c.id}-bar`}
                  type="button"
                  role="tab"
                  aria-selected={k === capIdx}
                  aria-label={`View ${c.title}`}
                  className="pm-progress-hit"
                  onClick={() => scrollToCap(k)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3. Horizontal Swipeable Certifications Carousel + Compact Infrastructure Card */}
        <section className="sec pm-sec">
          <div className="wrap">
            <h2 className="pm-h2" style={{ marginBottom: 14 }}>
              Certifications
            </h2>

            <div
              ref={certTrackRef}
              className="pm-cert-track"
              onScroll={handleCertScroll}
              role="region"
              aria-label="Certifications carousel"
            >
              {/* Slide 1: ISO 9001:2015 */}
              <div className="pm-cert-slide">
                <div className="iso-globe-wrap" aria-hidden="true">
                  <svg viewBox="0 0 120 100" className="iso-globe-svg">
                    <circle
                      cx="60"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="#6b2508"
                      strokeWidth="2.4"
                    />
                    <ellipse
                      cx="60"
                      cy="50"
                      rx="28"
                      ry="44"
                      fill="none"
                      stroke="#6b2508"
                      strokeWidth="1.8"
                    />
                    <ellipse
                      cx="60"
                      cy="50"
                      rx="13"
                      ry="44"
                      fill="none"
                      stroke="#6b2508"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M 20 33 Q 60 40 100 33"
                      fill="none"
                      stroke="#6b2508"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M 20 67 Q 60 60 100 67"
                      fill="none"
                      stroke="#6b2508"
                      strokeWidth="1.8"
                    />
                    <rect x="8" y="34" width="104" height="32" fill="#fffaf5" />
                    <text
                      x="60"
                      y="60"
                      textAnchor="middle"
                      fill="#6b2508"
                      fontSize="33"
                      fontWeight="900"
                      fontFamily="Arial Black, Impact, sans-serif"
                      letterSpacing="1"
                    >
                      ISO
                    </text>
                  </svg>
                </div>
                <div className="iso-year">9001:2015</div>
                <div className="iso-pill">
                  <span>Certification in Progress</span>
                </div>
              </div>

              {/* Slide 2: UL & CE (Updated to match desktop UL & CE logos) */}
              <div className="pm-cert-slide">
                <div className="ulce-logos">
                  <svg
                    width="52"
                    height="52"
                    viewBox="0 0 100 100"
                    role="img"
                    aria-label="UL"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="#b5092b"
                      strokeWidth="7.5"
                    />
                    <path
                      d="M 29 25 V 48 C 29 56.5 34.5 61 41.5 61 C 48.5 61 54 56.5 54 48 V 25 H 46.5 V 47.5 C 46.5 52 44.5 54.5 41.5 54.5 C 38.5 54.5 36.5 52 36.5 47.5 V 25 Z"
                      fill="#b5092b"
                    />
                    <path
                      d="M 55 41 H 62.5 V 70 H 76 V 76.5 H 55 Z"
                      fill="#b5092b"
                    />
                  </svg>

                  <svg
                    width="66"
                    height="48"
                    viewBox="0 0 130 96"
                    role="img"
                    aria-label="CE"
                  >
                    <path
                      d="M 52 14 A 34 34 0 1 0 52 82"
                      fill="none"
                      stroke="#111111"
                      strokeWidth="10.5"
                      strokeLinecap="butt"
                    />
                    <path
                      d="M 116 14 A 34 34 0 1 0 116 82"
                      fill="none"
                      stroke="#111111"
                      strokeWidth="10.5"
                      strokeLinecap="butt"
                    />
                    <line
                      x1="82"
                      y1="48"
                      x2="111"
                      y2="48"
                      stroke="#111111"
                      strokeWidth="10.5"
                      strokeLinecap="butt"
                    />
                  </svg>
                </div>
                <p className="cert-desc">
                  Manufactured as per
                  <strong>UL &amp; CE Standards</strong>
                </p>
              </div>

              {/* Slide 3: RoHS & REACH */}
              <div className="pm-cert-slide">
                <div className="eco-logos">
                  <div className="rohs-box">
                    <svg className="rohs-leaf" viewBox="0 0 36 20" fill="none" aria-hidden="true">
                      <path
                        d="M4 16 C10 4, 24 2, 33 3 C31 13, 20 18, 7 16 Z"
                        fill="#2b8a2e"
                      />
                      <path
                        d="M5 16 C14 12, 22 9, 31 4"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="rohs-main">RoHS</span>
                    <span className="rohs-sub">Compliant</span>
                  </div>
                  <div className="eco-sep" aria-hidden="true" />
                  <div className="reach-box">
                    <svg className="reach-check" viewBox="0 0 36 22" fill="none" aria-hidden="true">
                      <path
                        d="M6 12 L14 19 L30 4"
                        stroke="#0d5cab"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="reach-main">REACH</span>
                    <span className="reach-sub">Compliant</span>
                  </div>
                </div>
                <p className="cert-desc">
                  Complies to
                  <strong>REACH and RoHS Standards</strong>
                </p>
              </div>
            </div>

            {/* Bottom Progress Indicator Bar */}
            <div className="pm-progress-bar" role="tablist" aria-label="Certification slides" style={{ marginBottom: 22 }}>
              <span
                className="pm-progress-fill"
                style={{
                  width: '33.333%',
                  transform: `translateX(${certIdx * 100}%)`,
                }}
              />
              {[0, 1, 2].map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-label={`Certification ${k + 1}`}
                  className="pm-progress-hit"
                  onClick={() => scrollToCert(k)}
                />
              ))}
            </div>

            {/* Compact Infrastructure Card */}
            <div className="pm-infra-card">
              <div className="pm-infra-ico">
                <Icon name="factory" size={28} className="" />
              </div>
              <div>
                <h3>Our Infrastructure</h3>
                <p>
                  Well-equipped facility with modern machines, test systems and a skilled team to
                  deliver high-quality magnetic components.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Cta
        title="Partner with Magnova"
        text="For reliable, customized and high-performance magnetic solutions."
      />

      <style jsx>{`
        .prof-mob-only {
          display: none;
        }

        @media (max-width: 768px) {
          .prof-desk-only {
            display: none;
          }

          .prof-mob-only {
            display: block;
          }

          .pm-sec {
            padding: 22px 0;
          }

          .pm-h2 {
            position: relative;
            padding-left: 12px;
            font-size: 20px;
            font-weight: 800;
            color: var(--maroon, #4d100f);
            margin: 0;
          }

          .pm-h2::before {
            content: '';
            position: absolute;
            left: 0;
            top: 3px;
            bottom: 3px;
            width: 4px;
            border-radius: 4px;
            background: var(--orange, #eb5e01);
          }

          /* About Hero Card */
          .pm-hero-card {
            background: #ffffff;
            border: 1.5px solid var(--line, #f0d2bd);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 8px 22px rgba(49, 25, 11, 0.06);
            margin-bottom: 16px;
          }

          .pm-hero-img {
            position: relative;
            height: 165px;
          }

          .pm-hero-img img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }

          .pm-hero-badge {
            position: absolute;
            bottom: 10px;
            left: 12px;
            padding: 4px 11px;
            border-radius: 999px;
            background: rgba(49, 25, 11, 0.85);
            color: #ffca96;
            font-size: 11.5px;
            font-weight: 700;
            backdrop-filter: blur(4px);
          }

          .pm-hero-bd {
            padding: 16px;
          }

          .pm-about-txt {
            margin: 10px 0 10px;
            font-size: 13.8px;
            line-height: 1.6;
            color: var(--text, #2a1a12);
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .pm-about-txt.open {
            display: block;
            -webkit-line-clamp: unset;
          }

          .pm-read-btn {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            background: #fff3e8;
            border: 1px solid #f2c49f;
            color: var(--orange, #eb5e01);
            font-family: inherit;
            font-size: 12.5px;
            font-weight: 700;
            padding: 6px 12px;
            border-radius: 999px;
            cursor: pointer;
          }

          /* Vision / Mission Segmented Toggle Card */
          .pm-vm-box {
            background: #ffffff;
            border: 1.5px solid var(--line, #f0d2bd);
            border-radius: 16px;
            padding: 12px;
            box-shadow: 0 6px 18px rgba(49, 25, 11, 0.05);
          }

          .pm-vm-tabs {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 6px;
            background: #fdf3ea;
            padding: 5px;
            border-radius: 12px;
            margin-bottom: 12px;
          }

          .pm-vm-tab {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 9px 10px;
            border: 0;
            border-radius: 9px;
            background: transparent;
            color: var(--muted, #6b5649);
            font-family: inherit;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
          }

          .pm-vm-tab.on {
            background: var(--orange, #eb5e01);
            color: #ffffff;
            box-shadow: 0 3px 10px rgba(235, 94, 1, 0.25);
          }

          .pm-vm-panel {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            padding: 6px 4px 4px;
            animation: pmFade 0.25s ease;
          }

          .pm-vm-ico {
            flex: 0 0 42px;
            width: 42px;
            height: 42px;
            border-radius: 11px;
            background: #fff2e6;
            border: 1px solid #f4c9a6;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
          }

          .pm-vm-panel h3 {
            margin: 0 0 4px;
            font-size: 15.5px;
            font-weight: 800;
            color: var(--maroon, #4d100f);
          }

          .pm-vm-panel p {
            margin: 0;
            font-size: 13.5px;
            line-height: 1.55;
            color: var(--text, #2a1a12);
          }

          /* Capabilities Horizontal Swipe Track */
          .pm-sec-hd {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 14px;
          }

          .pm-step-count {
            font-size: 12px;
            font-weight: 800;
            color: var(--orange, #eb5e01);
            background: #fff1e6;
            border: 1px solid #f2c49f;
            padding: 3px 10px;
            border-radius: 999px;
          }

          .pm-cap-track,
          .pm-cert-track {
            display: flex;
            gap: 12px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            padding-bottom: 4px;
            align-items: flex-start;
          }

          .pm-cap-track::-webkit-scrollbar,
          .pm-cert-track::-webkit-scrollbar {
            display: none;
          }

          .pm-cap-slide {
            flex: 0 0 84%;
            scroll-snap-align: start;
            background: #ffffff;
            border: 1.5px solid var(--line, #f0d2bd);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 8px 22px rgba(49, 25, 11, 0.06);
          }

          .pm-cap-media {
            position: relative;
            height: 155px;
          }

          .pm-cap-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }

          .pm-cap-media-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(43, 20, 8, 0.1) 0%, rgba(43, 20, 8, 0.86) 100%);
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            padding: 12px 14px;
            color: #ffffff;
          }

          .pm-cap-sub {
            font-size: 10.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.4px;
            color: #ffca96;
            margin-bottom: 2px;
          }

          .pm-cap-media-overlay h3 {
            margin: 0;
            font-size: 17px;
            font-weight: 800;
            color: #ffffff;
            display: flex;
            align-items: center;
            gap: 7px;
          }

          .pm-cap-body {
            padding: 14px;
          }

          .pm-cap-intro {
            margin: 0 0 12px;
            font-size: 13.5px;
            line-height: 1.52;
            color: var(--text, #2a1a12);
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .pm-cap-intro.open {
            display: block;
            -webkit-line-clamp: unset;
          }

          .pm-cap-list {
            list-style: none;
            margin: 0 0 12px;
            padding: 10px 0 0;
            border-top: 1px solid #f3dfd0;
            display: grid;
            gap: 8px;
            animation: pmFade 0.22s ease;
          }

          .pm-cap-list li {
            display: flex;
            align-items: flex-start;
            gap: 8px;
            font-size: 12.8px;
            line-height: 1.4;
            color: var(--dark, #31190b);
          }

          .pm-cap-chk {
            flex: 0 0 20px;
            width: 20px;
            height: 20px;
            border-radius: 5px;
            background: #fff1e6;
            border: 1px solid #f4c9a6;
            color: var(--orange, #eb5e01);
            display: grid;
            place-items: center;
          }

          /* Certifications Slides */
          .pm-cert-slide {
            flex: 0 0 82%;
            scroll-snap-align: start;
            background: linear-gradient(180deg, #fffaf5 0%, #fff1e4 100%);
            border: 1.5px solid #f0cfb3;
            border-radius: 16px;
            padding: 18px 16px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            gap: 8px;
          }

          /* Shared Bottom Progress Indicator Bar */
          .pm-progress-bar {
            position: relative;
            display: flex;
            width: 100%;
            height: 3px;
            background: #ead5c5;
            border-radius: 999px;
            margin-top: 12px;
          }

          .pm-progress-fill {
            position: absolute;
            top: 0;
            left: 0;
            height: 100%;
            background: var(--dark, #31190b);
            border-radius: 999px;
            transition: transform 0.25s ease;
            pointer-events: none;
          }

          .pm-progress-hit {
            flex: 1;
            height: 20px;
            margin-top: -8px;
            background: transparent;
            border: 0;
            padding: 0;
            cursor: pointer;
          }

          /* Compact Infrastructure Card */
          .pm-infra-card {
            background: linear-gradient(135deg, #31190b 0%, #692d0e 100%);
            border-radius: 15px;
            padding: 16px;
            color: #ffffff;
            display: flex;
            align-items: flex-start;
            gap: 12px;
            border-bottom: 3px solid var(--orange, #eb5e01);
          }

          .pm-infra-ico {
            flex: 0 0 44px;
            width: 44px;
            height: 44px;
            border-radius: 11px;
            background: rgba(255, 255, 255, 0.14);
            color: #ffca96;
            display: grid;
            place-items: center;
          }

          .pm-infra-card h3 {
            margin: 0 0 4px;
            font-size: 16px;
            font-weight: 800;
            color: #ffffff;
          }

          .pm-infra-card p {
            margin: 0;
            font-size: 13px;
            line-height: 1.5;
            color: #f3dcc8;
          }

          @keyframes pmFade {
            from {
              opacity: 0.4;
              transform: translateY(4px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }
      `}</style>
    </>
  );
}