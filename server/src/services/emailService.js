// server/src/services/emailService.js
// ─── Dependency Inversion: controller depends on THIS abstraction ─────────────
// To swap nodemailer → SendGrid → Resend, change only this file.

const nodemailer = require('nodemailer');
const env        = require('../config/env');

// Create transporter once (singleton-like, SRP)
const transporter = nodemailer.createTransport({
  host:   env.email.host,
  port:   env.email.port,
  secure: env.email.port === 465, // true for 465, false for 587
  auth: {
    user: env.email.user,
    pass: env.email.pass,   // Gmail: generate an App Password in Google Account settings
  },
});

/**
 * Sends a contact form notification email to the portfolio owner.
 *
 * @param {{ from_name, from_email, subject, message }} data
 * @returns {Promise<void>}
 */
async function sendContactEmail({ from_name, from_email, subject, message }) {
  const mailOptions = {
    from:    `"Portfolio Contact" <${env.email.user}>`,
    to:      env.email.to,
    replyTo: from_email,
    subject: `[Portfolio] ${subject} — from ${from_name}`,
    text:    buildPlainText({ from_name, from_email, subject, message }),
    html:    buildHtml({ from_name, from_email, subject, message }),
  };

  await transporter.sendMail(mailOptions);
}

// ─── Template helpers (SRP: string building only) ────────────────────────────

function buildPlainText({ from_name, from_email, subject, message }) {
  return [
    `New contact form submission`,
    `---------------------------`,
    `Name:    ${from_name}`,
    `Email:   ${from_email}`,
    `Subject: ${subject}`,
    ``,
    `Message:`,
    message,
  ].join('\n');
}

function buildHtml({ from_name, from_email, subject, message }) {
  return `
    <div style="font-family:'DM Sans',sans-serif;max-width:560px;margin:auto;background:#faf6f0;border:1px solid #e8dbc8;padding:2rem;">
      <h2 style="font-family:Georgia,serif;color:#2a1f14;font-size:1.6rem;margin-bottom:1.5rem;">
        New Message — Portfolio
      </h2>
      <table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
        <tr><td style="padding:0.5rem 0;color:#9a8878;width:80px;">Name</td>
            <td style="padding:0.5rem 0;color:#2a1f14;font-weight:500;">${from_name}</td></tr>
        <tr><td style="padding:0.5rem 0;color:#9a8878;">Email</td>
            <td style="padding:0.5rem 0;">
              <a href="mailto:${from_email}" style="color:#c8713a;">${from_email}</a>
            </td></tr>
        <tr><td style="padding:0.5rem 0;color:#9a8878;">Subject</td>
            <td style="padding:0.5rem 0;color:#2a1f14;">${subject}</td></tr>
      </table>
      <hr style="border:none;border-top:1px solid #e8dbc8;margin:1.5rem 0;" />
      <p style="color:#5a4a38;line-height:1.8;white-space:pre-wrap;">${message}</p>
      <p style="margin-top:2rem;font-size:0.75rem;color:#9a8878;">
        Reply directly to this email to reach ${from_name}.
      </p>
    </div>
  `;
}

module.exports = { sendContactEmail };