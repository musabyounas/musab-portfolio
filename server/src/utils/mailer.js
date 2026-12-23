const nodemailer = require('nodemailer');

let transporter = null;

/** Lazily create the SMTP transporter. Returns null when SMTP is not configured. */
function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    secure: String(SMTP_SECURE).toLowerCase() !== 'false',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * Email the portfolio owner about a new contact message.
 * Never throws: a mail failure must not lose the message (it is already in MongoDB).
 */
async function sendContactNotification(msg) {
  const t = getTransporter();
  if (!t) return { sent: false, reason: 'SMTP not configured' };
  try {
    await t.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO || process.env.SMTP_USER,
      replyTo: msg.email,
      subject: `New portfolio message: ${msg.subject || 'No subject'}`,
      text: `From: ${msg.name} <${msg.email}>\n\n${msg.message}`,
      html: `<p><strong>${esc(msg.name)}</strong> &lt;${esc(msg.email)}&gt;</p>
             <p><strong>Subject:</strong> ${esc(msg.subject || '-')}</p>
             <p style="white-space:pre-wrap">${esc(msg.message)}</p>`,
    });
    return { sent: true };
  } catch (err) {
    console.error('Email send failed:', err.message);
    return { sent: false, reason: err.message };
  }
}

module.exports = { sendContactNotification };
