import Link from 'next/link';
import Icon from '@/components/Icon';
import { Banner, Crumbs } from '@/components/PageBanner';

export const metadata = {
  title: 'Terms & Conditions | Website, Orders & Custom Magnetics Terms',
  description:
    'Read the Terms & Conditions governing the use of Magnova Electronics’ website, online store orders, custom magnetics quotations, intellectual property protection, and warranty terms.',
  keywords: [
    'Magnova Electronics Terms and Conditions',
    'Custom Magnetics Order Terms India',
    'Magnova Online Store Terms',
    'Transformer Quotation Terms Coimbatore',
    'Magnova Commercial Guidelines',
  ],
  alternates: {
    canonical: '/terms-and-conditions',
  },
  openGraph: {
    title: 'Terms & Conditions | Magnova Electronics',
    description:
      'Clear guidelines for using the Magnova Electronics website, online store, quotations, and custom engineering services.',
    url: '/terms-and-conditions',
    type: 'website',
    images: [
      {
        url: '/images/banner-toroid.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Terms and Conditions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms & Conditions | Magnova Electronics',
    description:
      'Terms and conditions governing website usage, online orders, and custom magnetic component quotations at Magnova Electronics.',
    images: ['/images/banner-toroid.jpg'],
  },
};

/* ===== EDIT THESE ===== */
const COMPANY = 'Magnova Electronics';
const EMAIL = ['Prabhu@magnovaelectronics.com', 'magnovaelectronics@gmail.com'];
const PHONE = ['+91 9894662748', '+91 9943079816'];
const ADDRESS = 'Coimbatore, Tamil Nadu, India – 641 108, India';
const JURISDICTION = 'Coimbatore, Tamil Nadu';
const UPDATED = 'November 20, 2026';
/* ====================== */

const TERMS_PILLARS = [
  {
    title: 'Custom IP Protected',
    desc: 'Drawings and specs you share for custom magnetics remain strictly yours.',
    icon: 'lock',
  },
  {
    title: 'Clear Quotations',
    desc: 'Transparent INR pricing, validity periods, and GST/dispatch terms.',
    icon: 'sliders',
  },
  {
    title: '7-Day Standard Support',
    desc: 'Prompt replacement or resolution for verified defective standard items.',
    icon: 'check',
  },
  {
    title: 'Indian Law Governed',
    desc: `Governed by Indian commercial law under ${JURISDICTION} jurisdiction.`,
    icon: 'gear',
  },
];

const SECTIONS = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    icon: 'check',
    body: (
      <p>
        By accessing or using this website and our online store, you agree to be bound by these
        Terms and Conditions and our <Link href="/privacy-policy">Privacy Policy</Link>. If you do
        not agree, please do not use the website.
      </p>
    ),
  },
  {
    id: 'use',
    title: 'Use of the Website',
    icon: 'sliders',
    body: (
      <>
        <p>You agree to use the website only for lawful purposes. You must not:</p>
        <ul className="pp-list">
          <li>
            Attempt to gain unauthorised access to the website, our servers or other users&apos;
            accounts.
          </li>
          <li>Introduce viruses, malicious code or anything that disrupts the website.</li>
          <li>Copy, scrape or reuse our content in bulk without written permission.</li>
          <li>Submit false, misleading or fraudulent information in forms or orders.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'User Accounts',
    icon: 'user',
    body: (
      <p>
        To use certain features, such as the cart and online store, you may need to create an
        account. You are responsible for keeping your login details confidential and for all
        activity under your account. Please notify us immediately if you suspect unauthorised use.
        We may suspend or close accounts that violate these terms.
      </p>
    ),
  },
  {
    id: 'products',
    title: 'Products and Information',
    icon: 'grid',
    body: (
      <p>
        We try to keep product descriptions, images, specifications and availability accurate.
        However, the information on this website is for general guidance and may contain errors or
        change without notice. Product images are for illustration, and actual products may differ
        slightly. Please confirm technical specifications with our team before placing an order for
        a specific application.
      </p>
    ),
  },
  {
    id: 'custom',
    title: 'Custom Orders and Quotations',
    icon: 'wrench',
    body: (
      <p>
        Custom magnetic components are made to your specifications. Quotations are valid for the
        period stated in the quotation, and pricing and delivery times may change if specifications
        or quantities change. Custom-made items are generally non-cancellable and non-returnable
        once production has started, unless agreed in writing.
      </p>
    ),
  },
  {
    id: 'orders',
    title: 'Orders, Pricing and Payment',
    icon: 'layers',
    body: (
      <ul className="pp-list">
        <li>
          All prices are in Indian Rupees (INR) unless stated otherwise. Applicable taxes, such as
          GST, and shipping charges are shown or communicated at checkout or in the quotation.
        </li>
        <li>
          Placing an order is an offer to buy. We may accept or decline any order, for example due
          to stock issues, pricing errors or suspected fraud.
        </li>
        <li>
          Payment must be made through the methods offered on the website or as agreed in writing.
        </li>
        <li>
          We reserve the right to correct pricing or listing errors, even after an order is placed,
          and to cancel and refund the affected order.
        </li>
      </ul>
    ),
  },
  {
    id: 'shipping',
    title: 'Shipping and Delivery',
    icon: 'trend',
    body: (
      <p>
        Delivery timelines are estimates and not guarantees. We are not liable for delays caused by
        couriers, weather, strikes or other events outside our control. Risk of loss passes to you
        when the goods are handed to the carrier. Please inspect your package on delivery and
        report visible damage within 48 hours.
      </p>
    ),
  },
  {
    id: 'returns',
    title: 'Returns, Refunds and Warranty',
    icon: 'gear',
    body: (
      <p>
        If you receive a defective or incorrect standard product, contact us within 7 days of
        delivery with your order details and photos. After verification, we will repair, replace or
        refund the item at our discretion. Products damaged through misuse, incorrect installation
        or operation outside the stated specifications are not covered. Any warranty period will be
        stated in your quotation or order confirmation.
      </p>
    ),
  },
  {
    id: 'ip',
    title: 'Intellectual Property',
    icon: 'lock',
    body: (
      <p>
        All content on this website, including the {COMPANY} name, logo, text, images, graphics and
        designs, belongs to {COMPANY} or its licensors and is protected by applicable intellectual
        property laws. You may not reproduce, distribute or modify any content without our prior
        written permission. Designs and specifications you share with us for custom orders remain
        yours, and we will not disclose them to third parties except as needed to fulfil your order.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of Liability',
    icon: 'cpu',
    body: (
      <p>
        To the fullest extent permitted by law, {COMPANY} is not liable for any indirect, incidental
        or consequential loss, including loss of profit, data or business, arising from the use of
        the website or products. Our total liability for any claim relating to an order is limited
        to the amount you paid for that order. The website is provided on an &quot;as is&quot; and
        &quot;as available&quot; basis, and we do not guarantee that it will be uninterrupted or
        error-free.
      </p>
    ),
  },
  {
    id: 'links',
    title: 'Third-Party Links',
    icon: 'right',
    body: (
      <p>
        This website may link to third-party websites. We do not control or endorse them and are not
        responsible for their content or practices.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to These Terms',
    icon: 'sliders',
    body: (
      <p>
        We may update these terms from time to time. The latest version will always be on this page
        with the updated date shown at the top. Continued use of the website after changes means you
        accept the updated terms.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing Law',
    icon: 'check',
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute arising from them or from your
        use of the website will be subject to the exclusive jurisdiction of the courts at{' '}
        <b>{JURISDICTION}</b>.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    icon: 'mail',
    body: (
      <>
        <p>For any questions about these terms, reach out to our team:</p>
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

  .pp-list:first-child {
    margin-top: 0;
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

export default function Terms() {
  return (
    <>
      <Banner
        kicker="Commercial & Website Guidelines"
        title="Terms & Conditions"
        sub="Clear Guidelines for Using Our Website, Engineering Services & Online Store"
        img="/images/banner-toroid.jpg"
      />
      <Crumbs trail={[['Terms & Conditions']]} />

      <section className="sec pp-sec">
        <div className="wrap">
          {/* Top 4-Pillar "Terms at a Glance" Strip */}
          <div className="pp-pillars">
            {TERMS_PILLARS.map((item) => (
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
            <aside className="pp-toc" aria-label="Terms and Conditions Sections">
              <div className="pp-toc-card">
                <div className="pp-toc-hd">
                  <span className="pp-toc-ico">
                    <Icon name="layers" size={16} className="" />
                  </span>
                  <span>Terms Contents</span>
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

            {/* Right Terms Clauses */}
            <div className="pp-main">
              {/* Intro Card */}
              <div className="pp-intro-card">
                <div className="pp-meta-row">
                  <span className="pp-date-badge">
                    <Icon name="check" size={14} className="" /> Last Updated: {UPDATED}
                  </span>
                  <span className="pp-jurisdiction">Jurisdiction: {JURISDICTION}</span>
                </div>

                <p>
                  Welcome to <b>{COMPANY}</b>. Please read these Terms and Conditions carefully
                  before using our website or placing an order. They set out your rights and
                  responsibilities and ours.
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
                  <h3>Questions About Orders, Quotations, or Custom Terms?</h3>
                  <p>
                    Reach out to our commercial and engineering team for clarification before
                    placing an order.
                  </p>
                </div>
                <div className="pp-footer-btns">
                  <Link href="/assistance" className="btn">
                    <Icon name="wrench" size={16} className="" />
                    <span>Request Quotation</span>
                  </Link>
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