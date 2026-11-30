import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { sendOrderSheetEmail } from '@/lib/mail';

export const runtime = 'nodejs';

export async function POST(req) {
  try {
    // Enforce login before allowing checkout
    const user = await currentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Please log in or create an account to complete checkout.' },
        { status: 401 }
      );
    }

    const db = getDb();
    const b = await req.json().catch(() => ({}));
    const s = (k) => String(b[k] || '').trim();

    const customer = {
      name: s('name') || user.name || '',
      email: s('email') || user.email || '',
      phone: s('phone'),
      address: s('address'),
      notes: s('notes'),
    };

    if (
      !customer.name ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) ||
      !customer.phone ||
      !customer.address
    ) {
      return NextResponse.json(
        { error: 'Please complete all required delivery details.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(b.items) || !b.items.length) {
      return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
    }

    // Validate stock and line items from SQLite
    let total = 0;
    const lines = [];
    for (const it of b.items) {
      const p = db
        .prepare('SELECT id, name, spec, price, stock FROM store_products WHERE id = ?')
        .get(Number(it.id));
      const qty = Math.max(1, Math.min(999, parseInt(it.qty, 10) || 1));

      if (!p) {
        return NextResponse.json(
          { error: 'A product in your cart is no longer available.' },
          { status: 400 }
        );
      }
      if (qty > Number(p.stock)) {
        return NextResponse.json(
          { error: `Only ${p.stock} in stock for ${p.name}.` },
          { status: 400 }
        );
      }

      const unitPrice = Number(p.price) || 0;
      total += unitPrice * qty;
      lines.push({
        id: p.id,
        name: p.name,
        spec: p.spec,
        price: unitPrice,
        qty,
      });
    }

    const info = db.transaction(() => {
      for (const l of lines) {
        db.prepare('UPDATE store_products SET stock = stock - ? WHERE id = ?').run(l.qty, l.id);
      }
      return db
        .prepare(
          'INSERT INTO orders (user_id, name, email, phone, address, items, total) VALUES (?, ?, ?, ?, ?, ?, ?)'
        )
        .run(
          user.id,
          customer.name,
          customer.email,
          customer.phone,
          customer.address,
          JSON.stringify(lines),
          total
        );
    })();

    const orderId = Number(info.lastInsertRowid);

    // Send formatted order sheet + CSV attachment to company email
    try {
      await sendOrderSheetEmail({ orderId, customer, lines, total });
    } catch (mailErr) {
      console.error('Order saved, but email notification failed:', mailErr);
    }

    return NextResponse.json({ ok: true, orderId });
  } catch (err) {
    console.error('Order checkout error:', err);
    return NextResponse.json(
      { error: 'Failed to place order. Please try again.' },
      { status: 500 }
    );
  }
}