"use client";

import { FadeIn } from "./fade-in";

export function ClosingCta() {
  return (
    <section id="booking" className="px-6 py-24 text-center md:py-32">
      <div className="mx-auto max-w-xl">
        <FadeIn>
          <p className="font-[family-name:var(--font-display)] text-2xl leading-relaxed md:text-3xl">
            在很吵的世界裡
            <br />
            保留一段空白。
          </p>
          <p className="mt-8 text-base font-light text-[var(--color-fg-muted)]">
            準備好為自己保留一段空白嗎？
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#"
              className="inline-block rounded-full bg-[var(--color-accent)] px-8 py-3 text-sm text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              預約現在
            </a>
            <a
              href="#"
              className="inline-block rounded-full border border-[var(--color-accent)] px-8 py-3 text-sm text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)] hover:text-white"
            >
              LINE 聯絡
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
