'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Icon from './Icon';
import { useApp } from './Providers';

export default function CartClient() {
  const { cart, setQty, remove, clear, user, ready } = useApp();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [done, setDone] = useState(null);

  const totalQty = cart.reduce((n, i) => n + (Number(i.qty) || 1), 0);

  async function place(e) {
    e.preventDefault();
    if (!user) {
      router.push('/login?next=/cart');
      return;
    }

    setBusy(true);
    setMsg(null);

    try {
      const f = Object.fromEntries(new FormData(e.target));
      const r = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...f,
          items: cart.map((i) => ({ id: i.id, qty: i.qty })),
        }),
      });
      const d = await r.json();
      setBusy(false);

      if (r.status === 401) {
        router.push('/login?next=/cart');
        return;
      }

      if (!r.ok) {
        setMsg(d.error || 'Could not place order. Please try again.');
        return;
      }

      setDone({
        ...d,
        customer: f,
        items: [...cart],
        totalQty,
      });
      clear();
    } catch {
      setBusy(false);
      setMsg('Network error while placing order. Please check your connection and retry.');
    }
  }

  if (!ready) {
    return (
      <div className="card form" style={{ textAlign: 'center', padding: 48 }}>
        <p style={{ color: 'var(--muted)' }}>Loading your cart…</p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="card form order-success">
        <div className="os-icon">
          <Icon name="check" size={38} className="" />
        </div>
        <h2>Order #{done.orderId} Confirmed!</h2>
        <p className="os-sub">
          Thank you, <b>{done.customer?.name}</b>. Your order request has been sent to our sales
          team. We will reach out shortly with pricing, dispatch, and delivery details.
        </p>

        <div className="os-box">
          <div className="os-row">
            <span>Items Requested:</span>
            <b>
              {done.items?.length || 0} {done.items?.length === 1 ? 'Product' : 'Products'} (
              {done.totalQty} {done.totalQty === 1 ? 'unit' : 'units'})
            </b>
          </div>
          <div className="os-row">
            <span>Contact:</span>
            <span>
              {done.customer?.phone} · {done.customer?.email}
            </span>
          </div>
          <div className="os-row">
            <span>Delivery Address:</span>
            <span>{done.customer?.address}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn" href="/online-store">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="card form" style={{ textAlign: 'center', padding: '48px 24px' }}>
        <div
          style={{
            marginBottom: 12,
            display: 'inline-flex',
            padding: 16,
            borderRadius: '50%',
            background: '#fff1e6',
          }}
        >
          <Icon name="cart" size={34} />
        </div>
        <h2 style={{ marginBottom: 8 }}>Your cart is empty</h2>
        <p style={{ color: 'var(--muted)', marginBottom: 20 }}>
          Explore our standard magnetic components and add items to place an order.
        </p>
        <Link className="btn" href="/online-store">
          Browse Online Store
        </Link>
      </div>
    );
  }

  return (
    <div className="two r cart-wrap">
      {/* Left: Cart Items */}
      <div className="cart-items-col">
        <div className="row" style={{ marginBottom: 14 }}>
          <h3 style={{ fontSize: 20 }}>
            Cart Items ({totalQty} {totalQty === 1 ? 'unit' : 'units'})
          </h3>
          <Link href="/online-store" style={{ color: 'var(--orange)', fontWeight: 600, fontSize: 14 }}>
            + Add More Items
          </Link>
        </div>

        <div className="cart-list">
          {cart.map((i) => (
            <div className="card cart-item" key={i.id}>
              <div className="ci-img">
                <img src={i.image || '/images/hero-products.jpg'} alt={i.name} />
              </div>

              <div className="ci-body">
                <div className="ci-head">
                  <div>
                    <h4>{i.name}</h4>
                    {i.spec && <p className="ci-spec">{i.spec}</p>}
                  </div>
                  <button
                    type="button"
                    className="ci-del"
                    onClick={() => remove(i.id)}
                    aria-label={`Remove ${i.name}`}
                  >
                    <Icon name="x" size={16} className="" /> Remove
                  </button>
                </div>

                <div className="ci-foot">
                  <div className="ci-unit">
                    Quantity: <b>{i.qty} {i.qty === 1 ? 'unit' : 'units'}</b>
                  </div>

                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => setQty(i.id, i.qty - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{i.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(i.id, i.qty + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card cart-summary">
          <div className="cs-row">
            <span>Selected Products</span>
            <b>{cart.length}</b>
          </div>
          <div className="cs-row total">
            <span>Total Units</span>
            <b>{totalQty}</b>
          </div>
        </div>
      </div>

      {/* Right: Login Gate or Customer Checkout Form */}
      {!user ? (
        <div className="card form" style={{ textAlign: 'center', padding: '36px 24px' }}>
          <div
            style={{
              marginBottom: 14,
              display: 'inline-flex',
              padding: 16,
              borderRadius: '50%',
              background: '#fff1e6',
              color: 'var(--orange)',
            }}
          >
            <Icon name="lock" size={32} className="" />
          </div>
          <h3 style={{ marginBottom: 8, fontSize: 21 }}>Login Required to Checkout</h3>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 22, lineHeight: 1.6 }}>
            Please log in or create a Magnova account to submit your order request. Your cart items
            will remain saved.
          </p>
          <Link
            href="/login?next=/cart"
            className="btn"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Log In / Register to Checkout →
          </Link>
        </div>
      ) : (
        <form className="card form" onSubmit={place}>
          <h3 style={{ marginBottom: 4, fontSize: 20 }}>Customer &amp; Delivery Details</h3>
          <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 16 }}>
            Fill in your details below. Our team will receive your order request and contact you
            with confirmation.
          </p>

          <div className="fg">
            <div className="full">
              <label>
                Full Name / Company Name <i>*</i>
              </label>
              <input
                name="name"
                placeholder="e.g. Rajesh Kumar / Apex Electronics"
                required
                defaultValue={user?.name || ''}
                key={user?.id}
              />
            </div>

            <div>
              <label>
                Email ID <i>*</i>
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@company.com"
                required
                defaultValue={user?.email || ''}
                key={'e' + user?.id}
              />
            </div>

            <div>
              <label>
                Phone Number <i>*</i>
              </label>
              <input type="tel" name="phone" placeholder="+91 98765 43210" required />
            </div>

            <div className="full">
              <label>
                Full Delivery Address (with Pincode) <i>*</i>
              </label>
              <textarea
                name="address"
                rows={3}
                placeholder="Street, Area, City, State, PIN Code"
                required
              />
            </div>

            <div className="full">
              <label>Order Notes / GSTIN (Optional)</label>
              <input
                name="notes"
                placeholder="GST number or special delivery instructions"
              />
            </div>
          </div>

          <div className="fbar">
            <button
              type="submit"
              className="btn"
              style={{ width: '100%', justifyContent: 'center' }}
              disabled={busy}
            >
              <Icon name="check" size={18} className="" />
              {busy
                ? 'Submitting Order…'
                : `Submit Order (${totalQty} ${totalQty === 1 ? 'Unit' : 'Units'})`}
            </button>
          </div>

          {msg && <div className="msg err">{msg}</div>}
        </form>
      )}
    </div>
  );
}