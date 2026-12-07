import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import nodemailer from 'nodemailer';
import { getDb } from '@/lib/db';
import { COOKIE, cookieOpts, createSession, currentUser, hashPassword, verifyPassword } from '@/lib/auth';
import { COMPANY } from '@/lib/data';

export const runtime = 'nodejs';

export async function GET(_req, { params }) {
  const { action } = await params;
  if (action === 'me') return NextResponse.json({ user: await currentUser() });
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}

export async function POST(req, { params }) {
  const { action } = await params;
  const db = await getDb();
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  if (action === 'logout') {
    const cookieStore = await cookies();
    const t = cookieStore.get(COOKIE)?.value;
    if (t) await db.prepare('DELETE FROM sessions WHERE token=?').run(t);
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(COOKIE);
    return res;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
    return NextResponse.json(
      { error: 'Enter a valid email and a password of at least 6 characters.' },
      { status: 400 }
    );
  }

  let user;
  if (action === 'register') {
    const name = String(body.name || '').trim();
    if (!name) return NextResponse.json({ error: 'Name is required.' }, { status: 400 });
    if (await db.prepare('SELECT 1 FROM users WHERE email=?').get(email)) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }

    const { salt, hash } = hashPassword(password);
    const result = await db
      .prepare('INSERT INTO users (name,email,password_hash,salt) VALUES (?,?,?,?)')
      .run(name, email, hash, salt);
    const id = result.lastInsertRowid;
    user = { id, name, email };

    // Send non-blocking welcome email upon registration
    const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      transporter
        .sendMail({
          from: `"Magnova Electronics" <${smtpUser}>`,
          to: email,
          subject: 'Welcome to Magnova Online Store',
          html: `
            <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;border:1px solid #f0d2bd;border-radius:12px;overflow:hidden;">
              <div style="background:linear-gradient(125deg,#31190b,#d95b0d);padding:18px 22px;color:#ffffff;">
                <h2 style="margin:0;font-size:20px;">Welcome to ${COMPANY.legalName}</h2>
              </div>
              <div style="padding:20px 22px;color:#2a1a12;font-size:14px;line-height:1.6;">
                <p>Dear <b>${name}</b>,</p>
                <p>Your account has been created successfully. You can now browse and order standard magnetic components directly from our online store.</p>
                <p style="margin-top:16px;color:#6b5649;font-size:13px;">Regards,<br/><b>${COMPANY.legalName}</b> · ${COMPANY.web}</p>
              </div>
            </div>
          `,
        })
        .catch((err) => console.error('Registration welcome email failed:', err));
    }
  } else if (action === 'login') {
    const row = await db.prepare('SELECT * FROM users WHERE email=?').get(email);
    if (!row || !verifyPassword(password, row.salt, row.password_hash)) {
      return NextResponse.json({ error: 'Incorrect email or password.' }, { status: 401 });
    }
    user = { id: row.id, name: row.name, email: row.email };
  } else {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const res = NextResponse.json({ user });
  res.cookies.set(COOKIE, await createSession(user.id), cookieOpts);
  return res;
}