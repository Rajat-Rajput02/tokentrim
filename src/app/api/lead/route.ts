import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { allowRequest } from "@/lib/rate-limit";
import { clientIp, getSupabaseAdmin, siteUrl } from "@/lib/supabase-admin";

const leadSchema = z.object({
  email: z.string().email("Enter a valid email"),
  company: z.string().max(100).optional(),
  role: z.string().max(100).optional(),
  spendBand: z.enum(["under_1k", "1k_10k", "10k_50k", "over_50k"]).optional(),
  reportId: z.string().uuid().optional(),
  intent: z.enum(["save_report", "price_alert", "meterline_call"]).optional(),
});

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!allowRequest(`lead:${ip}`)) {
    return NextResponse.json({ error: "Too many tries. Wait a minute." }, { status: 429 });
  }

  const parsed = leadSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Server not configured" }, { status: 500 });
  }

  const { error } = await supabase.from("leads").insert({
    email: parsed.data.email,
    company: parsed.data.company ?? null,
    role: parsed.data.role ?? null,
    spend_band: parsed.data.spendBand ?? null,
    report_id: parsed.data.reportId ?? null,
    intent: parsed.data.intent ?? "save_report",
  });
  if (error) {
    console.error("Lead insert failed:", error);
    return NextResponse.json({ error: "Could not save. Please try again." }, { status: 500 });
  }

  if (error) {
    return NextResponse.json({ error: "Could not save. Please try again." }, { status: 500 });
  }

  if (process.env.RESEND_API_KEY) {
    const reportLink = parsed.data.reportId
      ? `${siteUrl()}/r/${parsed.data.reportId}`
      : siteUrl();
    const subject =
      parsed.data.intent === "price_alert"
        ? "We'll tell you when prices drop"
        : parsed.data.intent === "meterline_call"
          ? "Meterline will follow up about committed capacity"
          : "Your TokenTrim savings report";
    const text =
      parsed.data.intent === "price_alert"
        ? `Thanks for trying TokenTrim. We'll email you if prices drop for the models in your report.\n\n${reportLink}`
        : `Here is your savings report:\n\n${reportLink}\n\nThe link is public, so share it only if you want to. Email and company name are not shown on the public page.`;

    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.EMAIL_FROM ?? "onboarding@resend.dev",
        to: parsed.data.email,
        subject,
        text,
      });
    } catch {
      // Lead is already saved. Email failure should not undo that.
    }
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
