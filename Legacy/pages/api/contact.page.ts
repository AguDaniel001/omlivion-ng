import type { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';
import { getInternalInquiryEmail, getVisitorConfirmationEmail } from '@/lib/email-templates';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  console.log('API contact hit:', req.method);

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is missing from environment variables');
    return res.status(500).json({ message: 'Email service not configured: RESEND_API_KEY is missing' });
  }

  const resend = new Resend(apiKey);
  const { companyName, yourName, phoneNumber, emailAddress, projectDetails, website } = req.body;

  // Honeypot check: If the hidden 'website' field is filled, it's a bot.
  if (website) {
    console.warn('Bot detected: Honeypot field "website" was filled.');
    // We return 200 to trick the bot into thinking it succeeded, 
    // preventing it from trying other methods.
    return res.status(200).json({ success: true, message: 'Message received' });
  }

  if (!yourName || !emailAddress || !projectDetails) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const fromEmail = 'Omlivion <hello@omlivion.com>';
    const toEmail = process.env.CONTACT_EMAIL || 'hello@omlivion.com';

    const internal = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `${yourName} Submitted a Project Request`,
      replyTo: emailAddress,
      html: getInternalInquiryEmail({ companyName, yourName, emailAddress, phoneNumber, projectDetails }),
    });

    console.log('Resend API response (internal):', JSON.stringify(internal, null, 2));

    if (internal.error) {
      console.error('Resend error (internal):', internal.error);
      return res.status(500).json({ message: 'There was a problem sending your message.' });
    }

    // Send a follow-up/confirmation email to the visitor.
    // This is best-effort; only log the outcome without failing the request.
    try {
      const followUp = await resend.emails.send({
        from: fromEmail,
        to: [emailAddress],
        subject: `We've Received Your brief!`,
        html: getVisitorConfirmationEmail(yourName),
      });
      if (followUp.error) {
        console.error('Resend error (follow-up):', followUp.error);
      } else {
        console.log('Follow-up email sent to:', emailAddress);
      }
    } catch (followUpError) {
      // We don't want to fail the whole request if only the follow-up fails,
      // but we should log it.
      console.error('Error sending follow-up email:', followUpError);
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ message: 'Internal server error', error: String(error) });
  }
}
