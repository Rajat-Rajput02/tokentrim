"use server";

import { cookies } from "next/headers";
import { MODELS } from "@/lib/models";
import { formSchema } from "@/lib/schema";

const RESULTS_COOKIE = "tokentrim_results";
const MAX_COOKIE_BYTES = 3500;

export async function saveResultsWorkload(
  input: unknown,
): Promise<"saved" | "invalid" | "too_large"> {
  const parsed = formSchema.safeParse(input);
  if (
    !parsed.success ||
    parsed.data.lines.some((line) => !MODELS.some((model) => model.id === line.modelId))
  ) {
    return "invalid";
  }

  const value = Buffer.from(JSON.stringify(parsed.data)).toString("base64url");
  if (value.length > MAX_COOKIE_BYTES) {
    return "too_large";
  }

  const cookieStore = await cookies();
  cookieStore.set(RESULTS_COOKIE, value, {
    httpOnly: true,
    maxAge: 60 * 60,
    path: "/results",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return "saved";
}
