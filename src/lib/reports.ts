import { analyzeWorkload, formToLines } from "./analyze";
import { formSchema } from "./schema";
import { getSupabaseAdmin } from "./supabase-admin";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type LoadedReport = {
  id: string;
  lines: ReturnType<typeof formToLines>;
  analysis: ReturnType<typeof analyzeWorkload>;
};

/** Loads a saved report by ID and recalculates it. Returns null if not found. */
export async function loadReport(id: string): Promise<LoadedReport | null> {
  if (!UUID.test(id)) return null;

  const supabase = getSupabaseAdmin();
  if (!supabase) return null;

  const { data } = await supabase.from("reports").select("lines").eq("id", id).maybeSingle();
  if (!data) return null;

  const parsed = formSchema.safeParse({ lines: data.lines });
  if (!parsed.success) return null;

  const lines = formToLines(parsed.data.lines);
  return { id, lines, analysis: analyzeWorkload(lines) };
}
