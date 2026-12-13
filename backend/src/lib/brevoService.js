/**
 * Brevo Transactional Email Service
 * Sends secure OTP verification codes using Brevo API v3
 */

export async function sendOtpEmail({ toEmail, toName = 'HackPro User', otp, purpose = 'signup' }) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'saravanan.prasath0713@gmail.com';
  const senderName = process.env.BREVO_SENDER_NAME || 'HackPro Security';

  if (!apiKey) {
    throw new Error('BREVO_API_KEY environment variable is missing.');
  }

  let title = 'Verify Your Email Address';
  let purposeDescription = 'Please use the one-time verification code below to verify your HackPro host account and complete your setup.';
  
  if (purpose === 'login') {
    title = 'Your Login Verification Code';
    purposeDescription = 'A login request was initiated for your HackPro account. Use the code below to complete authentication.';
  } else if (purpose === 'forgot_password') {
    title = 'Reset Your HackPro Password';
    purposeDescription = 'You requested to reset your password. Enter the one-time security code below to establish a new password.';
  }

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); }
    .header { background: #0f172a; padding: 32px 24px; text-align: center; }
    .logo-badge { display: inline-block; background: #3760F8; color: #ffffff; font-weight: 800; font-size: 14px; letter-spacing: 0.1em; padding: 6px 16px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 12px; }
    .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.02em; }
    .content { padding: 32px 28px; }
    .greeting { font-size: 15px; font-weight: 600; color: #334155; margin-bottom: 12px; }
    .description { font-size: 14px; line-height: 1.6; color: #64748b; margin-bottom: 28px; }
    .otp-box { background: #f1f5f9; border: 2px dashed #cbd5e1; border-radius: 12px; padding: 24px 16px; text-align: center; margin: 20px 0; }
    .otp-label { font-size: 11px; font-weight: 700; color: #3760F8; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px; }
    .otp-code { font-family: 'Courier New', Courier, monospace; font-size: 38px; font-weight: 800; letter-spacing: 0.35em; color: #0f172a; padding-left: 0.35em; }
    .expiry { font-size: 12px; color: #94a3b8; margin-top: 10px; font-weight: 500; }
    .warning { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 12px 16px; border-radius: 6px; font-size: 12px; color: #92400e; line-height: 1.5; margin-top: 24px; }
    .footer { background: #f8fafc; border-top: 1px solid #f1f5f9; padding: 20px 24px; text-align: center; font-size: 11px; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo-badge">HACKPRO SECURITY</div>
      <h1>${title}</h1>
    </div>
    <div class="content">
      <div class="greeting">Hello ${toName || 'Organizer'},</div>
      <div class="description">${purposeDescription}</div>
      
      <div class="otp-box">
        <div class="otp-label">One-Time Verification Code</div>
        <div class="otp-code">${otp}</div>
        <div class="expiry">⏳ Valid for the next 10 minutes</div>
      </div>

      <div class="warning">
        <strong>Security Notice:</strong> Never share this code with anyone. HackPro engineers will never ask for your verification code. If you did not request this OTP, please ignore this email.
      </div>
    </div>
    <div class="footer">
      &copy; 2026 HackPro Incubation & Hackathon Infrastructure Platform.<br>
      High-Speed Hackathons • Isolated Compilers • QR Attendance
    </div>
  </div>
</body>
</html>
  `;

  const payload = {
    sender: {
      name: senderName,
      email: senderEmail,
    },
    to: [
      {
        email: toEmail,
        name: toName,
      },
    ],
    subject: `[HackPro] Your Verification Code: ${otp}`,
    htmlContent,
  };

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error('❌ Brevo API Error:', data);
    throw new Error(data.message || 'Failed to dispatch email via Brevo');
  }

  console.log(`✅ [Brevo] OTP dispatched to ${toEmail} | Message ID:`, data.messageId);
  return data;
}

/**
 * Send Internship Application / Nomination Confirmation Email via Brevo
 */
export async function sendInternshipConfirmationEmail({
  toEmail,
  studentName,
  preferredTrack,
  duration,
  workMode,
  applicationType = 'student',
  nominatorName = '',
  referenceId = '',
}) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'saravanan.prasath0713@gmail.com';
  const senderName = process.env.BREVO_SENDER_NAME || 'HackPro Internships';

  if (!apiKey) {
    console.warn('⚠️ [Brevo] Skipping internship confirmation email: BREVO_API_KEY missing.');
    return null;
  }

  const isNomination = applicationType === 'nomination';
  const subject = isNomination
    ? `[HackPro] Student Nomination Received: ${studentName}`
    : `[HackPro] Internship Application Received — ${preferredTrack}`;

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; }
    .header { background: #0f172a; padding: 28px 24px; text-align: center; }
    .badge { display: inline-block; background: #3760F8; color: #ffffff; font-weight: 700; font-size: 12px; padding: 5px 14px; border-radius: 9999px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 10px; }
    .header h1 { color: #ffffff; margin: 0; font-size: 20px; }
    .content { padding: 28px 24px; font-size: 14px; line-height: 1.6; color: #334155; }
    .summary { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin: 18px 0; }
    .row { margin-bottom: 6px; font-size: 13px; }
    .label { color: #64748b; font-weight: 600; }
    .footer { background: #f8fafc; border-top: 1px solid #f1f5f9; padding: 16px 24px; text-align: center; font-size: 11px; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">HACKPRO INTERNSHIPS</div>
      <h1>${isNomination ? 'Student Nomination Confirmed' : 'Application Received'}</h1>
    </div>
    <div class="content">
      <p>Hello ${isNomination && nominatorName ? nominatorName : studentName},</p>
      <p>${
        isNomination
          ? `Thank you for nominating <strong>${studentName}</strong> for the HackPro Internship Programme.`
          : `Thank you for applying to the <strong>HackPro Internship Programme</strong>. We have received your profile and proof of work.`
      }</p>
      <div class="summary">
        <div class="row"><span class="label">Reference ID:</span> ${referenceId || 'HP-INT-PENDING'}</div>
        <div class="row"><span class="label">Candidate:</span> ${studentName}</div>
        <div class="row"><span class="label">Preferred Track:</span> ${preferredTrack}</div>
        <div class="row"><span class="label">Duration & Mode:</span> ${duration} (${workMode})</div>
      </div>
      <p><strong>What happens next?</strong><br>Our engineering mentors review every submission carefully. We reply within <strong>3 working days</strong>, and shortlisted candidates will receive a direct link to the HackPro Skill Challenge.</p>
    </div>
    <div class="footer">
      &copy; 2026 HackPro Technologies • https://hackpro.in • sarvanan@hackpro.in
    </div>
  </div>
</body>
</html>
  `;

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email: toEmail, name: studentName }],
      subject,
      htmlContent,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    console.warn('⚠️ [Brevo] Internship confirmation email warning:', err);
    return null;
  }

  return await response.json();
}
