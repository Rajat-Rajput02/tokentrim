import { NextResponse } from "next/server";
import { formSchema } from "@/lib/schema";
import { allowRequest } from "@/lib/rate-limit";
import { clientIp, getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!allowRequest(`report:${ip}`)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const parsed = formSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("reports")
    .insert({ lines: parsed.data.lines })
    .select("id")
    .single();

  if (error || !data) {
    console.error("[api/report] Report insert failed", {
      code: error?.code,
      message: error?.message ?? "No report row returned",
    });
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }
  return NextResponse.json({ id: data.id }, { status: 201 });
}
