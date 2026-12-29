const dotenv = require("dotenv");
const  transporter  = require("./EmailConfig");

if (process.env.NODE_ENV !== "test") dotenv.config();

const sendVerification = async (email, verifyCode) => {
  try {
    const response = await transporter.sendMail({
      from: process.env.EMAIL_FROM || `"Shree SS Real Estate" <${process.env.EMAIL_USER}>`,
      sender: process.env.EMAIL_USER,
      replyTo: process.env.EMAIL_USER,

      to: email,

      subject: "Verify Your Email Address - Shree SS Real Estate",

      text: `
Welcome to Shree SS Real Estate!

Your verification code is:

${verifyCode}

This code is valid for 10 minutes.

If you didn't request this email, please ignore it.

Regards,
Shree SS Real Estate Team
      `,

      // headers: {
      //   "X-Mailer": "Shree SS Real Estate",
      //   "X-Priority": "3",
      //   "Precedence": "bulk",
      // },

      html: `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Email Verification</title>
</head>

<body style="margin:0;padding:0;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f9;padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 5px 20px rgba(0,0,0,.08);">

<tr>
<td align="center" style="background:#2563eb;padding:30px;">
<h1 style="margin:0;color:#fff;">
Shree SS Real Estate
</h1>
<p style="margin:8px 0 0;color:#dbeafe;">
Find Your Dream Property
</p>
</td>
</tr>

<tr>
<td style="padding:40px;">

<h2 style="margin-top:0;color:#111827;">
Verify Your Email Address
</h2>

<p style="font-size:16px;color:#4b5563;line-height:1.8;">
Thank you for registering with
<strong>Shree SS Real Estate.</strong>

Please enter the verification code below to activate your account.
</p>

<div style="text-align:center;margin:35px 0;">

<div style="
display:inline-block;
padding:18px 35px;
background:#eff6ff;
border:2px dashed #2563eb;
border-radius:12px;
font-size:34px;
font-weight:bold;
color:#2563eb;
letter-spacing:8px;
">
${verifyCode}
</div>

</div>

<p style="font-size:15px;color:#dc2626;font-weight:bold;">
â° This code will expire in 10 minutes.
</p>

<p style="font-size:15px;color:#6b7280;line-height:1.8;">
If you did not create an account, you can safely ignore this email.
No further action is required.
</p>

<hr style="margin:35px 0;border:none;border-top:1px solid #e5e7eb;">

<p style="font-size:14px;color:#6b7280;">
Need help?
<br><br>
Reply to this email and our support team will assist you.
</p>

</td>
</tr>

<tr>
<td align="center" style="background:#f9fafb;padding:25px;">

<p style="margin:0;font-size:14px;color:#6b7280;">
Regards,
</p>

<h3 style="margin:8px 0;color:#111827;">
Shree SS Real Estate Team
</h3>

<p style="margin:10px 0 0;font-size:12px;color:#9ca3af;">
Â© ${new Date().getFullYear()} Shree SS Real Estate.
All Rights Reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`,
    });

    return {
      success: true,
      messageId: response.messageId,
      response: response.response,
      accepted: response.accepted,
      rejected: response.rejected,
    };
  } catch (error) {
    console.error("Email delivery failed:", error.code || "smtp_error");

    return {
      success: false,
      error: error.message,
    };
  }
};


const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const response = await transporter.sendMail({
      from: process.env.EMAIL_FROM || `"Shree SS Real Estate" <${process.env.EMAIL_USER}>`,
      sender: process.env.EMAIL_USER,
      replyTo: process.env.EMAIL_USER,

      to,
      subject,
      text,
      html,

      headers: {
        "X-Mailer": "Shree SS Real Estate",
      },
    });

  
    return {
      success: true,
      response,
    };
  } catch (error) {
    console.error("Email delivery failed:", error.code || "smtp_error");

    return {
      success: false,
      error: error.message,
    };
  }
};


const sendWelcomeEmail = async (email, name) => {
  return sendEmail({
    to: email,

    subject: "ðŸŽ‰ Welcome to Shree SS Real Estate",

    text: `
Hello ${name},

Congratulations!

Your email has been verified successfully.

Welcome to Shree SS Real Estate.

You can now login and start exploring properties.

Thank you for joining us.

Regards,
Shree SS Real Estate Team
`,

    html: `
<!DOCTYPE html>
<html>

<body style="background:#f4f6f9;font-family:Arial;padding:30px;">

<div style="max-width:650px;margin:auto;background:white;border-radius:12px;overflow:hidden;">

<div style="background:#16a34a;padding:30px;text-align:center;color:white;">

<h1>ðŸŽ‰ Welcome!</h1>

<p>Shree SS Real Estate</p>

</div>

<div style="padding:40px;">

<h2>Hello ${name}, ðŸ‘‹</h2>

<p>
Your email has been successfully verified.
</p>

<p>
Thank you for becoming a member of
<b>Shree SS Real Estate.</b>
</p>

<p>
Now you can:
</p>

<ul style="line-height:2;">
<li>ðŸ  Browse Properties</li>
<li>â¤ï¸ Save Favorites</li>
<li>ðŸ“ž Contact Property Owners</li>
<li>ðŸ“… Schedule Visits</li>
<li>ðŸ’¼ Manage Your Profile</li>
</ul>

<p>
We're excited to have you with us.
</p>

<p>
Regards,<br>
<b>Shree SS Real Estate Team</b>
</p>

</div>

<div style="background:#f8fafc;padding:20px;text-align:center;font-size:13px;color:#777;">
Â© ${new Date().getFullYear()} Shree SS Real Estate
</div>

</div>

</body>

</html>
`,
  });
};

const sendVisitBookedEmail = async (
  email,
  name,
  propertyName,
  visitDate,
  agentName,
  bookingId,
  agent_email,
  owner_email
) => {

  return sendEmail({

    to: [...new Set([
      email,
      "webdevelopervishalsaini@gmail.com",
      agent_email,
      owner_email
    ].map((recipient) => String(recipient || "").trim()).filter(Boolean))],

    subject: "ðŸ¡ Property Visit Confirmation | Shree SS Real Estate",

    text: `
Dear ${name},

Thank you for choosing Shree SS Real Estate.

Your property visit has been successfully scheduled.

Visit Details:

Booking Reference: ${bookingId}

Property Name: ${propertyName}

Scheduled Date & Time: ${visitDate}

Property Consultant: ${agentName}

Our representative will contact you before the scheduled visit.

We look forward to helping you find your perfect property.

Regards,
Shree SS Real Estate Team
`,

    html: `
<h2>Hello ${name},</h2>

<p>
Thank you for your interest in Shree SS Real Estate.
</p>

<p>
Your property visit has been 
<b>successfully scheduled.</b>
</p>


<div style="
background:#f8fafc;
padding:20px;
border-left:5px solid #2563eb;
">

<p>
<strong>Booking Reference</strong><br>
${bookingId}
</p>


<p>
<strong>ðŸ  Property Name</strong><br>
${propertyName}
</p>


<p>
<strong>ðŸ“… Visit Schedule</strong><br>
${visitDate}
</p>


<p>
<strong>ðŸ‘¨â€ðŸ’¼ Property Consultant</strong><br>
${agentName}
</p>


</div>


<p>
Our property consultant will contact you shortly.
</p>


<p>
Regards,<br>
<b>Shree SS Real Estate Team</b>
</p>

`

  });

};

const sendVisitCancelledEmail = async (email, name, propertyName, visitDate, bookingId) => sendEmail({
  to: email,
  subject: "Property Visit Cancelled | Shree SS Real Estate",
  text: `Hello ${name},\n\nYour property visit has been cancelled.\n\nBooking Reference: ${bookingId}\nProperty Name: ${propertyName}\nScheduled Date & Time: ${visitDate}\n\nContact our team if you need help.\n\nShree SS Real Estate Team`,
  html: `<p>Hello ${name},</p><p>Your property visit has been cancelled.</p><p><strong>Booking Reference:</strong> ${bookingId}<br><strong>Property Name:</strong> ${propertyName}<br><strong>Scheduled Date &amp; Time:</strong> ${visitDate}</p><p>Contact our team if you need help.</p>`,
});


const sendContactEmail = async ({ name, email, message, recipient }) => {
  return sendEmail({
    to: recipient || "sainisss1244@gmail.com",
    replyTo: email,
    subject: `Website contact from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message.replace(/\\n/g, "<br>")}</p>`,
  });
};

const sendAccountStatusEmail = async (email, name, isActive) => {
  const statusText = isActive ? "reactivated" : "deactivated";
  return sendEmail({
    to: email,
    subject: `Your Shree SS account has been ${statusText}`,
    text: `Hello ${name},\n\nYour Shree SS Real Estate account has been ${statusText} by an administrator. ${isActive ? "You can log in again." : "You will not be able to log in while it is inactive."}\n\nIf you have questions, please contact support.`,
    html: `<p>Hello ${name},</p><p>Your Shree SS Real Estate account has been <strong>${statusText}</strong> by an administrator.</p><p>${isActive ? "You can log in again." : "You will not be able to log in while it is inactive."}</p><p>If you have questions, please contact support.</p>`,
  });
};

const sendPasswordResetEmail = async (email, name, code) => sendEmail({
  to: email,
  subject: "Your Shree SS password reset code",
  text: `Hello ${name},\n\nYour password reset code is ${code}. It expires in 10 minutes. If you did not request this, ignore this email.`,
  html: `<p>Hello ${name},</p><p>Your password reset code is:</p><p style="font-size:28px;font-weight:bold;letter-spacing:6px">${code}</p><p>This code expires in 10 minutes. If you did not request this, ignore this email.</p>`,
});

module.exports = {
  sendVerification,
  sendWelcomeEmail,
  sendVisitBookedEmail,
  sendVisitCancelledEmail,
  sendContactEmail,
  sendAccountStatusEmail,
  sendPasswordResetEmail,
  sendEmail,
};


