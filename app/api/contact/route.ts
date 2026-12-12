import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/lib/site";

interface ContactPayload {
  name: string;
  email: string;
  services: string[];
  budgetTimeline: string;
  details: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<ContactPayload>;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const services = Array.isArray(body.services)
      ? body.services.filter((s): s is string => typeof s === "string")
      : [];
    const budgetTimeline =
      typeof body.budgetTimeline === "string" ? body.budgetTimeline.trim() : "";
    const details = typeof body.details === "string" ? body.details.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid name." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (services.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one service." },
        { status: 400 }
      );
    }
    if (details.length < 10) {
      return NextResponse.json(
        { error: "Please describe your project (minimum 10 characters)." },
        { status: 400 }
      );
    }

    const toEmail =
      process.env.CONTACT_TO_EMAIL || SITE_CONFIG.contact.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Techforge Digital <onboarding@resend.dev>";

    const subject = `New Project Brief from ${name} — Techforge Digital`;
    const html = `
      <div style="font-family: sans-serif; color: #030407; max-width: 600px;">
        <h2>New Project Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Services:</strong> ${escapeHtml(services.join(", "))}</p>
        <p><strong>Budget &amp; Timeline:</strong> ${escapeHtml(budgetTimeline || "Not specified")}</p>
        <p><strong>Project Details:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(details)}</p>
      </div>
    `;

    // Option 1: Resend REST API
    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject,
          html,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend delivery failed:", errText);
        return NextResponse.json(
          { error: "Email delivery service rejected the request." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, provider: "resend" });
    }

    // Option 2: Nodemailer SMTP
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject,
        html,
      });

      return NextResponse.json({ ok: true, provider: "smtp" });
    }

    // Local development fallback when credentials aren't configured yet
    console.info("[Techforge Contact Brief — Dev Fallback]", {
      name,
      email,
      services,
      budgetTimeline,
      details,
    });

    return NextResponse.json({
      ok: true,
      provider: "dev-log",
      note: "Configure RESEND_API_KEY or SMTP_* env vars for live email delivery.",
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Malformed request payload." },
      { status: 400 }
    );
  }
}
