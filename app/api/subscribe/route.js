import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getDb } from '@/lib/db';
import { COMPANY } from '@/lib/data';

export const runtime = 'nodejs';

export async function POST(req) {
  try {
    const { email } = await req.json().catch(() => ({}));
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    }

    const db = await getDb();
    const info = await db
      .prepare('INSERT OR IGNORE INTO subscribers (email) VALUES (?)')
      .run(cleanEmail);

    // Send welcome email only when a brand-new email is added
    if (info.changes > 0) {
      const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
      const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;

      if (smtpUser && smtpPass) {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT || 465),
          secure: Number(process.env.SMTP_PORT || 465) === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Magnova Electronics" <${smtpUser}>`,
          to: cleanEmail,
          subject: 'Welcome to Magnova Engineering Updates & Blog!',
          html: `
            <div style="font-family:Arial,Helvetica,sans-serif;max-width:580px;margin:0 auto;border:1px solid #f0d2bd;border-radius:12px;overflow:hidden;">
              <div style="background:linear-gradient(125deg,#31190b,#d95b0d);padding:18px 22px;color:#ffffff;">
                <h2 style="margin:0;font-size:20px;">Subscribed to Magnova Updates</h2>
              </div>
              <div style="padding:20px 22px;color:#2a1a12;font-size:14px;line-height:1.6;">
                <p>Thank you for subscribing to <b>${COMPANY.legalName}</b>!</p>
                <p>You will automatically receive email notifications whenever we publish new technical articles, magnetic component insights, or product updates.</p>
                <p style="margin-top:16px;color:#6b5649;font-size:13px;">
                  Regards,<br/>
                  <b>${COMPANY.legalName}</b> · ${COMPANY.web}
                </p>
              </div>
            </div>
          `,
        });
      }
    }

    return NextResponse.json({
      ok: true,
      message: info.changes > 0 ? 'Thanks for subscribing!' : 'You are already subscribed!',
    });
  } catch (err) {
    console.error('Subscribe error:', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}