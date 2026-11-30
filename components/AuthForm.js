'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from './Providers';
import Icon from './Icon';

export default function AuthForm() {
  const [mode, setMode] = useState('login');
  const [err, setErr] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [passVal, setPassVal] = useState('');

  const { setUser } = useApp();
  const router = useRouter();

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErr(null);
    setPassVal('');
    setShowPass(false);
  };

  // Simple password strength score for Register mode
  const getStrength = (pw) => {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 9 && /[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  };

  const strength = getStrength(passVal);
  const strengthLabels = ['', 'Weak', 'Good', 'Strong'];

  async function go(e) {
    e.preventDefault();
    setBusy(true);
    setErr(null);

    try {
      const body = Object.fromEntries(new FormData(e.target));
      const r = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const d = await r.json();
      setBusy(false);

      if (!r.ok) {
        return setErr(d.error || 'Authentication failed. Please check your details.');
      }

      setUser(d.user);
      router.push('/online-store');
    } catch {
      setBusy(false);
      setErr('Network error. Please try again.');
    }
  }

  return (
    <div className="auth-shell">
      {/* Ambient Background Glows */}
      <div className="auth-orb auth-orb-1" aria-hidden="true" />
      <div className="auth-orb auth-orb-2" aria-hidden="true" />

      <div className="auth-card">
        {/* Left / Top Brand Panel */}
        <div className="auth-aside">
          <div className="auth-aside-pattern" aria-hidden="true" />
          <div className="auth-aside-inner">
            <div className="auth-badge-pill">
              <span className="auth-dot" />
              <span>Magnova Customer Portal</span>
            </div>

            <h2>
              Precision Magnetic Solutions,{' '}
              <span>Direct from Coimbatore.</span>
            </h2>

            <p className="auth-aside-desc">
              Access standard magnetic components, track bulk orders, and manage technical enquiries in one place.
            </p>

            <ul className="auth-perks">
              <li>
                <span className="perk-ico">
                  <Icon name="check" size={14} className="" />
                </span>
                <span>Fast online ordering &amp; instant quote requests</span>
              </li>
              <li>
                <span className="perk-ico">
                  <Icon name="check" size={14} className="" />
                </span>
                <span>IEC / IEEE compliant Current &amp; Power Transformers</span>
              </li>
              <li>
                <span className="perk-ico">
                  <Icon name="check" size={14} className="" />
                </span>
                <span>Direct engineering &amp; custom spec support</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right / Main Form Panel */}
        <div className="auth-main">
          {/* Animated Sliding Mode Tabs */}
          <div className="auth-tabs" role="tablist" aria-label="Account mode">
            <div
              className="auth-tab-slider"
              style={{
                transform: mode === 'login' ? 'translateX(0%)' : 'translateX(100%)',
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth-tab ${mode === 'login' ? 'on' : ''}`}
              onClick={() => switchMode('login')}
            >
              Log In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={`auth-tab ${mode === 'register' ? 'on' : ''}`}
              onClick={() => switchMode('register')}
            >
              Register
            </button>
          </div>

          <div className="auth-heading">
            <h3>{mode === 'login' ? 'Welcome Back' : 'Create Your Account'}</h3>
            <p>
              {mode === 'login'
                ? 'Sign in to continue to the Magnova Online Store.'
                : 'Register to order standard components and save enquiries.'}
            </p>
          </div>

          <form className="auth-form" onSubmit={go}>
            {mode === 'register' && (
              <div className="auth-field auth-slide-in">
                <label htmlFor="auth-name">
                  Full Name <i>*</i>
                </label>
                <div className="auth-input-wrap">
                  <span className="auth-f-ico">
                    <Icon name="user" size={17} className="" />
                  </span>
                  <input
                    id="auth-name"
                    name="name"
                    required
                    placeholder="Enter your full name"
                    autoComplete="name"
                  />
                </div>
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">
                Email Address <i>*</i>
              </label>
              <div className="auth-input-wrap">
                <span className="auth-f-ico">
                  <Icon name="mail" size={17} className="" />
                </span>
                <input
                  id="auth-email"
                  type="email"
                  name="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="auth-pass">
                  Password <i>*</i>
                </label>
                {mode === 'login' && (
                  <Link href="/assistance" className="auth-help-link">
                    Need help signing in?
                  </Link>
                )}
              </div>

              <div className="auth-input-wrap">
                <span className="auth-f-ico">
                  <Icon name="lock" size={17} className="" />
                </span>
                <input
                  id="auth-pass"
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  minLength={6}
                  required
                  value={passVal}
                  onChange={(e) => setPassVal(e.target.value)}
                  placeholder={mode === 'login' ? 'Enter your password' : 'Min. 6 characters'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Password Strength Meter (Register Mode) */}
              {mode === 'register' && passVal.length > 0 && (
                <div className="auth-strength">
                  <div className="auth-bars">
                    {[1, 2, 3].map((lvl) => (
                      <span
                        key={lvl}
                        className={`auth-bar ${strength >= lvl ? `s-${strength}` : ''}`}
                      />
                    ))}
                  </div>
                  <span className={`auth-str-txt s-${strength}`}>
                    {strengthLabels[strength]}
                  </span>
                </div>
              )}
            </div>

            {err && (
              <div className="auth-err" role="alert">
                <span className="auth-err-dot">!</span>
                <span>{err}</span>
              </div>
            )}

            <button type="submit" className="auth-submit" disabled={busy}>
              {busy ? (
                <>
                  <span className="auth-spinner" aria-hidden="true" />
                  <span>{mode === 'login' ? 'Signing In…' : 'Creating Account…'}</span>
                </>
              ) : (
                <>
                  <span>{mode === 'login' ? 'Log In to Store' : 'Create Account'}</span>
                  <Icon name="right" size={17} className="" />
                </>
              )}
            </button>
          </form>

          <div className="auth-switch-foot">
            {mode === 'login' ? (
              <p>
                New to Magnova?{' '}
                <button type="button" onClick={() => switchMode('register')}>
                  Create an account
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button type="button" onClick={() => switchMode('login')}>
                  Log in here
                </button>
              </p>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .auth-shell {
          position: relative;
          max-width: 920px;
          margin: 0 auto;
          padding: 10px 0 20px;
        }

        .auth-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(65px);
          pointer-events: none;
          z-index: 0;
        }

        .auth-orb-1 {
          width: 260px;
          height: 260px;
          top: -30px;
          right: -40px;
          background: rgba(235, 94, 1, 0.16);
        }

        .auth-orb-2 {
          width: 240px;
          height: 240px;
          bottom: -20px;
          left: -40px;
          background: rgba(77, 16, 15, 0.12);
        }

        @keyframes authAppear {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .auth-card {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          background: #ffffff;
          border: 1.5px solid #ecc6a8;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(49, 25, 11, 0.14);
          animation: authAppear 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* Left Dark Brown & Orange Brand Column */
        .auth-aside {
          position: relative;
          background: linear-gradient(145deg, #2b1408 0%, #4d220d 55%, #8c3b0d 100%);
          color: #ffffff;
          padding: 38px 32px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
        }

        .auth-aside-pattern {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255, 184, 118, 0.14) 1px, transparent 1px);
          background-size: 18px 18px;
          pointer-events: none;
        }

        .auth-aside::after {
          content: '';
          position: absolute;
          width: 220px;
          height: 220px;
          right: -70px;
          bottom: -70px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(242, 122, 26, 0.42) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-aside-inner {
          position: relative;
          z-index: 2;
        }

        .auth-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 5px 13px;
          border-radius: 99px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 190, 123, 0.35);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.3px;
          color: #ffca96;
          margin-bottom: 18px;
        }

        .auth-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--orange, #eb5e01);
          box-shadow: 0 0 8px #ff9a44;
        }

        .auth-aside h2 {
          color: #ffffff !important;
          font-size: 26px;
          line-height: 1.25;
          margin-bottom: 12px;
        }

        .auth-aside h2 span {
          color: #ffab5e;
          display: block;
        }

        .auth-aside-desc {
          font-size: 14px;
          line-height: 1.65;
          color: #f3dcc8;
          margin-bottom: 24px;
        }

        .auth-perks {
          list-style: none;
          display: grid;
          gap: 12px;
          padding: 0;
          margin: 0;
        }

        .auth-perks li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13.5px;
          color: #fff3e8;
        }

        .perk-ico {
          flex: 0 0 22px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--orange, #eb5e01);
          color: #ffffff;
          display: grid;
          place-items: center;
          box-shadow: 0 2px 8px rgba(235, 94, 1, 0.4);
        }

        /* Right Form Column */
        .auth-main {
          padding: 34px 36px;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* Sliding Pill Tabs */
        .auth-tabs {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #faf1e8;
          border: 1px solid #edd1ba;
          border-radius: 12px;
          padding: 4px;
          margin-bottom: 24px;
        }

        .auth-tab-slider {
          position: absolute;
          top: 4px;
          bottom: 4px;
          left: 4px;
          width: calc(50% - 4px);
          border-radius: 9px;
          background: linear-gradient(180deg, #f27a1a 0%, #c9500a 100%);
          box-shadow: 0 4px 12px rgba(201, 80, 10, 0.3);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 1;
        }

        .auth-tab {
          position: relative;
          z-index: 2;
          border: 0;
          background: transparent;
          font-family: inherit;
          font-size: 14px;
          font-weight: 700;
          padding: 10px 12px;
          color: var(--brown, #7a2a0c);
          cursor: pointer;
          transition: color 0.25s ease;
        }

        .auth-tab.on {
          color: #ffffff;
        }

        .auth-heading {
          margin-bottom: 20px;
        }

        .auth-heading h3 {
          font-size: 23px;
          color: var(--maroon, #4d100f);
          margin-bottom: 4px;
        }

        .auth-heading p {
          font-size: 13.5px;
          color: var(--muted, #6b5649);
        }

        .auth-form {
          display: grid;
          gap: 16px;
        }

        @keyframes authFieldSlide {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .auth-slide-in {
          animation: authFieldSlide 0.25s ease both;
        }

        .auth-field label {
          display: block;
          font-size: 13.5px;
          font-weight: 700;
          color: var(--dark, #31190b);
          margin-bottom: 6px;
        }

        .auth-field label i {
          color: #d11;
          font-style: normal;
        }

        .auth-label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 6px;
        }

        .auth-label-row label {
          margin-bottom: 0;
        }

        .auth-help-link {
          font-size: 12px;
          font-weight: 600;
          color: var(--orange, #eb5e01);
        }

        .auth-help-link:hover {
          text-decoration: underline;
        }

        .auth-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .auth-f-ico {
          position: absolute;
          left: 13px;
          color: #9e7e6b;
          display: grid;
          place-items: center;
          pointer-events: none;
          transition: color 0.2s ease;
        }

        .auth-input-wrap input {
          width: 100%;
          padding: 12px 42px 12px 40px;
          border: 1.5px solid #e4cbb7;
          border-radius: 10px;
          background: #fdf9f4;
          font-family: inherit;
          font-size: 14.5px;
          color: var(--text, #2a1a12);
          transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }

        .auth-input-wrap input:focus {
          outline: none;
          background: #ffffff;
          border-color: var(--orange, #eb5e01);
          box-shadow: 0 0 0 3.5px rgba(235, 94, 1, 0.14);
        }

        .auth-input-wrap:focus-within .auth-f-ico {
          color: var(--orange, #eb5e01);
        }

        .auth-eye-btn {
          position: absolute;
          right: 11px;
          background: none;
          border: 0;
          color: #8c6d5b;
          cursor: pointer;
          padding: 4px;
          display: grid;
          place-items: center;
          border-radius: 6px;
          transition: color 0.2s ease, background 0.2s ease;
        }

        .auth-eye-btn:hover {
          color: var(--orange, #eb5e01);
          background: #fff1e6;
        }

        /* Password Strength Indicator */
        .auth-strength {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 8px;
        }

        .auth-bars {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 5px;
        }

        .auth-bar {
          height: 4px;
          border-radius: 99px;
          background: #ecd9c9;
          transition: background 0.25s ease;
        }

        .auth-bar.s-1 {
          background: #dc2626;
        }
        .auth-bar.s-2 {
          background: #f59e0b;
        }
        .auth-bar.s-3 {
          background: #16a34a;
        }

        .auth-str-txt {
          font-size: 11.5px;
          font-weight: 700;
        }
        .auth-str-txt.s-1 {
          color: #dc2626;
        }
        .auth-str-txt.s-2 {
          color: #d97706;
        }
        .auth-str-txt.s-3 {
          color: #16a34a;
        }

        /* Error Alert with Shake */
        @keyframes authShake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }

        .auth-err {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 13px;
          border-radius: 10px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          font-size: 13.5px;
          font-weight: 600;
          animation: authShake 0.3s ease;
        }

        .auth-err-dot {
          flex: 0 0 20px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #dc2626;
          color: #ffffff;
          font-size: 12px;
          font-weight: 800;
          display: grid;
          place-items: center;
        }

        /* Submit Button */
        .auth-submit {
          margin-top: 4px;
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 13px 22px;
          border: 0;
          border-radius: 11px;
          background: linear-gradient(180deg, #f27a1a 0%, #c9500a 100%);
          color: #ffffff;
          font-family: inherit;
          font-size: 15.5px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(201, 80, 10, 0.34);
          transition: transform 0.18s ease, filter 0.2s ease, box-shadow 0.2s ease;
        }

        .auth-submit:hover:not(:disabled) {
          filter: brightness(1.07);
          transform: translateY(-1.5px);
          box-shadow: 0 10px 22px rgba(201, 80, 10, 0.42);
        }

        .auth-submit:active:not(:disabled) {
          transform: scale(0.985);
        }

        .auth-submit:disabled {
          opacity: 0.72;
          cursor: wait;
        }

        @keyframes authSpin {
          to {
            transform: rotate(360deg);
          }
        }

        .auth-spinner {
          width: 16px;
          height: 16px;
          border: 2.5px solid rgba(255, 255, 255, 0.35);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: authSpin 0.7s linear infinite;
        }

        .auth-switch-foot {
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #f2e0d2;
          text-align: center;
          font-size: 13.5px;
          color: var(--muted, #6b5649);
        }

        .auth-switch-foot button {
          background: none;
          border: 0;
          color: var(--orange, #eb5e01);
          font-family: inherit;
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        /* ================= MOBILE & TABLET RESPONSIVE ================= */
        @media (max-width: 820px) {
          .auth-card {
            grid-template-columns: 1fr;
            max-width: 480px;
            margin: 0 auto;
            border-radius: 16px;
          }

          /* Compact top header strip on mobile so form stays above the fold */
          .auth-aside {
            padding: 20px 22px;
          }

          .auth-badge-pill {
            margin-bottom: 8px;
            font-size: 11px;
            padding: 4px 10px;
          }

          .auth-aside h2 {
            font-size: 20px;
            margin-bottom: 4px;
          }

          .auth-aside h2 span {
            display: inline;
          }

          .auth-aside-desc,
          .auth-perks {
            display: none;
          }

          .auth-main {
            padding: 24px 20px 26px;
          }
        }

        @media (max-width: 440px) {
          .auth-aside {
            padding: 18px 16px;
          }

          .auth-main {
            padding: 20px 16px 24px;
          }

          .auth-heading h3 {
            font-size: 20px;
          }
        }
      `}</style>
    </div>
  );
}