import CartClient from '@/components/CartClient';
import { Banner, Crumbs } from '@/components/PageBanner';

export const metadata = {
  title: 'Your Cart',
  description:
    'Review your selected toroidal transformers, inductors, and magnetic components in your Magnova Electronics cart and submit your order request.',
  alternates: {
    canonical: '/cart',
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'Your Cart | Magnova Electronics',
    description:
      'Review your selected magnetic components and submit your order request with Magnova Electronics.',
    url: '/cart',
    type: 'website',
    images: [
      {
        url: '/images/hero-products.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Cart',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Cart | Magnova Electronics',
    description:
      'Review your selected magnetic components and submit your order request.',
    images: ['/images/hero-products.jpg'],
  },
};

export default function Cart() {
  return (
    <>
      <Banner
        title="Your Cart"
        sub="Review your selected magnetic components and submit your order request."
        img="/images/hero-products.jpg"
      />
      <Crumbs trail={[['Online Store', '/online-store'], ['Cart']]} />
      <section className="sec">
        <div className="wrap">
          <CartClient />
        </div>
      </section>
    </>
  );
}