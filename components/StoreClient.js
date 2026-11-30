'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import Icon from './Icon';
import { useApp } from './Providers';
import { STORE_CATEGORIES } from '@/lib/data';

const RANGES = {
  inductance_mh: [
    'Inductance',
    [
      ['Below 1 mH', 0, 1],
      ['1 – 10 mH', 1, 10],
      ['Above 10 mH', 10, 1e9],
    ],
  ],
  current_a: [
    'Current Rating',
    [
      ['Up to 5 A', 0, 5],
      ['5 – 20 A', 5.0001, 20],
      ['Above 20 A', 20.0001, 1e9],
    ],
  ],
  power_w: [
    'Power Rating',
    [
      ['Up to 100 W', 0, 100],
      ['100 – 500 W', 100.0001, 500],
      ['Above 500 W', 500.0001, 1e9],
    ],
  ],
};

function Card({ p }) {
  const { add, cart } = useApp();
  const [q, setQ] = useState(1);
  const [done, setDone] = useState(false);

  const stock = Number(p.stock) || 0;
  const inCart = cart.find((item) => Number(item.id) === Number(p.id));

  const handleAdd = () => {
    if (stock < 1) return;
    add(p, q);
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };

  return (
    <div className="card sp">
      <div className="sp-top">
        {p.category && <span className="sp-cat">{p.category}</span>}
        {stock > 0 ? (
          <span className="stock">
            <Icon name="check" size={13} className="" /> In Stock
          </span>
        ) : (
          <span className="stock out">Out of Stock</span>
        )}
      </div>

      <div className="im">
        <img src={p.image || '/images/hero-products.jpg'} alt={p.name} />
      </div>

      <div className="sp-info">
        <h3 className="sp-title">{p.name}</h3>
        <div className="sp-spec">{p.spec}</div>
      </div>

      <div className="sp-foot">
        <div className="sp-actions">
          <div className="qty">
            <button
              type="button"
              onClick={() => setQ(Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              disabled={stock < 1}
            >
              −
            </button>
            <span>{q}</span>
            <button
              type="button"
              onClick={() => setQ(Math.min(stock || 1, q + 1))}
              aria-label="Increase quantity"
              disabled={stock < 1}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className={`btn sm sp-add ${done ? 'added' : ''}`}
            disabled={stock < 1}
            onClick={handleAdd}
          >
            <Icon name={done ? 'check' : 'cart'} size={15} className="" />
            {done ? 'Added!' : 'Add to Cart'}
          </button>
        </div>

        {inCart && (
          <div className="sp-incart">
            <span>{inCart.qty} in cart</span>
            <Link href="/cart">View Cart →</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StoreClient({ products = [] }) {
  const { count, user } = useApp();
  const router = useRouter();
  const [cats, setCats] = useState([]);
  const [f, setF] = useState({});
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeFilterCount =
    cats.length + Object.values(f).filter(Boolean).length + (query.trim() ? 1 : 0);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let r = products.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (
        q &&
        !String(p.name || '').toLowerCase().includes(q) &&
        !String(p.spec || '').toLowerCase().includes(q) &&
        !String(p.category || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    for (const [k, v] of Object.entries(f)) {
      if (!v) continue;
      const [, lo, hi] = RANGES[k][1][v - 1];
      r = r.filter((p) => p[k] != null && Number(p[k]) >= lo && Number(p[k]) <= hi);
    }

    const by = {
      popular: (a, b) => (Number(b.popularity) || 0) - (Number(a.popularity) || 0),
      name: (a, b) => String(a.name || '').localeCompare(String(b.name || '')),
      nameDesc: (a, b) => String(b.name || '').localeCompare(String(a.name || '')),
    };
    return [...r].sort(by[sort] || by.popular);
  }, [products, cats, f, query, sort]);

  const toggle = (c) =>
    setCats((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]));

  const resetAll = () => {
    setF({});
    setCats([]);
    setQuery('');
  };

  const handleCheckout = () => {
    if (!user) {
      router.push('/login?next=/cart');
      return;
    }
    router.push('/cart');
  };

  return (
    <>
      <div className="store">
        {/* Mobile Filter Toggle Button */}
        <div className="mob-filter-bar">
          <button
            type="button"
            className="btn ghost sm mob-filter-btn"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
          >
            <Icon name="sliders" size={16} className="" />
            <span>{filtersOpen ? 'Hide Filters' : 'Filter & Categories'}</span>
            {activeFilterCount > 0 && <span className="f-badge">{activeFilterCount}</span>}
            <Icon name={filtersOpen ? 'x' : 'down'} size={15} className="" />
          </button>

          {activeFilterCount > 0 && (
            <button type="button" className="f-clear-link" onClick={resetAll}>
              Clear all
            </button>
          )}
        </div>

        {/* Collapsible Sidebar on Mobile, Fixed Column on Desktop */}
        <aside className={`side ${filtersOpen ? 'open' : ''}`}>
          <div className="side-box">
            <div className="hd">Search Store</div>
            <div className="bd">
              <div className="side-search">
                <input
                  type="text"
                  placeholder="Name, spec, rating..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery('')}
                  >
                    <Icon name="x" size={14} className="" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="side-box">
            <div className="hd">Categories</div>
            <div className="bd">
              <label>
                <input
                  type="checkbox"
                  checked={!cats.length}
                  onChange={() => setCats([])}
                />
                <span>All Products</span>
              </label>
              {STORE_CATEGORIES.map((c) => (
                <label key={c}>
                  <input
                    type="checkbox"
                    checked={cats.includes(c)}
                    onChange={() => toggle(c)}
                  />
                  <span>{c}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="side-box">
            <div className="hd">Technical Specs</div>
            <div className="bd">
              {Object.entries(RANGES).map(([k, [label, opts]]) => (
                <div key={k}>
                  <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13 }}>{label}</div>
                  <select
                    value={f[k] || ''}
                    onChange={(e) => setF({ ...f, [k]: Number(e.target.value) })}
                  >
                    <option value="">All Ranges</option>
                    {opts.map((o, i) => (
                      <option key={o[0]} value={i + 1}>
                        {o[0]}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
              <button
                type="button"
                className="btn ghost sm"
                style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                onClick={resetAll}
              >
                <Icon name="refresh" size={15} className="" /> Reset Filters
              </button>
            </div>
          </div>
        </aside>

        {/* Main Product Area */}
        <div className="store-main">
          <div className="store-toolbar">
            <div>
              <h2 className="h2" style={{ margin: 0 }}>
                All Products
              </h2>
              <p className="store-count">
                Showing <b>{list.length}</b> of {products.length} components
              </p>
            </div>

            <div className="store-controls">
              <label className="sort-wrap">
                <span>Sort By:</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="popular">Popular</option>
                  <option value="name">Name (A–Z)</option>
                  <option value="nameDesc">Name (Z–A)</option>
                </select>
              </label>

              <div className="view-toggle">
                <button
                  type="button"
                  className={`btn sm ${view === 'grid' ? '' : 'ghost'}`}
                  onClick={() => setView('grid')}
                  aria-label="Grid view"
                >
                  <Icon name="grid" size={16} className="" />
                </button>
                <button
                  type="button"
                  className={`btn sm ${view === 'list' ? '' : 'ghost'}`}
                  onClick={() => setView('list')}
                  aria-label="List view"
                >
                  <Icon name="list" size={16} className="" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Category Pills for One-Tap Filtering */}
          <div className="cat-pills">
            <button
              type="button"
              className={`pill ${!cats.length ? 'on' : ''}`}
              onClick={() => setCats([])}
            >
              All
            </button>
            {STORE_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`pill ${cats.includes(c) ? 'on' : ''}`}
                onClick={() => toggle(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {list.length ? (
            <div className={`store-grid ${view === 'list' ? 'list' : ''}`}>
              {list.map((p) => (
                <Card key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="card store-empty">
              <h3>No matching components found</h3>
              <p>Try clearing your active category or specification filters.</p>
              <button type="button" className="btn sm" onClick={resetAll}>
                <Icon name="refresh" size={15} className="" /> Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Cart Bar when items are in cart */}
      {count > 0 && (
        <div className="floating-cart">
          <div className="fc-info">
            <span className="fc-badge">{count}</span>
            <div>
              <b>
                {count} {count === 1 ? 'Item' : 'Items'} Selected
              </b>
              <span>Ready for order / quote checkout</span>
            </div>
          </div>
          <button type="button" onClick={handleCheckout} className="btn sm">
            {user ? 'Proceed to Checkout →' : 'Login to Checkout →'}
          </button>
        </div>
      )}
    </>
  );
}