import ContactHub from '@/components/ContactHub';
import { Banner, Crumbs } from '@/components/PageBanner';

export const metadata = { title: 'Contact Us' };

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