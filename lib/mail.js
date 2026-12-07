import nodemailer from 'nodemailer';
import { COMPANY } from '@/lib/data';

function escapeCsv(val) {
  const s = String(val ?? '');
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function sendOrderSheetEmail({ orderId, customer, lines }) {
  const smtpUser = (process.env.SMTP_USER || process.env.EMAIL_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || process.env.EMAIL_PASS || '').trim();

  const companyRecipients = [
    process.env.COMPANY_ORDER_EMAIL,
    process.env.COMPANY_EMAIL,
    COMPANY.email,
    COMPANY.supportEmail,
    smtpUser,
  ]
    .map((v) => String(v || '').trim())
    .filter(Boolean)
    .filter((v, i, arr) => arr.indexOf(v) === i);

  const orderDate = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const totalUnits = lines.reduce((sum, l) => sum + (Number(l.qty) || 0), 0);

  // 1. Build CSV spreadsheet attachment (without prices)
  const csvRows = [
    ['MAGNOVA ONLINE STORE - CUSTOMER ORDER SHEET'],
    ['Order ID', `#${orderId}`],
    ['Order Date', orderDate],
    ['Customer Name', customer.name],
    ['Phone Number', customer.phone],
    ['Email ID', customer.email],
    ['Delivery Address', customer.address],
    ...(customer.notes ? [['Notes / GSTIN', customer.notes]] : []),
    [],
    ['S.No', 'Product ID', 'Product Name', 'Specification', 'Quantity (Units)'],
    ...lines.map((l, idx) => [
      idx + 1,
      l.id,
      l.name,
      l.spec || '-',
      l.qty,
    ]),
    [],
    ['', '', '', 'TOTAL UNITS', totalUnits],
  ];
  const csvContent = '\uFEFF' + csvRows.map((row) => row.map(escapeCsv).join(',')).join('\r\n');

  // 2. Build HTML Order Sheet body matching Magnova brand palette (without prices)
  const itemRowsHtml = lines
    .map(
      (l, idx) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #f0d2bd;text-align:center;">${idx + 1}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0d2bd;">
          <strong style="color:#31190b;">${escapeHtml(l.name)}</strong>
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0d2bd;color:#6b5649;">
          ${escapeHtml(l.spec || '-')}
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0d2bd;text-align:center;font-weight:700;color:#4d100f;">
          ${l.qty}
        </td>
      </tr>`
    )
    .join('');

  const html = `
  <div style="font-family:'Segoe UI',Arial,sans-serif;background:#faf4ee;padding:24px;color:#2a1a12;">
    <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #f0d2bd;border-radius:12px;overflow:hidden;">
      <div style="background:#31190b;color:#ffffff;padding:20px 24px;border-bottom:4px solid #eb5e01;">
        <h2 style="margin:0;font-size:20px;color:#ffffff;">New Online Store Order Request — #${orderId}</h2>
        <p style="margin:4px 0 0;font-size:13px;color:#fbe9db;">Placed on ${escapeHtml(orderDate)}</p>
      </div>

      <div style="padding:22px 24px;">
        <h3 style="margin:0 0 12px;color:#4d100f;font-size:16px;border-left:4px solid #eb5e01;padding-left:10px;">
          Customer &amp; Delivery Details
        </h3>
        <table style="width:100%;border-collapse:collapse;background:#fdf9f4;border:1px solid #f0d2bd;border-radius:8px;margin-bottom:22px;font-size:14px;">
          <tr>
            <td style="padding:9px 14px;width:32%;font-weight:700;color:#7a2a0c;border-bottom:1px solid #f0d2bd;">Customer Name</td>
            <td style="padding:9px 14px;border-bottom:1px solid #f0d2bd;">${escapeHtml(customer.name)}</td>
          </tr>
          <tr>
            <td style="padding:9px 14px;font-weight:700;color:#7a2a0c;border-bottom:1px solid #f0d2bd;">Phone Number</td>
            <td style="padding:9px 14px;border-bottom:1px solid #f0d2bd;">
              <a href="tel:${escapeHtml(customer.phone)}" style="color:#eb5e01;font-weight:600;text-decoration:none;">${escapeHtml(customer.phone)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:9px 14px;font-weight:700;color:#7a2a0c;border-bottom:1px solid #f0d2bd;">Email ID</td>
            <td style="padding:9px 14px;border-bottom:1px solid #f0d2bd;">
              <a href="mailto:${escapeHtml(customer.email)}" style="color:#eb5e01;text-decoration:none;">${escapeHtml(customer.email)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:9px 14px;font-weight:700;color:#7a2a0c;${customer.notes ? 'border-bottom:1px solid #f0d2bd;' : ''}">Delivery Address</td>
            <td style="padding:9px 14px;${customer.notes ? 'border-bottom:1px solid #f0d2bd;' : ''}">${escapeHtml(customer.address).replace(/\n/g, '<br/>')}</td>
          </tr>
          ${
            customer.notes
              ? `<tr>
                  <td style="padding:9px 14px;font-weight:700;color:#7a2a0c;">Notes / GSTIN</td>
                  <td style="padding:9px 14px;">${escapeHtml(customer.notes)}</td>
                </tr>`
              : ''
          }
        </table>

        <h3 style="margin:0 0 12px;color:#4d100f;font-size:16px;border-left:4px solid #eb5e01;padding-left:10px;">
          Ordered Items
        </h3>
        <table style="width:100%;border-collapse:collapse;border:1px solid #f0d2bd;font-size:14px;">
          <thead>
            <tr style="background:#fdf1e6;color:#4d100f;">
              <th style="padding:10px 12px;border-bottom:1px solid #f0d2bd;width:48px;">#</th>
              <th style="padding:10px 12px;border-bottom:1px solid #f0d2bd;text-align:left;">Product</th>
              <th style="padding:10px 12px;border-bottom:1px solid #f0d2bd;text-align:left;">Specification</th>
              <th style="padding:10px 12px;border-bottom:1px solid #f0d2bd;text-align:center;width:110px;">Quantity</th>
            </tr>
          </thead>
          <tbody>
            ${itemRowsHtml}
          </tbody>
          <tfoot>
            <tr style="background:#fdf9f4;">
              <td colspan="3" style="padding:12px;text-align:right;font-weight:700;color:#31190b;font-size:15px;">
                Total Units Requested:
              </td>
              <td style="padding:12px;text-align:center;font-weight:800;color:#eb5e01;font-size:16px;">
                ${totalUnits}
              </td>
            </tr>
          </tfoot>
        </table>

        <p style="margin:18px 0 0;font-size:12.5px;color:#6b5649;">
          📎 A spreadsheet copy (<b>Magnova-Order-${orderId}.csv</b>) is attached to this email for your records.
        </p>
      </div>
    </div>
  </div>`;

  if (!smtpUser || !smtpPass || !companyRecipients.length) {
    console.warn('[Order Email] SMTP credentials or company recipients missing.');
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const transporter = nodemailer.createTransport({
    host: (process.env.SMTP_HOST || 'smtp.gmail.com').trim(),
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  // 1. Send Order Sheet + CSV to Magnova company email(s)
  await transporter.sendMail({
    from: `"Magnova Online Store" <${smtpUser}>`,
    to: companyRecipients.join(', '),
    replyTo: customer.email,
    subject: `New Order Request #${orderId} — ${customer.name} (${totalUnits} ${totalUnits === 1 ? 'Unit' : 'Units'})`,
    html,
    attachments: [
      {
        filename: `Magnova-Order-${orderId}.csv`,
        content: csvContent,
        contentType: 'text/csv; charset=utf-8',
      },
    ],
  });

  // 2. Send Order Confirmation receipt to customer
  if (customer.email) {
    await transporter.sendMail({
      from: `"Magnova Electronics" <${smtpUser}>`,
      to: customer.email,
      subject: `Order Request Received (#${orderId}) — Magnova Electronics`,
      html,
    });
  }

  return { sent: true };
}