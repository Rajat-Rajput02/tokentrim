import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-[var(--line)] bg-[var(--card)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          TokenTrim
        </Link>
        <p className="text-sm text-[var(--muted)]">Free LLM cost optimizer</p>
      </div>
    </header>
  );
}
