import AuthForm from '@/components/AuthForm';
import { Banner, Crumbs } from '@/components/PageBanner';

export const metadata = { title: 'Login / Register' };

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