import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_DESTINATION_EMAIL = "abbie.arumugam098@gmail.com";

// Mock booking endpoint for development
app.post('/booking', async (req, res) => {
  console.log('📧 Booking request received:', {
    subject: req.body.subject,
    from: req.body.from_name,
  });

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const destinationEmails = (process.env.RESEND_TO_EMAILS || DEFAULT_DESTINATION_EMAIL)
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);

  // If no API key, return mock response
  if (!apiKey || !fromEmail) {
    console.warn('⚠️  RESEND_API_KEY or RESEND_FROM_EMAIL not set. Returning mock response.');
    console.log('📝 Message preview:', req.body.message?.substring(0, 200));
    return res.status(200).json({
      success: true,
      id: `dev-${Date.now()}`,
      message: 'Booking request received (development mode - no email sent)',
    });
  }

  // Send real email via Resend
  try {
    const emailRes = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: destinationEmails,
        subject: req.body.subject,
        reply_to: req.body.replyto,
        text: req.body.message,
      }),
    });

    const result = await emailRes.json();

    if (!emailRes.ok || !result.id) {
      console.error('❌ Resend API error:', result);
      return res.status(502).json({
        success: false,
        message: result.message || "Email provider rejected the request",
      });
    }

    console.log('✅ Email sent successfully:', result.id);
    return res.status(200).json({ success: true, id: result.id });
  } catch (error) {
    console.error('❌ Booking error:', error);
    res.status(502).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Unable to contact the email service" 
    });
  }
});

app.listen(PORT, () => {
  console.log(`✓ Development API server running on http://localhost:${PORT}`);
  console.log(`${process.env.RESEND_API_KEY ? '✅' : '⚠️'} Email sending ${process.env.RESEND_API_KEY ? 'enabled' : 'disabled (set RESEND_API_KEY to enable)'}`);
});
