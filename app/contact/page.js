import ContactHub from '@/components/ContactHub';
import { Banner, Crumbs } from '@/components/PageBanner';

export const metadata = {
  title: 'Contact Us | Enquiries, Custom Quotes & Technical Support',
  description:
    'Contact Magnova Electronics in Coimbatore, Tamil Nadu for custom toroidal transformer quotes, inductor specifications, datasheets, and engineering support.',
  keywords: [
    'Contact Magnova Electronics',
    'Transformer Manufacturer Coimbatore Contact',
    'Custom Magnetics Quotation India',
    'Magnova Magnetic Components Address',
    'Magnetic Component Technical Support',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | Magnova Electronics',
    description:
      'Get in touch with Magnova Electronics in Coimbatore for product enquiries, custom magnetic component quotes, and technical support.',
    url: '/contact',
    type: 'website',
    images: [
      {
        url: '/images/facility.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Facility and Contact Details',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Magnova Electronics',
    description:
      'Reach Magnova Electronics for custom transformer quotes, datasheets, and engineering support.',
    images: ['/images/facility.jpg'],
  },
};

export default function Contact() {
  return (
    <>
      <Banner
        title="Contact Us"
        sub="Get in touch with Magnova for enquiries, product requirements or technical support."
      />
      <Crumbs trail={[['Contact']]} />
      <ContactHub />
    </>
  );
}