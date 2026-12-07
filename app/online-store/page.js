import Icon from '@/components/Icon';
import StoreClient from '@/components/StoreClient';
import { Banner, Crumbs } from '@/components/PageBanner';
import { getDb } from '@/lib/db';

export const metadata = {
  title: 'Online Store | Order Toroidal Transformers, Inductors & Magnetics',
  description:
    'Browse and order standard toroidal power transformers, high-frequency ferrite transformers, common mode chokes, and power line filter inductors online from Magnova Electronics.',
  keywords: [
    'Magnova Online Store',
    'Buy Toroidal Transformers Online India',
    'High Frequency Ferrite Transformers Store',
    'Common Mode Chokes Inductors Online',
    'Power Line Filter Inductors',
    'Magnetic Components Online Store Coimbatore',
  ],
  alternates: {
    canonical: '/online-store',
  },
  openGraph: {
    title: 'Magnova Online Store | Standard Magnetic Components',
    description:
      'Select quality-tested toroidal transformers, inductors, and high-frequency magnetics online with reliable shipping and engineering support.',
    url: '/online-store',
    type: 'website',
    images: [
      {
        url: '/images/hero-products.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Online Store',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Magnova Online Store | Standard Magnetic Components',
    description:
      'Order standard toroidal transformers, common mode chokes, and inductors online from Magnova Electronics.',
    images: ['/images/hero-products.jpg'],
  },
};
export const dynamic = 'force-dynamic';

const FALLBACK_PRODUCTS = [
  {
    id: 1,
    slug: 'toroidal-power-transformer',
    name: 'Toroidal Power Transformer',
    category: 'Toroidal Transformers',
    short: 'Low-loss, low-stray-field toroidal power transformer custom-wound to specification.',
    card: '/images/banner-toroid.jpg',
    image: '/images/banner-toroid.jpg',
    sku: 'MAG-TT-101',
    specs: '50VA – 5000VA | 50/60Hz | Class F/H Insulation',
    in_stock: 1,
    popularity: 100,
  },
  {
    id: 2,
    slug: 'high-frequency-ferrite-transformer',
    name: 'High Frequency Ferrite Transformer',
    category: 'Toroidal Transformers',
    short: 'Compact SMPS and inverter ferrite core transformers for high-efficiency power conversion.',
    card: '/images/hero-products.jpg',
    image: '/images/hero-products.jpg',
    sku: 'MAG-HF-102',
    specs: '20kHz – 500kHz | EE / ETD / PQ Cores',
    in_stock: 1,
    popularity: 95,
  },
  {
    id: 3,
    slug: 'toroidal-common-mode-choke',
    name: 'Toroidal Common Mode Choke',
    category: 'Inductors',
    short: 'High-attenuation EMI/EMC line filter chokes for industrial and EV power electronics.',
    card: '/images/toroidal-2.jpg',
    image: '/images/toroidal-2.jpg',
    sku: 'MAG-IN-201',
    specs: '1A – 100A | High Impedance | RoHS Compliant',
    in_stock: 1,
    popularity: 90,
  },
  {
    id: 4,
    slug: 'power-line-filter-inductor',
    name: 'Power Line Filter Inductor',
    category: 'Inductors',
    short: 'High-current DC/AC storage and differential-mode inductors with low core loss.',
    card: '/images/main-inductors.jpg',
    image: '/images/main-inductors.jpg',
    sku: 'MAG-IN-202',
    specs: 'Sendust / Iron Powder / Ferrite | Custom Inductance',
    in_stock: 1,
    popularity: 85,
  },
];

const MOBILE_STORE_CSS = `
  @media (max-width: 768px) {
    .st-sec {
      padding-top: 16px !important;
      padding-bottom: 32px !important;
      overflow-x: hidden !important;
    }

    .st-sec .wrap,
    .st-sec .wrap > *,
    .st-sec [class*="store"],
    .st-sec [class*="st-"] {
      max-width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    .st-sec button[class*="filter"],
    .st-sec button[class*="tog"],
    .st-sec .filter-btn,
    .st-sec .st-filter-btn,
    .st-sec .mob-filter-btn {
      width: 100% !important;
      max-width: 100% !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 8px !important;
      padding: 10px 14px !important;
      font-size: 13.5px !important;
      white-space: normal !important;
      box-sizing: border-box !important;
    }

    .st-sec h2 {
      font-size: 20px !important;
      line-height: 1.25 !important;
      margin-bottom: 4px !important;
    }

    .st-sec [class*="pills"],
    .st-sec [class*="tabs"],
    .st-sec [class*="cats"],
    .st-sec [class*="chips"],
    .st-sec .st-bar,
    .st-sec .store-bar {
      display: flex !important;
      flex-wrap: wrap !important;
      overflow-x: visible !important;
      gap: 6px !important;
      width: 100% !important;
      max-width: 100% !important;
      margin-bottom: 14px !important;
    }

    .st-sec [class*="pills"] button,
    .st-sec [class*="tabs"] button,
    .st-sec [class*="cats"] button,
    .st-sec [class*="chips"] button,
    .st-sec .st-bar button,
    .st-sec .store-bar button {
      flex: 0 1 auto !important;
      padding: 6px 11px !important;
      font-size: 12px !important;
      line-height: 1.2 !important;
      white-space: nowrap !important;
    }

    .st-sec .grid,
    .st-sec [class*="grid"] {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 10px !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    .st-sec .grid > *,
    .st-sec [class*="grid"] > * {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      margin: 0 !important;
      padding: 10px !important;
      border-radius: 12px !important;
      display: flex !important;
      flex-direction: column !important;
      box-sizing: border-box !important;
      overflow: hidden !important;
    }

    .st-sec .grid > * span:first-child,
    .st-sec [class*="grid"] > * [class*="tag"],
    .st-sec [class*="grid"] > * [class*="cat"],
    .st-sec [class*="grid"] > * [class*="badge"] {
      font-size: 9.5px !important;
      padding: 3px 7px !important;
      line-height: 1.2 !important;
      max-width: 100% !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: nowrap !important;
      align-self: flex-start !important;
    }

    .st-sec .grid img,
    .st-sec [class*="grid"] img {
      width: 100% !important;
      max-width: 100% !important;
      height: 115px !important;
      object-fit: contain !important;
      background: #ffffff !important;
      border-radius: 8px !important;
      padding: 6px !important;
      margin: 6px 0 8px !important;
      box-sizing: border-box !important;
    }

    .st-sec .grid h3,
    .st-sec [class*="grid"] h3 {
      font-size: 13px !important;
      line-height: 1.3 !important;
      margin: 0 0 4px !important;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .st-sec .grid p,
    .st-sec [class*="grid"] p {
      font-size: 11.5px !important;
      line-height: 1.38 !important;
      margin: 0 0 8px !important;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .st-sec .grid button,
    .st-sec .grid a.btn,
    .st-sec [class*="grid"] button,
    .st-sec [class*="grid"] a.btn {
      width: 100% !important;
      max-width: 100% !important;
      padding: 7px 8px !important;
      font-size: 11.5px !important;
      justify-content: center !important;
      margin-top: auto !important;
    }

    .st-sec .card.trust {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 8px !important;
      padding: 12px !important;
      margin-top: 18px !important;
      border-radius: 14px !important;
    }

    .st-sec .card.trust > div {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      text-align: center !important;
      gap: 5px !important;
      padding: 8px 6px !important;
      background: #fffaf5;
      border: 1px solid #f2d5be;
      border-radius: 10px;
      font-size: 12px !important;
      font-weight: 700 !important;
    }

    .st-sec .how {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 8px !important;
      padding: 12px !important;
      margin-top: 12px !important;
      border-radius: 14px !important;
    }

    .st-sec .how b {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      font-size: 14px !important;
    }

    .st-sec .how span {
      display: block !important;
      background: #ffffff;
      border: 1px solid #efd2ba;
      border-radius: 9px;
      padding: 7px 9px !important;
      font-size: 11.5px !important;
      font-weight: 700 !important;
      color: var(--dark, #31190b);
    }
  }
`;

export default async function Store() {
  let products = FALLBACK_PRODUCTS;

  try {
    const db = await getDb();
    const rows = await db
      .prepare('SELECT * FROM store_products ORDER BY popularity DESC')
      .all();

    if (rows && rows.length) {
      products = rows.map(({ price, ...rest }) => rest);
    }
  } catch (err) {
    console.error('Store DB unavailable on serverless runtime, using fallback products:', err);
  }

  return (
    <>
      <Banner
        title="Magnova Online Store"
        sub="Select Standard Magnetic Components Online – Add to Cart & Proceed to Checkout"
        img="/images/hero-products.jpg"
      />
      <Crumbs trail={[['Online Store']]} />
      <section className="sec st-sec">
        <div className="wrap">
          <StoreClient products={products} />

          <div className="card trust">
            {[
              ['check', 'Quality Tested'],
              ['truck', 'Reliable Shipping'],
              ['gear', 'Custom Specs Available'],
              ['headset', 'Engineering Support'],
            ].map(([i, t]) => (
              <div key={t}>
                <Icon name={i} size={28} />
                {t}
              </div>
            ))}
          </div>

          <div className="how">
            <b>
              <Icon name="cart" className="" style={{ marginRight: 8 }} />
              How to Order?
            </b>
            {[
              'Select Products',
              'Add to Cart',
              'Login & Checkout',
              'Get it Delivered',
            ].map((t, i) => (
              <span key={t}>
                {i + 1}. {t}
                {i < 3 && ' →'}
              </span>
            ))}
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: MOBILE_STORE_CSS }} />
      </section>
    </>
  );
}