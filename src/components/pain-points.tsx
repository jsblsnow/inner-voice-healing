"use client";

import { FadeIn } from "./fade-in";

const lines = [
  "突然很想休息",
  "但不知道可以去哪裡。",
  "咖啡廳太吵 · 公園太遠 · 城市太快。",
  "有時候只是想曬曬太陽\n卻到處都是菸味。",
  "有時候只是想找個人陪一下\n但又不想說話。",
  "好不容易坐下來\n卻不自覺打開手機\n腦袋又開始工作。",
  "生活一直往前走\n但心裡突然很想按一下暫停鍵。",
];

export function PainPoints() {
  return (
    <section className="px-6 py-[150px]">
      <div className="mx-auto max-w-[600px] text-center">
        <FadeIn className="space-y-16 md:space-y-20">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl">
            你有過這種時候嗎？
          </h2>
          {lines.map((line, i) => (
            <p
              key={i}
              className="whitespace-pre-line text-base font-light leading-relaxed text-[var(--color-fg-muted)] md:text-lg"
            >
              {line}
            </p>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
