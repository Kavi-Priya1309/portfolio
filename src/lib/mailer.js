import nodemailer from 'nodemailer';

/**
 * Escapes HTML characters in user input to prevent HTML injection in emails.
 * @param {string} str - Raw input string.
 * @returns {string} Sanitized string safe for HTML rendering.
 */
export function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

let cachedTransporter = global.mailerTransporter || null;

/**
 * Creates and reuses a pooled Nodemailer SMTP transporter with fast timeouts
 * and IPv4 preference so SMTP dispatch does not stall on DNS or sockets.
 * @returns {nodemailer.Transporter} Configured transporter instance.
 */
export function createMailerTransport() {
  const user = process.env.EMAIL_USER;
  // Strip any accidental spaces from Google App Password
  const pass = process.env.EMAIL_PASS ? process.env.EMAIL_PASS.replace(/\s+/g, '') : '';

  if (!user || !pass) {
    throw new Error('SMTP credentials missing: EMAIL_USER and EMAIL_PASS must be configured.');
  }

  if (cachedTransporter) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    pool: true,
    maxConnections: 3,
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT || '465', 10),
    secure: process.env.EMAIL_SECURE === 'true' || String(process.env.EMAIL_PORT) === '465',
    family: 4,
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 10000,
    auth: {
      user,
      pass,
    },
  });

  global.mailerTransporter = cachedTransporter;
  return cachedTransporter;
}

/**
 * Sends a contact inquiry notification email to the portfolio owner.
 * @param {Object} data - Form submission details.
 * @param {string} data.name - Visitor name.
 * @param {string} data.email - Visitor email address.
 * @param {string} data.subject - Visitor message subject.
 * @param {string} data.message - Visitor message content.
 * @returns {Promise<Object>} Nodemailer sendMail result.
 */
export async function sendContactNotification({ name, email, subject, message }) {
  const transporter = createMailerTransport();
  const recipient =
    process.env.CONTACT_TO_EMAIL ||
    process.env.CONTACT_RECIPIENT ||
    'm.kavipriya1309@gmail.com';
  const senderEmail = process.env.EMAIL_USER;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  const submissionDate = new Date().toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  });

  const mailSubject = `New Portfolio Inquiry — Midnight Atelier: ${subject.slice(0, 50)}`;

  const textContent = `
New Portfolio Inquiry — Midnight Atelier
========================================

Visitor Name: ${name}
Visitor Email: ${email}
Subject: ${subject}
Date: ${submissionDate}

Message:
--------
${message}

----------------------------------------
To reply directly, reply to this email or write to: ${email}
`.trim();

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${mailSubject}</title>
</head>
<body style="margin:0;padding:0;background-color:#140c1c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#fff7ff;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#140c1c;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#211a2b;border:1px solid #4e3c5d;border-radius:18px;overflow:hidden;box-shadow:0 18px 45px rgba(10,6,16,0.5);">
          
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#32253c,#211a2b);padding:28px 32px;border-bottom:1px solid #4e3c5d;">
              <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#eca9cb;">
                ✦ Midnight Atelier · Portfolio Notification
              </p>
              <h1 style="margin:0;font-size:22px;font-weight:700;color:#fff7ff;letter-spacing:-0.02em;">
                New Contact Message Received
              </h1>
            </td>
          </tr>

          <!-- Metadata Box -->
          <tr>
            <td style="padding:28px 32px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:rgba(185,155,234,0.08);border:1px solid rgba(185,155,234,0.2);border-radius:12px;padding:16px 20px;">
                <tr>
                  <td style="padding:4px 0;font-size:13px;color:#d2c3dc;">
                    <strong style="color:#eca9cb;">From:</strong> ${safeName} &lt;<a href="mailto:${safeEmail}" style="color:#b99bea;text-decoration:none;">${safeEmail}</a>&gt;
                  </td>
                </tr>
                <tr>
                  <td style="padding:4px 0;font-size:13px;color:#d2c3dc;">
                    <strong style="color:#eca9cb;">Subject:</strong> ${safeSubject}
                  </td>
                </tr>
                <tr>
                  <td style="padding:4px 0;font-size:12px;color:#8f7b9e;">
                    <strong style="color:#eca9cb;">Date:</strong> ${submissionDate}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td style="padding:12px 32px 28px;">
              <h2 style="margin:0 0 10px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#b99bea;">
                Message Content
              </h2>
              <div style="background:#171121;border:1px solid #362945;border-radius:12px;padding:20px;font-size:14px;line-height:1.7;color:#fff7ff;white-space:pre-wrap;word-break:break-word;">
${safeMessage}
              </div>
            </td>
          </tr>

          <!-- Action Button -->
          <tr>
            <td align="center" style="padding:0 32px 32px;">
              <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(subject)}" style="display:inline-block;background:linear-gradient(135deg,#b99bea,#9673ce);color:#211a2b;text-decoration:none;font-size:14px;font-weight:700;padding:12px 28px;border-radius:50px;box-shadow:0 6px 20px rgba(185,155,234,0.35);">
                Reply to ${safeName} ↗
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#171121;padding:18px 32px;border-top:1px solid #362945;text-align:center;font-size:11px;color:#74637d;">
              © ${new Date().getFullYear()} Kavi Priya Mohan · Midnight Atelier. Automated portfolio dispatch.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`.trim();

  return transporter.sendMail({
    from: `"Midnight Atelier" <${senderEmail}>`,
    to: recipient,
    replyTo: `"${name}" <${email}>`,
    subject: mailSubject,
    text: textContent,
    html: htmlContent,
  });
}

