import CartClient from '@/components/CartClient';
import { Banner, Crumbs } from '@/components/PageBanner';

export const metadata = { title: 'Your Cart' };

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