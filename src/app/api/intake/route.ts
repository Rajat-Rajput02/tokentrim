import { NextResponse } from "next/server";
import { intakeSchema } from "@/lib/intake-schema";
import { parseModelJson } from "@/lib/intake-parse";
import { INTAKE_SYSTEM_PROMPT } from "@/lib/intake-prompt";
import { allowRequest } from "@/lib/rate-limit";
import { clientIp, getSupabaseAdmin } from "@/lib/supabase-admin";

const MAX_CHARS = 2000;
const DAILY_CALL_LIMIT = 500;
const LLM_TIMEOUT_MS = 15_000;

function fail(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!allowRequest(`intake:${ip}`)) return fail("rate_limited", 429);

  const body = (await req.json().catch(() => null)) as { text?: unknown } | null;
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text) return fail("empty", 400);
  if (text.length > MAX_CHARS) return fail("too_long", 400);

  const llmKey = process.env.ANTHROPIC_API_KEY;
  const llmModel = process.env.LLM_MODEL;
  if (!llmKey || !llmModel) return fail("not_configured", 503);

  const supabase = getSupabaseAdmin();
  if (!supabase) return fail("not_configured", 503);

  const today = new Date().toISOString().slice(0, 10);
  const { data: allowed, error: capError } = await supabase.rpc("bump_usage", {
    p_day: today,
    p_limit: DAILY_CALL_LIMIT,
  });
  if (capError) {
    console.error("Intake daily usage check failed:", capError.message);
    return fail("usage_check_failed", 503);
  }
  if (!allowed) return fail("daily_cap", 429);

  let raw: string;
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": llmKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: llmModel,
        max_tokens: 1000,
        system: INTAKE_SYSTEM_PROMPT,
        messages: [{ role: "user", content: text }],
      }),
      signal: AbortSignal.timeout(LLM_TIMEOUT_MS),
    });
    if (!res.ok) return fail("llm_failed", 502);
    const data = await res.json();
    raw = (data.content ?? [])
      .filter((b: { type: string }) => b.type === "text")
      .map((b: { text: string }) => b.text)
      .join("");
  } catch {
    return fail("llm_failed", 502);
  }

  const parsed = parseModelJson(raw);
  const result = intakeSchema.safeParse(parsed);
  if (!result.success) return fail("invalid_output", 422);

  return NextResponse.json({ ok: true, lines: result.data.lines });
}
