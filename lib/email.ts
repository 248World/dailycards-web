// Sends mail through Resend's HTTP API (no SDK needed). Requires RESEND_API_KEY and RESEND_FROM.
export const emailConfigured = () => !!process.env.RESEND_API_KEY && !!process.env.RESEND_FROM;

export async function sendEmail(to: string, subject: string, text: string): Promise<boolean> {
  if (!emailConfigured()) { console.warn('Email not configured: RESEND_API_KEY / RESEND_FROM missing.'); return false; }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.RESEND_FROM, to, subject, text }),
    });
    if (!res.ok) console.warn('Resend rejected the message', res.status);
    return res.ok;
  } catch { return false; }
}
