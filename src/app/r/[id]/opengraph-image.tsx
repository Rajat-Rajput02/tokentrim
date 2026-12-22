import { ImageResponse } from "next/og";
import { loadReport } from "@/lib/reports";
import { money } from "@/lib/format";

export const alt = "LLM savings report";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = await loadReport(id);
  const savings = report ? money(report.analysis.annualSavings) : "Your savings";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: 72,
          background: "#14211c",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#c8f26a" }}>TokenTrim · LLM savings report</div>
        <div style={{ display: "flex", fontSize: 120, fontWeight: 700, marginTop: 24 }}>{savings}</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 16 }}>saved per year by trimming model spend</div>
      </div>
    ),
    size,
  );
}
