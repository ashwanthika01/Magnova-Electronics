import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getDb } from '@/lib/db';
import { COMPANY } from '@/lib/data';

export const runtime = 'nodejs';
const MAX = 10 * 1024 * 1024;
const OK_EXT = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.jpg', '.jpeg', '.png', '.dwg'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(req) {
  try {
    const f = await req.formData();
    const g = (k) => String(f.get(k) || '').trim();
    const type = ['product', 'contact', 'assistance'].includes(g('type')) ? g('type') : 'product';
    const data = { name: g('name'), email: g('email'), requirement: g('requirement') };

    if (!data.name || !data.requirement) {
      return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 });
    }
    if (!EMAIL.test(data.email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (type !== 'assistance' && !g('phone')) {
      return NextResponse.json({ error: 'Mobile number is required.' }, { status: 400 });
    }

    let filePath = null;
    const attachments = [];
    let attachmentName = 'None';

    const file = f.get('file');
    if (file && typeof file === 'object' && file.size > 0) {
      const ext = path.extname(file.name).toLowerCase();
      if (!OK_EXT.includes(ext)) {
        return NextResponse.json({ error: 'Unsupported file type.' }, { status: 400 });
      }
      if (file.size > MAX) {
        return NextResponse.json({ error: 'File is larger than 10 MB.' }, { status: 400 });
      }

      const safe = `${Date.now()}-${path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      // Use /tmp on serverless environments (Vercel) since process.cwd() is read-only
      try {
        const dir = process.env.VERCEL
          ? path.join(os.tmpdir(), 'magnova-uploads')
          : path.join(process.cwd(), 'uploads');
        await fs.mkdir(dir, { recursive: true });
        await fs.writeFile(path.join(dir, safe), buffer);
        filePath = `uploads/${safe}`;
      } catch (fsErr) {
        console.warn('Temporary disk write skipped, sending attachment via email only:', fsErr);
        filePath = `email-attachment:${safe}`;
      }

      attachmentName = file.name || safe;
      attachments.push({
        filename: attachmentName,
        content: buffer,
        contentType: file.type || undefined,
      });
    }

    const phone = g('phone') && g('country_code') ? `${g('country_code')} ${g('phone')}` : g('phone');
    const productCategory = g('product_category');
    const application = g('application');
    const company = g('company');
    const quantity = g('quantity');
    const deliveryDate = g('delivery_date');

    // 1. Save enquiry to Turso / SQLite database
    const db = await getDb();
    const info = await db
      .prepare(
        `INSERT INTO enquiries (type,product_category,application,name,company,email,phone,quantity,delivery_date,requirement,file_path)
         VALUES (?,?,?,?,?,?,?,?,?,?,?)`
      )
      .run(
        type,
        productCategory,
        application,
        data.name,
        company,
        data.email,
        phone,
        quantity,
        deliveryDate,
        data.requirement,
        filePath
      );

    // 2. Send email notification to Magnova + confirmation to customer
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

      const typeLabel =
        type === 'product'
          ? 'Product Enquiry'
          : type === 'assistance'
          ? 'Engineering Assistance Request'
          : 'Contact Enquiry';

      const companyRecipients = [
        process.env.COMPANY_EMAIL,
        COMPANY.email,
        COMPANY.supportEmail,
      ]
        .filter(Boolean)
        .filter((v, i, arr) => arr.indexOf(v) === i);

      const rows = [
        ['Enquiry ID', `#${info.lastInsertRowid}`],
        ['Enquiry Type', typeLabel],
        ['Category / Subject', productCategory || '—'],
        ...(application ? [['Application / End Use', application]] : []),
        ['Customer Name', data.name],
        ['Company Name', company || '—'],
        ['Email Address', data.email],
        ['Phone / Mobile', phone || '—'],
        ...(quantity ? [['Quantity (Nos.)', quantity]] : []),
        ...(deliveryDate ? [['Required Delivery Date', deliveryDate]] : []),
        ['Attachment', attachmentName],
      ];

      const tableRowsHtml = rows
        .map(
          ([label, val]) => `
          <tr>
            <td style="padding:10px 12px;border-bottom:1px solid #f0d2bd;background:#fdf9f4;font-weight:700;color:#4d100f;width:36%;">${escapeHtml(
              label
            )}</td>
            <td style="padding:10px 12px;border-bottom:1px solid #f0d2bd;color:#2a1a12;">${escapeHtml(
              val
            )}</td>
          </tr>`
        )
        .join('');

      await transporter.sendMail({
        from: `"Magnova Website" <${smtpUser}>`,
        to: companyRecipients.join(', '),
        replyTo: data.email,
        subject: `[${typeLabel} #${info.lastInsertRowid}] ${productCategory || 'New Enquiry'} - ${
          data.name
        }${company ? ` (${company})` : ''}`,
        html: `
          <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;border:1px solid #f0d2bd;border-radius:12px;overflow:hidden;">
            <div style="background:linear-gradient(125deg,#31190b,#d95b0d);padding:18px 22px;color:#ffffff;">
              <h2 style="margin:0;font-size:20px;">New ${escapeHtml(typeLabel)} (#${
          info.lastInsertRowid
        })</h2>
              <p style="margin:4px 0 0;font-size:13px;color:#ffe9d6;">Submitted via ${escapeHtml(
                COMPANY.web
              )}</p>
            </div>
            <div style="padding:20px 22px;background:#ffffff;">
              <table style="width:100%;border-collapse:collapse;font-size:14px;border:1px solid #f0d2bd;">
                ${tableRowsHtml}
              </table>
              <div style="margin-top:18px;padding:14px 16px;background:#fff8f1;border-left:4px solid #eb5e01;border-radius:6px;">
                <div style="font-weight:700;color:#4d100f;margin-bottom:6px;font-size:14px;">Technical Requirements / Message:</div>
                <div style="white-space:pre-wrap;font-size:14px;color:#2a1a12;line-height:1.5;">${escapeHtml(
                  data.requirement
                )}</div>
              </div>
            </div>
          </div>
        `,
        attachments,
      });

      // Automatic confirmation receipt to customer
      await transporter.sendMail({
        from: `"Magnova Electronics" <${smtpUser}>`,
        to: data.email,
        subject: `We received your ${typeLabel.toLowerCase()} (#${info.lastInsertRowid}) — Magnova Electronics`,
        html: `
          <div style="font-family:Arial,Helvetica,sans-serif;max-width:580px;margin:0 auto;border:1px solid #f0d2bd;border-radius:12px;overflow:hidden;">
            <div style="background:#31190b;padding:16px 20px;color:#ffffff;">
              <h3 style="margin:0;">Thank you for contacting Magnova Electronics</h3>
            </div>
            <div style="padding:20px;color:#2a1a12;font-size:14px;line-height:1.6;">
              <p>Dear <b>${escapeHtml(data.name)}</b>,</p>
              <p>We have received your <b>${escapeHtml(typeLabel)}</b> (Reference <b>#${
          info.lastInsertRowid
        }</b>) regarding <b>${escapeHtml(
          productCategory || 'your requirement'
        )}</b>. Our engineering team will review the details and get back to you shortly.</p>
              <p style="margin-top:16px;color:#6b5649;font-size:13px;">
                Regards,<br/>
                <b>${escapeHtml(COMPANY.legalName)}</b><br/>
                ${escapeHtml(COMPANY.phone)} | ${escapeHtml(COMPANY.email)}
              </p>
            </div>
          </div>
        `,
      });
    }

    return NextResponse.json({ ok: true, id: info.lastInsertRowid });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}