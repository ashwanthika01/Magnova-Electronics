import EnquiryForm from '@/components/EnquiryForm';
import Icon from '@/components/Icon';
import { Banner, Crumbs } from '@/components/PageBanner';
import { ENQUIRY_WHY } from '@/lib/data';


export const metadata = {
  title: 'Product Enquiry | Request Custom Magnetics & Transformer Quotes',
  description:
    'Submit a product enquiry to Magnova Electronics for custom toroidal transformers, inductors, high-frequency ferrite transformers, and SMPS magnetics.',
  keywords: [
    'Magnova Product Enquiry',
    'Custom Toroidal Transformer Quote',
    'Magnetic Component Quotation India',
    'Request Quote Inductors Transformers',
    'Custom Magnetics Specification Enquiry',
  ],
  alternates: {
    canonical: '/enquiry',
  },
  openGraph: {
    title: 'Product Enquiry | Magnova Electronics',
    description:
      'Share your specifications or drawings with Magnova Electronics for customized magnetic solutions, fast engineering response, and competitive quotations.',
    url: '/enquiry',
    type: 'website',
    images: [
      {
        url: '/images/toroidal-3.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Product Enquiry',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Product Enquiry | Magnova Electronics',
    description:
      'Request a custom quotation for toroidal transformers, inductors, and high-frequency magnetic components.',
    images: ['/images/toroidal-3.jpg'],
  },
};

export default function Enquiry({ searchParams }) {
  return (
    <>
      <Banner title="Product Enquiry" sub="Tell us your requirement. Our team will get back to you soon." />
      <Crumbs trail={[['Contact', '/contact'], ['Product Enquiry']]} />
      <section className="sec"><div className="wrap two">
        <aside className="card" style={{ padding: 16 }}>
          <img src="/images/toroidal-3.jpg" alt="Magnova products" style={{ borderRadius: 12 }} />
          <h3 className="h2" style={{ fontSize: 21, margin: '18px 0 8px' }}>Why Enquire with Magnova?</h3>
          {ENQUIRY_WHY.map(([i, t]) => <div className="li" key={t}><Icon name={i} size={30} /><b>{t}</b></div>)}
        </aside>
        <div className="card"><div className="fhead"><Icon name="mail" size={26} className="" /> Product Enquiry</div>
          <EnquiryForm variant="product" defaultCategory={searchParams?.product} /></div>
      </div></section>
    </>
  );
}
