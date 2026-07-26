import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const CALENDLY_URL = "https://calendly.com/duoplex92/30min";

type BriefPayload = {
  serviceLabel: string;
  answers: { label: string; value: string }[];
  brief: string;
  name: string;
  email: string;
  phone: string;
  company: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:10px 14px;border:1px solid #e5e7eb;background:#f8fafc;font-weight:600;color:#0f172a;white-space:nowrap;">${escapeHtml(label)}</td>
    <td style="padding:10px 14px;border:1px solid #e5e7eb;color:#334155;">${escapeHtml(value)}</td>
  </tr>`;

export async function POST(request: Request) {
  let payload: BriefPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const { serviceLabel, answers = [], brief, name, email, phone, company } =
    payload;
  if (!name?.trim() || !email?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Name and email are required" },
      { status: 400 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const from = `"Duoplex" <${process.env.MAIL_FROM}>`;
  const teamInbox = process.env.MAIL_TO ?? process.env.MAIL_FROM ?? "";

  const teamHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;">
      <h2 style="color:#0f172a;">New project brief</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">
        ${row("Service", serviceLabel || "Not specified")}
        ${answers
          .filter((a) => a?.label && a?.value)
          .map((a) => row(a.label, a.value))
          .join("")}
        ${brief ? row("Project brief", brief) : ""}
        ${row("Name", name)}
        ${row("Email", email)}
        ${phone ? row("Phone", phone) : ""}
        ${company ? row("Company", company) : ""}
      </table>
      <p style="color:#64748b;font-size:13px;margin-top:16px;">
        Submitted via the Start a Project form on duoplex.pro. Reply to this
        email to reach the client directly.
      </p>
    </div>`;

  const clientHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#334155;font-size:15px;line-height:1.7;">
      <h2 style="color:#0f172a;">Thanks for reaching out, ${escapeHtml(name)}!</h2>
      <p>
        We've received your project brief${serviceLabel ? ` for <strong>${escapeHtml(serviceLabel)}</strong>` : ""}
        and our team is reviewing it now.
      </p>
      <p>
        If you haven't booked your free 30-minute strategy call yet, pick a
        time that works for you:
      </p>
      <p>
        <a href="${CALENDLY_URL}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:10px;font-weight:600;">
          Book your call
        </a>
      </p>
      <p>
        Talk soon,<br />
        <strong>The Duoplex Team</strong><br />
        <a href="mailto:${teamInbox}" style="color:#2563eb;">${teamInbox}</a>
      </p>
    </div>`;

  try {
    await transporter.sendMail({
      from,
      to: teamInbox,
      replyTo: email,
      subject: `Project brief — ${serviceLabel || "New inquiry"}`,
      html: teamHtml,
    });

    await transporter.sendMail({
      from,
      to: email,
      replyTo: teamInbox,
      subject: "We received your project brief — Duoplex",
      html: clientHtml,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("send-brief failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to send email" },
      { status: 502 }
    );
  }
}
