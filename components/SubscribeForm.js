'use client';
import { useState } from 'react';

export default function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  async function go(e) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Could not subscribe.');
      setMsg({ ok: true, text: d.message || 'Thanks for subscribing!' });
      setEmail('');
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={go}>
      <input
        type="email"
        required
        placeholder="Enter your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={busy}
      />
      <button className="btn" disabled={busy}>
        {busy ? 'Subscribing…' : 'Subscribe'}
      </button>
      {msg && (
        <span
          style={{
            marginLeft: 10,
            alignSelf: 'center',
            fontWeight: 600,
            color: msg.ok ? '#ffe9d6' : '#ffd2d2',
          }}
        >
          {msg.text}
        </span>
      )}
    </form>
  );
}