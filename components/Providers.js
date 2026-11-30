'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const Ctx = createContext(null);
export const useApp = () => {
  const ctx = useContext(Ctx);
  if (!ctx) {
    return {
      cart: [],
      add: () => {},
      setQty: () => {},
      remove: () => {},
      clear: () => {},
      user: null,
      setUser: () => {},
      logout: async () => {},
      count: 0,
      subtotal: 0,
      ready: false,
    };
  }
  return ctx;
};

const STORAGE_KEY = 'magnova_cart_v1';

export default function Providers({ children }) {
  const [cart, setCart] = useState([]); // [{id, name, spec, price, image, qty, stock}]
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('magnova_cart');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCart(
            parsed
              .filter((i) => i && i.id != null)
              .map((i) => ({
                id: Number(i.id),
                name: String(i.name || ''),
                spec: String(i.spec || ''),
                price: Number(i.price) || 0,
                image: String(i.image || ''),
                stock: Math.max(1, Number(i.stock) || 99),
                qty: Math.max(1, Number(i.qty) || 1),
              }))
          );
        }
      }
    } catch (err) {
      console.error('Failed to read cart from storage:', err);
    }

    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : { user: null }))
      .then((d) => setUser(d.user || null))
      .catch(() => {});

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      console.error('Failed to save cart to storage:', err);
    }
  }, [cart, ready]);

  const add = useCallback((p, qty = 1) => {
    if (!p || p.id == null) return;
    const id = Number(p.id);
    const maxStock = Math.max(1, Number(p.stock) || 99);
    const addQty = Math.max(1, Number(qty) || 1);

    setCart((c) => {
      const ex = c.find((i) => Number(i.id) === id);
      if (ex) {
        return c.map((i) =>
          Number(i.id) === id
            ? { ...i, stock: maxStock, qty: Math.min(maxStock, i.qty + addQty) }
            : i
        );
      }
      return [
        ...c,
        {
          id,
          name: p.name,
          spec: p.spec || '',
          price: Number(p.price) || 0,
          image: p.image || '',
          stock: maxStock,
          qty: Math.min(maxStock, addQty),
        },
      ];
    });
  }, []);

  const setQty = useCallback((id, qty) => {
    const numId = Number(id);
    const nextQty = Number(qty) || 1;
    setCart((c) =>
      c.map((i) =>
        Number(i.id) === numId
          ? { ...i, qty: Math.max(1, Math.min(Math.max(1, Number(i.stock) || 99), nextQty)) }
          : i
      )
    );
  }, []);

  const remove = useCallback((id) => {
    const numId = Number(id);
    setCart((c) => c.filter((i) => Number(i.id) !== numId));
  }, []);

  const clear = useCallback(() => {
    setCart([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('magnova_cart');
    } catch {}
  }, []);

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };

  const count = cart.reduce((n, i) => n + (Number(i.qty) || 0), 0);
  const subtotal = cart.reduce((n, i) => n + (Number(i.price) || 0) * (Number(i.qty) || 0), 0);

  return (
    <Ctx.Provider value={{ cart, add, setQty, remove, clear, user, setUser, logout, count, subtotal, ready }}>
      {children}
    </Ctx.Provider>
  );
}