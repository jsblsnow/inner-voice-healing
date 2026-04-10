export function Footer() {
  return (
    <footer className="bg-[var(--color-fg)] px-6 py-10 text-center text-sm text-[var(--color-bg)]">
      <p className="font-light opacity-80">
        © 2026 嚮語療癒 Inner Voice Healing
      </p>
      <div className="mt-3 flex justify-center gap-4 text-xs opacity-60">
        <a href="/blog" className="transition-opacity hover:opacity-100">
          部落格
        </a>
        <span>·</span>
        <a href="/links" className="transition-opacity hover:opacity-100">
          Links
        </a>
        <span>·</span>
        <a href="#" className="transition-opacity hover:opacity-100">
          LINE
        </a>
      </div>
    </footer>
  );
}
