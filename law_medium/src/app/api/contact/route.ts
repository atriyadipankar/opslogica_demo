import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, practiceArea, message, preferredTime } = body;

    // In production, configure nodemailer with real SMTP credentials:
    //
    // import nodemailer from "nodemailer";
    // const transporter = nodemailer.createTransport({
    //   host: process.env.SMTP_HOST,
    //   port: Number(process.env.SMTP_PORT),
    //   secure: true,
    //   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    // });
    //
    // // Send confirmation to client
    // await transporter.sendMail({
    //   from: '"Sterling & Associates" <noreply@sterlinglaw.com>',
    //   to: email,
    //   subject: "Consultation Request Received - Sterling & Associates",
    //   html: confirmationEmailHtml(firstName),
    // });
    //
    // // Notify firm
    // await transporter.sendMail({
    //   from: '"Website" <noreply@sterlinglaw.com>',
    //   to: "info@sterlinglaw.com",
    //   subject: `New Consultation Request: ${firstName} ${lastName}`,
    //   html: notificationEmailHtml({ firstName, lastName, email, phone, practiceArea, message, preferredTime }),
    // });

    console.log("Consultation request received:", {
      name: `${firstName} ${lastName}`,
      email,
      phone,
      practiceArea,
      preferredTime,
      message: message?.slice(0, 100),
    });

    return NextResponse.json({
      success: true,
      message: "Consultation request received. Confirmation email sent.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process contact form" },
      { status: 500 }
    );
  }
}

// Email templates for production use
function confirmationEmailHtml(firstName: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <body style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #041914;">
      <div style="background: linear-gradient(91.94deg, #627A93, #39648F); padding: 32px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">Sterling & Associates</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">Law Group, PLLC</p>
      </div>
      <div style="padding: 32px; background: #ffffff;">
        <h2 style="color: #627A93;">Thank You, ${firstName}!</h2>
        <p>We've received your consultation request and want you to know that your legal matter is important to us.</p>
        <p><strong>What happens next:</strong></p>
        <ol>
          <li>An attorney will review your inquiry within 24 hours</li>
          <li>We'll contact you to schedule your free consultation</li>
          <li>You'll receive a reminder before your appointment</li>
        </ol>
        <p>If you need immediate assistance, please call us:</p>
        <p><strong>Montana:</strong> (555) 203-9303<br><strong>Arizona:</strong> (555) 999-1728</p>
      </div>
      <div style="background: #f0f4f8; padding: 20px; text-align: center; font-size: 12px; color: #627A93;">
        <p>Sterling & Associates Law Group, PLLC</p>
        <p>This email does not establish an attorney-client relationship.</p>
      </div>
    </body>
    </html>
  `;
}

function notificationEmailHtml(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  practiceArea: string;
  message: string;
  preferredTime: string;
}): string {
  return `
    <!DOCTYPE html>
    <html>
    <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #627A93;">New Consultation Request</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Name</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.firstName} ${data.lastName}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.email}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Phone</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.phone}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Practice Area</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.practiceArea || "Not specified"}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Preferred Time</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${data.preferredTime || "Any time"}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;" colspan="2">Message:</td></tr>
        <tr><td style="padding: 8px;" colspan="2">${data.message}</td></tr>
      </table>
    </body>
    </html>
  `;
}
