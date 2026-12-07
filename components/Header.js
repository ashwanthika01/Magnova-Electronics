'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { useApp } from './Providers';
import { NAV, PRODUCTS } from '@/lib/data';

const ENGINEERING_SERVICES = [
  {
    label: 'Design support for magnetics',
    href: '/engineering-services/design-support-for-magnetics',
    icon: 'gear',
  },
  {
    label: 'PPAP support for any engineering product',
    href: '/engineering-services/ppap-support',
    icon: 'clipboard',
  },
  {
    label: 'Lean line Setup',
    href: '/engineering-services/lean-line-setup',
    icon: 'layers',
  },
  {
    label: 'Identification of NVA and propose / implement automation',
    href: '/engineering-services/nva-automation',
    icon: 'gear2',
  },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const { count, user, logout } = useApp();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 1040);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const on = (h) =>
    h === '/'
      ? path === '/'
      : path.startsWith(h) || (h === '/contact' && path === '/enquiry');

  const baseItems = NAV.filter((n) => !n.href.includes('online-store'));
  const storeItem = NAV.find((n) => n.href.includes('online-store')) || {
    label: 'Online Store',
    href: '/online-store',
  };

  const orderedNav = [];
  for (const item of baseItems) {
    orderedNav.push(item);
    if (item.href === '/products') {
      orderedNav.push({
        label: 'Engineering Services',
        href: '/engineering-services',
        isEngServices: true,
      });
    }
  }
  if (!orderedNav.some((x) => x.isEngServices)) {
    orderedNav.push({
      label: 'Engineering Services',
      href: '/engineering-services',
      isEngServices: true,
    });
  }
  orderedNav.push({ ...storeItem, isStore: true });

  const toggleSub = (e, key) => {
    e.preventDefault();
    e.stopPropagation();
    setMobileSub((prev) => (prev === key ? null : key));
  };

  const closeAll = () => {
    setOpen(false);
    setMobileSub(null);
  };

  return (
    <header className="hdr">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Magnova home" onClick={closeAll}>
          <img src="/images/logo.png" alt="Magnova" />
        </Link>

        <div className="hdr-right">
          <nav className={`nav ${open ? 'open' : ''}`}>
            <div className="nav-links">
              {orderedNav.map((n) => {
                if (n.isEngServices) {
                  const subOpen = mobileSub === 'eng';
                  return (
                    <div
                      key="eng-services"
                      className={`nav-item ${subOpen ? 'sub-open' : ''}`}
                    >
                      <div className="lnk-row">
                        <Link
                          href={n.href}
                          className={`lnk ${path.startsWith('/engineering-services') ? 'on' : ''}`}
                          onClick={(e) => {
                            if (isMobile) {
                              toggleSub(e, 'eng');
                            } else {
                              closeAll();
                            }
                          }}
                        >
                          <span>{n.label}</span>
                          <Icon name="down" size={13} className="chev" />
                        </Link>
                        <button
                          type="button"
                          className="mob-sub-btn"
                          aria-label="Toggle Engineering Services menu"
                          aria-expanded={subOpen}
                          onClick={(e) => toggleSub(e, 'eng')}
                        >
                          <Icon name="down" size={16} className="chev" />
                        </button>
                      </div>

                      {/* Desktop renders always for hover; Mobile renders directly when subOpen is true */}
                      {(!isMobile || subOpen) && (
                        <div className="dd eng-dd">
                          {ENGINEERING_SERVICES.map((srv) => (
                            <Link
                              key={srv.label}
                              href={srv.href}
                              className="eng-row"
                              onClick={closeAll}
                            >
                              <span className="eng-ico">
                                <Icon name={srv.icon} size={17} className="" />
                              </span>
                              <span>{srv.label}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                // Match Products either by n.children OR n.href === '/products'
                if (n.children || n.href === '/products') {
                  const subOpen = mobileSub === 'prod';
                  return (
                    <div
                      key={n.href}
                      className={`nav-item ${subOpen ? 'sub-open' : ''}`}
                    >
                      <div className="lnk-row">
                        <Link
                          href={n.href}
                          className={`lnk ${on(n.href) ? 'on' : ''}`}
                          onClick={(e) => {
                            if (isMobile) {
                              toggleSub(e, 'prod');
                            } else {
                              closeAll();
                            }
                          }}
                        >
                          <span>{n.label}</span>
                          <Icon name="down" size={13} className="chev" />
                        </Link>
                        <button
                          type="button"
                          className="mob-sub-btn"
                          aria-label="Toggle Products menu"
                          aria-expanded={subOpen}
                          onClick={(e) => toggleSub(e, 'prod')}
                        >
                          <Icon name="down" size={16} className="chev" />
                        </button>
                      </div>

                      {(!isMobile || subOpen) && (
                        <div className="dd">
                          <Link
                            href={n.href}
                            className="mob-view-all"
                            onClick={closeAll}
                          >
                            All Products →
                          </Link>
                          {PRODUCTS.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/products/${p.slug}`}
                              onClick={closeAll}
                            >
                              {p.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={`lnk ${on(n.href) ? 'on' : ''}`}
                    onClick={closeAll}
                  >
                    <span>{n.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="nav-utils">
              <div className="nav-sep" aria-hidden="true" />

              <Link
                href="/cart"
                aria-label="Cart"
                className={`lnk util-lnk ${path === '/cart' ? 'on' : ''}`}
                onClick={closeAll}
              >
                <Icon name="cart" size={16} className="" />
                <span className="mob-only">Cart</span>
                {count > 0 && <span className="badge">{count}</span>}
              </Link>

              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    closeAll();
                    logout();
                  }}
                  title="Log out"
                  className="lnk util-lnk"
                >
                  <Icon name="user" size={16} className="" />
                  <span>{user.name.split(' ')[0]} · Log out</span>
                </button>
              ) : (
                <Link
                  href="/login"
                  className={`lnk util-lnk ${path === '/login' ? 'on' : ''}`}
                  onClick={closeAll}
                >
                  <Icon name="user" size={16} className="" />
                  <span>Log In</span>
                </Link>
              )}
            </div>
          </nav>

          <div className="mob-actions">
            <Link href="/cart" aria-label="Cart" className="mob-pill-btn" onClick={closeAll}>
              <Icon name="cart" size={17} className="" />
              {count > 0 && <span className="badge">{count}</span>}
            </Link>

            <button
              type="button"
              className="mob-pill-btn burger"
              onClick={() => {
                setOpen((o) => {
                  if (o) setMobileSub(null);
                  return !o;
                });
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              <Icon name={open ? 'x' : 'menu'} size={19} className="" />
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .hdr .logo img {
          transform: scale(1.25);
          transform-origin: left center;
        }
      `}</style>
    </header>
  );
}