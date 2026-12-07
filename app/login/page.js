import AuthForm from '@/components/AuthForm';
import { Banner, Crumbs } from '@/components/PageBanner';

export const metadata = {
  title: 'Login / Register | Client & Order Portal',
  description:
    'Sign in or register for a Magnova Electronics account to manage your online store orders, track shipments, and submit technical enquiries.',
  alternates: {
    canonical: '/login',
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'Login / Register | Magnova Electronics',
    description:
      'Access your Magnova Electronics account to manage store orders and technical enquiries.',
    url: '/login',
    type: 'website',
    images: [
      {
        url: '/images/hero-products.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Account Portal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Login / Register | Magnova Electronics',
    description:
      'Access your Magnova Electronics account to manage store orders and technical enquiries.',
    images: ['/images/hero-products.jpg'],
  },
};

export default function Login() {
  return (
    <>
      <Banner
        title="Login / Register"
        sub="Access your Magnova account to manage store orders and technical enquiries."
      />
      <Crumbs trail={[['Login / Register']]} />
      <section className="sec" style={{ paddingTop: 28, paddingBottom: 48 }}>
        <div className="wrap">
          <AuthForm />
        </div>
      </section>
    </>
  );
}