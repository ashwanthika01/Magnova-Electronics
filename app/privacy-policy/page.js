import Link from 'next/link';
import Icon from '@/components/Icon';
import { Banner, Crumbs } from '@/components/PageBanner';

export const metadata = {
  title: 'Privacy Policy | Data Protection & DPDP Act 2023 Compliance',
  description:
    'Read Magnova Electronics’ Privacy Policy to understand how we collect, use, store, and safeguard your personal and business information under India’s Digital Personal Data Protection Act, 2023.',
  keywords: [
    'Magnova Electronics Privacy Policy',
    'DPDP Act 2023 Compliance India',
    'Magnova Data Protection Policy',
    'Magnetic Components Store Privacy',
    'Customer Data Security Magnova',
  ],
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Magnova Electronics',
    description:
      'Transparent, responsible data protection for Magnova Electronics customers and partners—zero data selling and full DPDP Act 2023 compliance.',
    url: '/privacy-policy',
    type: 'website',
    images: [
      {
        url: '/images/banner-toroid.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Magnova Electronics',
    description:
      'How Magnova Electronics collects, uses, and protects your business and personal information.',
    images: ['/images/banner-toroid.jpg'],
  },
};

/* ===== EDIT THESE ===== */
const COMPANY = 'Magnova Electronics';
const EMAIL = ['Prabhu@magnovaelectronics.com', 'magnovaelectronics@gmail.com'];
const PHONE = ['+91 9894662748', '+91 9943079816'];
const ADDRESS = 'Coimbatore, Tamil Nadu, India – 641 108, India';
const UPDATED = 'November 20, 2026';
/* ====================== */

const PRIVACY_PILLARS = [
  {
    title: 'Zero Data Selling',
    desc: 'We never sell or rent your business or personal contact details to third parties.',
    icon: 'check',
  },
  {
    title: 'DPDP Act 2023 Ready',
    desc: 'Full right to access, correct, or erase your personal data under Indian law.',
    icon: 'user',
  },
  {
    title: 'Purpose-Limited Use',
    desc: 'Collected strictly to quote, fulfil orders, and support your engineering needs.',
    icon: 'sliders',
  },
  {
    title: 'Protected Storage',
    desc: 'Safeguarded with hashed credentials and controlled technical access.',
    icon: 'lock',
  },
];

const SECTIONS = [
  {
    id: 'information',
    title: 'Information We Collect',
    icon: 'layers',
    body: (
      <>
        <p>
          We collect only the information we need to respond to you and run our website and online
          store. This may include:
        </p>
        <ul className="pp-list">
          <li>
            <b>Contact details:</b> name, company name, email address, phone number and address that
            you enter in our enquiry, contact or subscription forms.
          </li>
          <li>
            <b>Account details:</b> name, email address and a password (stored in protected form)
            when you create an account or log in.
          </li>
          <li>
            <b>Order and cart details:</b> products you add to your cart, order history and
            delivery information when you use our online store.
          </li>
          <li>
            <b>Enquiry content:</b> the requirements, specifications and messages you send us.
          </li>
          <li>
            <b>Technical data:</b> IP address, browser type, device information and pages visited,
            collected automatically when you use the website.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How We Use Your Information',
    icon: 'gear',
    body: (
      <>
        <p>We use your information to:</p>
        <ul className="pp-list">
          <li>Respond to enquiries and provide quotations for our products and custom solutions.</li>
          <li>Create and manage your account, and process and deliver your orders.</li>
          <li>Send order updates and service-related communication.</li>
          <li>
            Send newsletters or product updates, only if you have subscribed. You can unsubscribe at
            any time.
          </li>
          <li>Improve our website, products and customer service.</li>
          <li>Prevent fraud and misuse, and comply with legal obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and Similar Technologies',
    icon: 'sliders',
    body: (
      <p>
        Our website uses cookies and local storage to keep you logged in, remember your cart and
        understand how the site is used. You can block or delete cookies in your browser settings,
        but some features, such as the cart and login, may not work properly without them.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Sharing of Information',
    icon: 'grid',
    body: (
      <>
        <p>We do not sell your personal information. We share it only when necessary:</p>
        <ul className="pp-list">
          <li>
            With service providers who help us operate the website, host our data, process
            payments, send emails or deliver orders, and who are bound to protect your data.
          </li>
          <li>When required by law, court order or a government authority.</li>
          <li>To protect our rights, property or safety, or those of our customers.</li>
          <li>
            In connection with a merger, acquisition or sale of business assets, in which case you
            will be informed.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Data Retention',
    icon: 'trend',
    body: (
      <p>
        We keep your personal information only as long as needed for the purposes described in this
        policy, or as required by applicable law (for example, tax and accounting records). When it
        is no longer needed, we delete or anonymise it.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'Data Security',
    icon: 'lock',
    body: (
      <p>
        We use reasonable technical and organisational measures to protect your information against
        unauthorised access, loss or misuse. No method of transmission over the internet is
        completely secure, so we cannot guarantee absolute security. Please keep your account
        password confidential.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your Rights',
    icon: 'user',
    body: (
      <>
        <p>
          Subject to applicable law, including the Digital Personal Data Protection Act, 2023
          (India), you may:
        </p>
        <ul className="pp-list">
          <li>Ask for access to the personal information we hold about you.</li>
          <li>Ask us to correct inaccurate or incomplete information.</li>
          <li>Ask us to delete your information, subject to legal retention requirements.</li>
          <li>Withdraw your consent to marketing communication at any time.</li>
        </ul>
        <p className="pp-callout">
          To exercise any of these rights, email us directly at{' '}
          {EMAIL.map((addr, idx) => (
            <span key={addr}>
              {idx > 0 && ' or '}
              <a href={`mailto:${addr}`}>{addr}</a>
            </span>
          ))}
          .
        </p>
      </>
    ),
  },
  {
    id: 'links',
    title: 'Third-Party Links',
    icon: 'right',
    body: (
      <p>
        Our website may contain links to other websites. We are not responsible for the privacy
        practices or content of those sites, and we encourage you to read their privacy policies.
      </p>
    ),
  },
  {
    id: 'children',
    title: "Children's Privacy",
    icon: 'check',
    body: (
      <p>
        Our website and services are intended for businesses and adults. We do not knowingly
        collect personal information from children under 18. If you believe a child has provided us
        information, please contact us and we will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    icon: 'wrench',
    body: (
      <p>
        We may update this policy from time to time. The latest version will always be available on
        this page with the updated date shown at the top. Continued use of the website after changes
        means you accept the updated policy.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    icon: 'mail',
    body: (
      <>
        <p>
          If you have questions or concerns about this policy or how we handle your data, reach out
          to our team:
        </p>
        <div className="pp-contact-grid">
          <div className="pp-contact-item">
            <span>Company</span>
            <b>{COMPANY}</b>
          </div>
          <div className="pp-contact-item">
            <span>Email</span>
            <div className="pp-contact-links">
              {EMAIL.map((addr) => (
                <a key={addr} href={`mailto:${addr}`}>
                  {addr}
                </a>
              ))}
            </div>
          </div>
          <div className="pp-contact-item">
            <span>Phone</span>
            <div className="pp-contact-links">
              {PHONE.map((num) => (
                <a key={num} href={`tel:${num.replace(/\s+/g, '')}`}>
                  {num}
                </a>
              ))}
            </div>
          </div>
          <div className="pp-contact-item">
            <span>Address</span>
            <b>{ADDRESS}</b>
          </div>
        </div>
      </>
    ),
  },
];

const PAGE_CSS = `
  .pp-sec {
    padding-top: 28px;
    padding-bottom: 54px;
    overflow-x: hidden;
  }

  .pp-pillars {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    margin-bottom: 28px;
  }

  .pp-pillar-card {
    background: linear-gradient(180deg, #fffaf5 0%, #fff0e3 100%);
    border: 1.5px solid #f0cfb3;
    border-radius: 14px;
    padding: 16px;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    box-shadow: 0 6px 18px rgba(49, 25, 11, 0.05);
  }

  .pp-pillar-ico {
    flex: 0 0 38px;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: #ffffff;
    border: 1.5px solid #f4c9a6;
    color: var(--orange, #eb5e01);
    display: grid;
    place-items: center;
  }

  .pp-pillar-card h3 {
    margin: 0 0 4px;
    font-size: 14.5px;
    font-weight: 800;
    color: var(--maroon, #4d100f);
  }

  .pp-pillar-card p {
    margin: 0;
    font-size: 12.8px;
    line-height: 1.45;
    color: var(--muted, #6b5649);
  }

  .pp-layout {
    display: grid;
    grid-template-columns: 275px minmax(0, 1fr);
    gap: 28px;
    align-items: start;
  }

  .pp-toc {
    position: sticky;
    top: 92px;
  }

  .pp-toc-card {
    background: #ffffff;
    border: 1.5px solid var(--line, #f0d2bd);
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(49, 25, 11, 0.06);
  }

  .pp-toc-hd {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 13px 16px;
    background: linear-gradient(125deg, #31190b 0%, #692d0e 65%, #d95b0d 100%);
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    border-bottom: 2.5px solid var(--orange, #eb5e01);
  }

  .pp-toc-ico {
    width: 28px;
    height: 28px;
    border-radius: 7px;
    background: rgba(255, 255, 255, 0.14);
    color: #ffbe7b;
    display: grid;
    place-items: center;
  }

  .pp-toc-nav {
    display: flex;
    flex-direction: column;
    padding: 8px;
    gap: 4px;
  }

  .pp-toc-link {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 8px 10px;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.3;
    color: var(--text, #2a1a12);
    text-decoration: none;
    transition: background 0.18s ease, color 0.18s ease;
  }

  .pp-toc-link:hover {
    background: #fff3e8;
    color: var(--orange, #eb5e01);
  }

  .pp-toc-num {
    flex: 0 0 24px;
    height: 22px;
    border-radius: 6px;
    background: #fdf2e8;
    border: 1px solid #f0cfb3;
    color: var(--orange, #eb5e01);
    font-size: 11px;
    font-weight: 800;
    display: grid;
    place-items: center;
  }

  .pp-toc-link:hover .pp-toc-num {
    background: var(--orange, #eb5e01);
    border-color: var(--orange, #eb5e01);
    color: #ffffff;
  }

  .pp-main {
    min-width: 0;
  }

  .pp-intro-card {
    background: #ffffff;
    border: 1.5px solid var(--line, #f0d2bd);
    border-left: 5px solid var(--orange, #eb5e01);
    border-radius: 14px;
    padding: 20px 22px;
    margin-bottom: 20px;
    box-shadow: 0 6px 20px rgba(49, 25, 11, 0.05);
  }

  .pp-meta-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 12px;
  }

  .pp-date-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12.5px;
    font-weight: 700;
    color: var(--maroon, #4d100f);
    background: #fff1e6;
    border: 1px solid #f2c49f;
    padding: 4px 12px;
    border-radius: 999px;
  }

  .pp-jurisdiction {
    font-size: 12px;
    font-weight: 700;
    color: var(--brown, #7a2a0c);
    background: #f8efe6;
    border: 1px solid #e6cdb7;
    padding: 4px 11px;
    border-radius: 999px;
  }

  .pp-intro-card p {
    margin: 0;
    font-size: 14.8px;
    line-height: 1.68;
    color: var(--text, #2a1a12);
  }

  .pp-sections {
    display: grid;
    gap: 16px;
    margin-bottom: 28px;
  }

  .pp-card {
    scroll-margin-top: 96px;
    background: #ffffff;
    border: 1.5px solid var(--line, #f0d2bd);
    border-radius: 14px;
    padding: 20px 22px;
    box-shadow: 0 6px 18px rgba(49, 25, 11, 0.04);
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .pp-card:hover {
    border-color: #ebb78f;
    box-shadow: 0 10px 24px rgba(235, 94, 1, 0.08);
  }

  .pp-card-hd {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-bottom: 12px;
    margin-bottom: 14px;
    border-bottom: 1px solid #f4e2d3;
  }

  .pp-num-pill {
    flex: 0 0 auto;
    padding: 3px 9px;
    border-radius: 999px;
    background: var(--orange, #eb5e01);
    color: #ffffff;
    font-size: 12px;
    font-weight: 800;
  }

  .pp-sec-ico {
    flex: 0 0 32px;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: #fff3e8;
    border: 1px solid #f3caa8;
    color: var(--orange, #eb5e01);
    display: grid;
    place-items: center;
  }

  .pp-card-hd h2 {
    margin: 0;
    font-size: 18.5px;
    font-weight: 800;
    color: var(--maroon, #4d100f);
    line-height: 1.3;
  }

  .pp-card-body p {
    margin: 0 0 10px;
    font-size: 14.3px;
    line-height: 1.68;
    color: var(--text, #2a1a12);
  }

  .pp-card-body p:last-child {
    margin-bottom: 0;
  }

  .pp-card-body a {
    color: var(--orange, #eb5e01);
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  .pp-list {
    list-style: none;
    margin: 10px 0 0;
    padding: 0;
    display: grid;
    gap: 9px;
  }

  .pp-list li {
    position: relative;
    padding-left: 20px;
    font-size: 14px;
    line-height: 1.6;
    color: var(--text, #2a1a12);
  }

  .pp-list li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 8px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--orange, #eb5e01);
  }

  .pp-list li b {
    color: var(--dark, #31190b);
  }

  .pp-callout {
    margin-top: 12px !important;
    background: #fff8f2;
    border: 1px solid #f0cfb3;
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13.8px !important;
  }

  .pp-contact-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 12px;
  }

  .pp-contact-item {
    background: #fdf9f4;
    border: 1px solid #efd5bf;
    border-radius: 10px;
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .pp-contact-item span {
    font-size: 11.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    color: var(--muted, #6b5649);
  }

  .pp-contact-links {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .pp-contact-item b,
  .pp-contact-item a {
    font-size: 14px;
    color: var(--dark, #31190b);
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .pp-contact-item a {
    color: var(--orange, #eb5e01);
    font-weight: 700;
  }

  .pp-footer-cta {
    background: linear-gradient(135deg, #2b1408 0%, #632a0d 60%, #c9500a 100%);
    border-radius: 16px;
    padding: 24px 26px;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 18px;
  }

  .pp-footer-cta h3 {
    margin: 0 0 4px;
    font-size: 19.5px;
    color: #ffffff;
  }

  .pp-footer-cta p {
    margin: 0;
    font-size: 13.8px;
    color: #f3dcc8;
  }

  .pp-footer-btns {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
  }

  .pp-ghost-btn {
    background: rgba(255, 255, 255, 0.12) !important;
    border-color: rgba(255, 255, 255, 0.35) !important;
    color: #ffffff !important;
  }

  .pp-ghost-btn:hover {
    background: rgba(255, 255, 255, 0.22) !important;
  }

  @media (max-width: 1024px) {
    .pp-pillars {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 860px) {
    .pp-layout {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .pp-toc {
      position: static;
    }

    .pp-toc-nav {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 6px;
      padding: 10px;
    }

    .pp-toc-link {
      border: 1px solid #edd3be;
      background: #fffaf5;
      border-radius: 999px;
      padding: 6px 11px;
      font-size: 12px;
    }
  }

  @media (max-width: 580px) {
    .pp-sec {
      padding-top: 20px;
    }

    .pp-pillars,
    .pp-contact-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .pp-intro-card,
    .pp-card {
      padding: 16px 15px;
    }

    .pp-card-hd h2 {
      font-size: 16.5px;
    }

    .pp-footer-cta {
      padding: 20px 18px;
    }

    .pp-footer-btns {
      width: 100%;
    }

    .pp-footer-btns .btn {
      flex: 1;
      justify-content: center;
    }
  }
`;

export default function PrivacyPolicy() {
  return (
    <>
      <Banner
        kicker="Trust & Compliance"
        title="Privacy Policy"
        sub="Transparent, Responsible Data Protection for Our Customers & Partners"
        img="/images/banner-toroid.jpg"
      />
      <Crumbs trail={[['Privacy Policy']]} />

      <section className="sec pp-sec">
        <div className="wrap">
          {/* Top 4-Pillar "Privacy at a Glance" Strip */}
          <div className="pp-pillars">
            {PRIVACY_PILLARS.map((item) => (
              <div className="pp-pillar-card" key={item.title}>
                <div className="pp-pillar-ico">
                  <Icon name={item.icon} size={20} className="" />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pp-layout">
            {/* Sticky Left Table of Contents */}
            <aside className="pp-toc" aria-label="Privacy Policy Sections">
              <div className="pp-toc-card">
                <div className="pp-toc-hd">
                  <span className="pp-toc-ico">
                    <Icon name="layers" size={16} className="" />
                  </span>
                  <span>Policy Contents</span>
                </div>

                <nav className="pp-toc-nav">
                  {SECTIONS.map((sec, i) => (
                    <a key={sec.id} href={`#${sec.id}`} className="pp-toc-link">
                      <span className="pp-toc-num">{String(i + 1).padStart(2, '0')}</span>
                      <span>{sec.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Right Policy Clauses */}
            <div className="pp-main">
              {/* Intro Card */}
              <div className="pp-intro-card">
                <div className="pp-meta-row">
                  <span className="pp-date-badge">
                    <Icon name="check" size={14} className="" /> Last Updated: {UPDATED}
                  </span>
                  <span className="pp-jurisdiction">DPDP Act, 2023 (India)</span>
                </div>

                <p>
                  <b>{COMPANY}</b> (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) respects your
                  privacy. This policy explains what personal information we collect through our
                  website and online store, how we use it, and the choices you have. By using our
                  website, you agree to the practices described here.
                </p>
              </div>

              {/* Numbered Section Cards */}
              <div className="pp-sections">
                {SECTIONS.map((sec, i) => (
                  <article key={sec.id} id={sec.id} className="pp-card">
                    <div className="pp-card-hd">
                      <span className="pp-num-pill">{String(i + 1).padStart(2, '0')}</span>
                      <div className="pp-sec-ico">
                        <Icon name={sec.icon} size={18} className="" />
                      </div>
                      <h2>{sec.title}</h2>
                    </div>

                    <div className="pp-card-body">{sec.body}</div>
                  </article>
                ))}
              </div>

              {/* Bottom Assistance Banner */}
              <div className="pp-footer-cta">
                <div>
                  <h3>Need Assistance With Your Account or Data?</h3>
                  <p>
                    Contact our team to update your details, manage preferences, or ask a question.
                  </p>
                </div>
                <div className="pp-footer-btns">
                  <a href={`mailto:${EMAIL[0]}`} className="btn">
                    <Icon name="mail" size={16} className="" />
                    <span>Email Privacy Team</span>
                  </a>
                  <Link href="/contact" className="btn ghost pp-ghost-btn">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      </section>
    </>
  );
}