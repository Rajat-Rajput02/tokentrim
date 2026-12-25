export default function SiteHeader() {
  return (
    <header className="border-b border-[var(--line)] bg-[var(--card)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Native navigation avoids loading the client router on simple page links. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="text-lg font-semibold tracking-tight">
          TokenTrim
        </a>
        <p className="text-sm text-[var(--muted)]">Free LLM cost optimizer</p>
      </div>
    </header>
  );
}
