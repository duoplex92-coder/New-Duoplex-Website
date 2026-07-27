import { NextResponse } from "next/server";
import { Resend } from "resend";

const TEAM_EMAIL = "team@duoplex.pro";

type LeadAttribution = {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
  referrer?: string;
  landingPage?: string;
};

type BriefPayload = {
  serviceLabel: string;
  answers: { label: string; value: string }[];
  brief: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  leadSource?: string;
  attribution?: LeadAttribution;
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
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("send-brief failed: RESEND_API_KEY is not configured");
    return NextResponse.json(
      { ok: false, error: "Email service is not configured" },
      { status: 503 }
    );
  }

  let payload: BriefPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const {
    serviceLabel,
    answers = [],
    brief,
    name,
    email,
    phone,
    company,
    leadSource,
    attribution,
  } = payload;
  if (!name?.trim() || !email?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Name and email are required" },
      { status: 400 }
    );
  }

  const from = process.env.RESEND_FROM ?? "Duoplex <noreply@duoplex.pro>";

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;">
      <h2 style="color:#0f172a;">New project brief</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">
        ${row("Service", serviceLabel || "Not specified")}
        ${leadSource ? row("Channel", leadSource) : ""}
        ${answers
          .filter((a) => a?.label && a?.value)
          .map((a) => row(a.label, a.value))
          .join("")}
        ${brief ? row("Project brief", brief) : ""}
        ${row("Name", name)}
        ${row("Email", email)}
        ${phone ? row("Phone", phone) : ""}
        ${company ? row("Company", company) : ""}
        ${
          attribution?.source
            ? row(
                "UTM source / medium",
                [attribution.source, attribution.medium].filter(Boolean).join(" / ")
              )
            : ""
        }
        ${attribution?.campaign ? row("UTM campaign", attribution.campaign) : ""}
        ${attribution?.content ? row("UTM content", attribution.content) : ""}
        ${attribution?.landingPage ? row("Landing page", attribution.landingPage) : ""}
      </table>
      <p style="color:#64748b;font-size:13px;margin-top:16px;">
        Submitted via duoplex.pro${
          leadSource ? ` (${leadSource} funnel)` : ""
        }. Reply to this email to reach the client directly.
      </p>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: TEAM_EMAIL,
      replyTo: email,
      subject: `${leadSource === "linkedin" ? "LinkedIn lead" : "Project brief"} — ${serviceLabel || "New inquiry"}`,
      html,
    });

    if (error) {
      console.error("send-brief failed:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to send email" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("send-brief failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to send email" },
      { status: 502 }
    );
  }
}
