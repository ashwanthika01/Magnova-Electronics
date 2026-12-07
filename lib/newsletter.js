import nodemailer from 'nodemailer';
import { getDb } from '@/lib/db';
import { COMPANY } from '@/lib/data';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function ensureNotifiedColumn(db) {
  const cols = await db.prepare('PRAGMA table_info(blog_posts)').all();
  if (!cols.some((c) => c.name === 'notified')) {
    await db.prepare('ALTER TABLE blog_posts ADD COLUMN notified INTEGER DEFAULT 0').run();
    // Mark existing older posts as already notified so they don't spam on first run
    await db.prepare('UPDATE blog_posts SET notified = 1').run();
  }
}

export async function sendPostToSubscribers(post) {
  const db = await getDb();
  const subs = await db.prepare('SELECT email FROM subscribers').all();
  if (!subs.length) return { sent: 0 };

  const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
  if (!smtpUser || !smtpPass) return { sent: 0, skipped: 'Missing SMTP credentials' };

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || `https://${COMPANY.web}`;
  const postUrl = post.slug ? `${baseUrl}/blog/${post.slug}` : `${baseUrl}/blog`;

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;border:1px solid #f0d2bd;border-radius:12px;overflow:hidden;">
      <div style="background:linear-gradient(125deg,#31190b,#d95b0d);padding:20px 24px;color:#ffffff;">
        <span style="display:inline-block;padding:3px 10px;border-radius:99px;background:rgba(255,255,255,0.18);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;">
          ${escapeHtml(post.category || 'Magnova Blog')}
        </span>
        <h2 style="margin:8px 0 0;font-size:21px;line-height:1.3;">${escapeHtml(post.title)}</h2>
      </div>
      <div style="padding:22px 24px;background:#ffffff;color:#2a1a12;font-size:14.5px;line-height:1.65;">
        ${post.excerpt ? `<p style="margin:0 0 18px;">${escapeHtml(post.excerpt)}</p>` : ''}
        <a href="${escapeHtml(postUrl)}" style="display:inline-block;padding:11px 22px;border-radius:8px;background:#eb5e01;color:#ffffff;font-weight:700;text-decoration:none;">
          Read Full Article →
        </a>
        <p style="margin:22px 0 0;padding-top:14px;border-top:1px solid #f3e3d6;font-size:12.5px;color:#6b5649;">
          You received this update because you subscribed on <b>${escapeHtml(COMPANY.web)}</b>.
        </p>
      </div>
    </div>
  `;

  const emails = subs.map((r) => r.email);
  for (let i = 0; i < emails.length; i += 50) {
    const batch = emails.slice(i, i + 50);
    await transporter.sendMail({
      from: `"Magnova Electronics" <${smtpUser}>`,
      to: smtpUser,
      bcc: batch.join(', '),
      subject: `New Article from Magnova: ${post.title}`,
      html,
    });
  }

  return { sent: emails.length };
}

export async function syncNewBlogNotifications() {
  try {
    const db = await getDb();
    await ensureNotifiedColumn(db);

    const pending = await db
      .prepare('SELECT * FROM blog_posts WHERE notified = 0 OR notified IS NULL')
      .all();

    for (const post of pending) {
      await db.prepare('UPDATE blog_posts SET notified = 1 WHERE id = ?').run(post.id);
      await sendPostToSubscribers(post);
    }
  } catch (err) {
    console.error('Auto blog notification error:', err);
  }
}