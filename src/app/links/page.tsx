import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Links",
  description: "嚮語療癒的所有連結",
};

const links = [
  {
    label: "官方網站",
    href: "/",
    description: "了解空白時間與療癒服務",
  },
  {
    label: "嚮語日誌",
    href: "/blog",
    description: "關於安靜、空白、與回到自己的文字",
  },
  {
    label: "LINE 預約",
    href: "#",
    description: "透過 LINE 預約空白時間",
  },
];

export default function LinksPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-20">
      <div className="w-full max-w-sm text-center">
        <h1 className="font-[family-name:var(--font-display)] text-2xl tracking-wide">
          嚮語療癒
        </h1>
        <p className="mt-2 text-sm font-light text-[var(--color-fg-muted)]">
          Inner Voice Healing
        </p>
        <p className="mt-4 text-sm font-light text-[var(--color-fg-muted)]">
          在很吵的世界裡，保留一段空白。
        </p>

        <div className="mt-10 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block rounded-2xl border border-[var(--color-accent-soft)] px-6 py-4 text-center transition-all hover:border-[var(--color-accent)] hover:shadow-md"
            >
              <p className="text-sm font-medium">{link.label}</p>
              <p className="mt-1 text-xs font-light text-[var(--color-fg-muted)]">
                {link.description}
              </p>
            </a>
          ))}
        </div>

        <p className="mt-12 text-xs font-light text-[var(--color-fg-muted)] opacity-60">
          © 2026 嚮語療癒 Inner Voice Healing
        </p>
      </div>
    </div>
  );
}
