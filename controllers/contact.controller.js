const { validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const Contact = require('../models/contact.model');

// ── Nodemailer transporter ──
const createTransporter = () =>
  nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

// ── POST /api/contact ──
exports.submitContact = async (req, res) => {
  // Validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ success: false, errors: errors.array() });
  }

  const { fullName, email, phone, companyName, serviceRequired, message } = req.body;

  try {
    // Save to MongoDB
    const contact = await Contact.create({
      fullName,
      email,
      phone,
      companyName,
      serviceRequired,
      message,
    });

    // Send email notification (non-blocking — don't fail request if email fails)
    try {
      const transporter = createTransporter();

      // Notification to admin
      await transporter.sendMail({
        from: `"ARK Digital Website" <${process.env.MAIL_FROM}>`,
        to: process.env.MAIL_TO,
        subject: `New Consultation Request — ${serviceRequired}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <div style="background:#1B3A6B;padding:24px;border-radius:8px 8px 0 0;">
              <h2 style="color:#fff;margin:0;">New Consultation Request</h2>
              <p style="color:#93C5FD;margin:4px 0 0;">ARK Digital Marketing Website</p>
            </div>
            <div style="background:#f9f9f9;padding:24px;border:1px solid #e0e0e0;">
              <table style="width:100%;border-collapse:collapse;">
                <tr><td style="padding:8px 0;color:#666;width:140px;"><strong>Name</strong></td><td style="padding:8px 0;">${fullName}</td></tr>
                <tr><td style="padding:8px 0;color:#666;"><strong>Email</strong></td><td style="padding:8px 0;">${email}</td></tr>
                <tr><td style="padding:8px 0;color:#666;"><strong>Phone</strong></td><td style="padding:8px 0;">${phone}</td></tr>
                <tr><td style="padding:8px 0;color:#666;"><strong>Company</strong></td><td style="padding:8px 0;">${companyName || '—'}</td></tr>
                <tr><td style="padding:8px 0;color:#666;"><strong>Service</strong></td><td style="padding:8px 0;color:#2563EB;"><strong>${serviceRequired}</strong></td></tr>
              </table>
              <div style="margin-top:16px;padding:16px;background:#fff;border-left:4px solid #2563EB;border-radius:4px;">
                <p style="color:#333;margin:0;white-space:pre-wrap;">${message}</p>
              </div>
            </div>
            <div style="background:#eee;padding:12px 24px;border-radius:0 0 8px 8px;font-size:12px;color:#999;">
              Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </div>
          </div>
        `,
      });

      // Auto-reply to client
      await transporter.sendMail({
        from: `"ARK Digital Marketing" <${process.env.MAIL_FROM}>`,
        to: email,
        subject: 'Thank you for contacting ARK Digital Marketing',
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
            <div style="background:#1B3A6B;padding:24px;border-radius:8px 8px 0 0;">
              <h2 style="color:#fff;margin:0;">ARK Digital Marketing</h2>
              <p style="color:#93C5FD;margin:4px 0 0;">Building Digital Solutions That Drive Business Growth</p>
            </div>
            <div style="background:#fff;padding:32px;border:1px solid #e0e0e0;">
              <p style="color:#333;font-size:16px;">Dear <strong>${fullName}</strong>,</p>
              <p style="color:#555;line-height:1.7;">Thank you for reaching out to ARK Digital Marketing. We have received your consultation request for <strong style="color:#2563EB;">${serviceRequired}</strong> and our team will review it shortly.</p>
              <p style="color:#555;line-height:1.7;">We typically respond within <strong>24 business hours</strong>. If you have an urgent requirement, feel free to call us directly.</p>
              <div style="margin:24px 0;padding:16px;background:#f0f7ff;border-radius:8px;">
                <p style="margin:0;color:#1B3A6B;font-weight:bold;">Your Request Summary</p>
                <p style="margin:8px 0 0;color:#555;">Service: ${serviceRequired}</p>
              </div>
              <p style="color:#555;">Best regards,<br><strong>ARK Digital Marketing Team</strong><br><a href="mailto:info@arkdigitalmarketing.com" style="color:#2563EB;">info@arkdigitalmarketing.com</a></p>
            </div>
            <div style="background:#f5f5f5;padding:12px 24px;border-radius:0 0 8px 8px;font-size:12px;color:#999;text-align:center;">
              © 2026 ARK Digital Marketing. All Rights Reserved.
            </div>
          </div>
        `,
      });
    } catch (emailErr) {
      console.warn('⚠️  Email sending failed:', emailErr.message);
      // Don't fail the request — DB save succeeded
    }

    res.status(201).json({
      success: true,
      message: 'Consultation request submitted successfully. We will contact you within 24 hours.',
      data: { id: contact._id },
    });
  } catch (err) {
    console.error('Contact submit error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to submit request. Please try again later.',
    });
  }
};

// ── GET /api/contact (Admin - get all submissions) ──
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, count: contacts.length, data: contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
