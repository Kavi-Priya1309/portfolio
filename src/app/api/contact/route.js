import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Contact from '@/models/Contact';
import { checkRateLimit } from '@/models/RateLimit';
import { sendContactNotification } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Extracts client IP address from standard proxy/CDN headers.
 * @param {Request} request
 * @returns {string} Client IP address
 */
function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  return '127.0.0.1';
}

/**
 * POST /api/contact
 * Handles contact form submissions with server-side validation, rate limiting,
 * MongoDB persistence, and Nodemailer email dispatch.
 */
export async function POST(request) {
  try {
    // 1. Content-Type and payload size validation
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return NextResponse.json(
        { success: false, message: 'Invalid Content-Type. Expected application/json.' },
        { status: 415 }
      );
    }

    const contentLength = parseInt(request.headers.get('content-length') || '0', 10);
    if (contentLength > 50000) {
      return NextResponse.json(
        { success: false, message: 'Payload too large. Max 50KB allowed.' },
        { status: 413 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      return NextResponse.json(
        { success: false, message: 'Malformed JSON payload.' },
        { status: 400 }
      );
    }

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Request body must be a valid JSON object.' },
        { status: 400 }
      );
    }

    // 2. Honeypot check (catches automated spam bots)
    // Hidden field `company_hp` is invisible to human users; if filled, silently discard
    if (body.company_hp || body.website) {
      return NextResponse.json(
        { success: true, message: 'Your message has been sent successfully.' },
        { status: 200 }
      );
    }

    // 3. Connect to Database for rate-limiting & persistence
    await connectToDatabase();

    // 4. Rate-limiting check (max 3 submissions per IP per 10 minutes sliding window)
    const clientIp = getClientIp(request);
    const rateCheck = await checkRateLimit(clientIp, 3);
    if (!rateCheck.allowed) {
      const waitMinutes = Math.max(1, Math.ceil(rateCheck.resetInSeconds / 60));
      return NextResponse.json(
        {
          success: false,
          message: `Too many submissions. Please wait ${waitMinutes} minute${waitMinutes > 1 ? 's' : ''} before submitting again.`,
          retryAfter: rateCheck.resetInSeconds,
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateCheck.resetInSeconds),
          },
        }
      );
    }

    // 5. Input normalization & field validation
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const errors = {};
    if (!name) errors.name = 'Please provide your name.';
    else if (name.length > 100) errors.name = 'Name cannot exceed 100 characters.';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email) errors.email = 'Please provide your email address.';
    else if (!emailRegex.test(email)) errors.email = 'Please provide a valid email address.';
    else if (email.length > 255) errors.email = 'Email cannot exceed 255 characters.';

    if (!subject) errors.subject = 'Please provide a subject.';
    else if (subject.length > 200) errors.subject = 'Subject cannot exceed 200 characters.';

    if (!message) errors.message = 'Please provide a message.';
    else if (message.length > 5000) errors.message = 'Message cannot exceed 5000 characters.';

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please check the submitted details.',
          errors,
        },
        { status: 400 }
      );
    }

    // 6. Save message in MongoDB FIRST (with emailStatus: 'pending')
    let savedContact;
    try {
      savedContact = await Contact.create({
        name,
        email,
        subject,
        message,
        status: 'unread',
        emailStatus: 'pending',
      });
    } catch (dbError) {
      console.error('MongoDB Contact save failure:', dbError.message);
      return NextResponse.json(
        { success: false, message: 'Unable to save your message. Please try again later.' },
        { status: 500 }
      );
    }

    // 7. Attempt email delivery via Nodemailer
    let emailDelivered = false;
    let emailErrorMsg = null;

    try {
      await sendContactNotification({ name, email, subject, message });
      emailDelivered = true;
    } catch (mailError) {
      emailErrorMsg = mailError.message || 'SMTP delivery failed';
      console.error('Nodemailer delivery error:', emailErrorMsg);
    }

    // 8. Update database record with final email delivery status
    try {
      if (emailDelivered) {
        savedContact.emailStatus = 'sent';
        savedContact.emailSentAt = new Date();
      } else {
        savedContact.emailStatus = 'failed';
        savedContact.emailError = emailErrorMsg ? emailErrorMsg.slice(0, 500) : 'Unknown error';
      }
      await savedContact.save();
    } catch (updateError) {
      console.error('Error updating contact emailStatus:', updateError.message);
    }

    // 9. Return visitor response
    if (emailDelivered) {
      return NextResponse.json(
        {
          success: true,
          emailDelivered: true,
          message: 'Your message has been sent successfully. Thank you!',
        },
        { status: 200 }
      );
    } else {
      // Message was safely recorded in MongoDB, but SMTP delivery failed
      return NextResponse.json(
        {
          success: true,
          emailDelivered: false,
          message:
            'Your message has been received and saved. Note: notification dispatch experienced a delay, but your inquiry is securely recorded.',
        },
        { status: 200 }
      );
    }
  } catch (serverError) {
    console.error('Unexpected contact route error:', serverError.message);
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}

