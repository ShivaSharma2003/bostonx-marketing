import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contact } from "@/data/contact";
import { serviceOptions } from "@/data/services";

export const runtime = "nodejs";

type ContactPayload = {
  fullName?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  website?: string;
  service?: string;
  budget?: string;
  location?: string;
  contactMethod?: string;
  message?: string;
};

const requiredFields: Array<keyof ContactPayload> = ["fullName", "businessName", "email", "phone", "service", "message"];

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;
    const missingField = requiredFields.find((field) => !payload[field]?.trim());

    if (missingField) {
      return NextResponse.json({ message: "Please complete all required fields before submitting." }, { status: 400 });
    }

    if (!isEmail(payload.email || "")) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    const smtpConfig = getSmtpConfig();
    if (!smtpConfig) {
      return NextResponse.json(
        {
          message:
            "The enquiry form is ready, but the email provider is not connected yet. Please email team@bostonxmarketing.com directly while SMTP is being activated.",
        },
        { status: 503 },
      );
    }

    const selectedService = serviceOptions.find((service) => service.slug === payload.service)?.name || "Not Sure Yet";
    const transporter = nodemailer.createTransport({
      host: smtpConfig.host,
      port: smtpConfig.port,
      secure: smtpConfig.secure,
      auth: {
        user: smtpConfig.user,
        pass: smtpConfig.pass,
      },
    });

    const leadSubject = `New BostonX Marketing enquiry - ${selectedService}`;
    const visitorSubject = "We received your BostonX Marketing enquiry";
    const plainSummary = buildPlainSummary(payload, selectedService);
    const htmlSummary = buildHtmlSummary(payload, selectedService);

    await transporter.sendMail({
      from: smtpConfig.from,
      to: smtpConfig.to,
      replyTo: payload.email,
      subject: leadSubject,
      text: plainSummary,
      html: htmlSummary,
    });

    await transporter.sendMail({
      from: smtpConfig.from,
      to: payload.email,
      subject: visitorSubject,
      text:
        `Hi ${payload.fullName},\n\n` +
        "Thank you. Your enquiry has been received. Our team will review your details and get back to you shortly.\n\n" +
        `Service selected: ${selectedService}\n\n` +
        "BostonX Marketing\n" +
        contact.email,
      html:
        `<p>Hi ${escapeHtml(payload.fullName || "there")},</p>` +
        "<p>Thank you. Your enquiry has been received. Our team will review your details and get back to you shortly.</p>" +
        `<p><strong>Service selected:</strong> ${escapeHtml(selectedService)}</p>` +
        `<p>BostonX Marketing<br><a href="mailto:${contact.email}">${contact.email}</a></p>`,
    });

    return NextResponse.json({
      message: "Thank you. Your enquiry has been received. Please check your email for confirmation.",
    });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json({ message: "Unable to send your enquiry right now. Please try again shortly." }, { status: 500 });
  }
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  const to = process.env.CONTACT_TO_EMAIL || contact.email;

  if (!host || !user || !pass || !from || !Number.isFinite(port)) {
    return null;
  }

  return {
    host,
    port,
    user,
    pass,
    from,
    to,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
  };
}

function buildPlainSummary(payload: ContactPayload, selectedService: string) {
  return [
    "New BostonX Marketing enquiry",
    "",
    `Name: ${payload.fullName}`,
    `Business: ${payload.businessName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Website/Social: ${payload.website || "Not provided"}`,
    `Service: ${selectedService}`,
    `Budget: ${payload.budget || "Not provided"}`,
    `Location: ${payload.location || "Not provided"}`,
    `Preferred Contact: ${payload.contactMethod || "Not provided"}`,
    "",
    "Message:",
    payload.message || "",
  ].join("\n");
}

function buildHtmlSummary(payload: ContactPayload, selectedService: string) {
  const rows = [
    ["Name", payload.fullName],
    ["Business", payload.businessName],
    ["Email", payload.email],
    ["Phone", payload.phone],
    ["Website/Social", payload.website || "Not provided"],
    ["Service", selectedService],
    ["Budget", payload.budget || "Not provided"],
    ["Location", payload.location || "Not provided"],
    ["Preferred Contact", payload.contactMethod || "Not provided"],
  ];

  return `
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.55;">
      <h2>New BostonX Marketing enquiry</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 680px;">
        ${rows
          .map(
            ([label, value]) => `
              <tr>
                <td style="border: 1px solid #e2e8f0; padding: 10px; font-weight: 700;">${escapeHtml(label || "")}</td>
                <td style="border: 1px solid #e2e8f0; padding: 10px;">${escapeHtml(value || "")}</td>
              </tr>
            `,
          )
          .join("")}
      </table>
      <h3>Message</h3>
      <p>${escapeHtml(payload.message || "").replace(/\n/g, "<br>")}</p>
    </div>
  `;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
