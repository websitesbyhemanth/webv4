import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs';

const TO_EMAIL = 'websitesbyhemanth@gmail.com';

function escapeHtml(input: string) {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const budget = String(body.budget || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not set.');
      return NextResponse.json(
        { error: 'Email service is not configured yet.' },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      // Update this to a verified sending domain in your Resend account.
      // "onboarding@resend.dev" only works for testing / sending to your own address.
      from: 'Websites by Hemanth <onboarding@resend.dev>',
      to: TO_EMAIL,
      replyTo: email,
      subject: `New inquiry from ${name}${budget ? ` — ${budget}` : ''}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #17181d;">
          <h2 style="margin-bottom: 4px;">New website inquiry</h2>
          <p style="color:#5b5d68; margin-top:0;">Submitted via websitesbyhemanth.com</p>
          <table style="border-collapse: collapse; margin-top: 12px;">
            <tr><td style="padding:4px 12px 4px 0; color:#5b5d68;">Name</td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding:4px 12px 4px 0; color:#5b5d68;">Email</td><td>${escapeHtml(email)}</td></tr>
            <tr><td style="padding:4px 12px 4px 0; color:#5b5d68;">Phone</td><td>${escapeHtml(phone || 'Not provided')}</td></tr>
            <tr><td style="padding:4px 12px 4px 0; color:#5b5d68;">Budget</td><td>${escapeHtml(budget || 'Not specified')}</td></tr>
          </table>
          <p style="margin-top:16px; white-space:pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: 'Could not send your message. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact route error:', err);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
