import nodemailer from "nodemailer";
import { site } from "./site-config";

/**
 * Sends an email using SMTP credentials from environment variables.
 *
 * Required env vars (set these in `.env.local`, see `.env.example`):
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
 *
 * If credentials are missing, the message is logged to the server console
 * instead of throwing, so the form still works in local development.
 */
export async function sendFoundationEmail(subject: string, html: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log("=== Email not sent (SMTP not configured) ===");
    console.log("Subject:", subject);
    console.log(html);
    return { delivered: false };
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: `"${site.name} Website" <${SMTP_USER}>`,
    to: [site.emails.primary, site.emails.secondary],
    subject,
    html,
  });

  return { delivered: true };
}
