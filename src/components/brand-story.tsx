"use client";

import { FadeIn } from "./fade-in";

const lines = [
  "有時候，\n人不是需要答案。",
  "只是需要一段時間，\n安靜一下。",
  "生活總是往前走得很快。\n訊息很多、事情很多、決定很多。",
  "我們很少有機會\n真的停下來。",
  "有些人會去咖啡廳。\n有些人會去旅行。\n有些人會找朋友聊天。",
  "但有時候，\n其實只是想找一個地方坐著。",
  "不用說話。\n不用解釋發生了什麼。\n不用努力讓自己變好。",
  "只是安靜一下。",
];

const highlight = "嚮語療癒，就是為了這樣的時刻而存在。";

const closing = [
  "在這裡，你可以選擇一段空白時間。",
  "一小時、半日、或兩天。",
  "我們不急著找答案。\n只是一起讓生活慢一點。",
  "有些人只是休息了一下。\n有些人重新聽見自己。",
  "而有些人，\n會在安靜裡，看見新的方向。",
  "嚮語療癒\n是一個讓人暫停的地方。",
  "不是為了逃離生活，\n而是讓你回到生活之前，\n先回到自己。",
];

export function BrandStory() {
  return (
    <section id="story" className="px-6 py-[150px]">
      <div className="mx-auto max-w-[600px] text-center">
        <FadeIn className="space-y-16 md:space-y-20">
          {lines.map((line, i) => (
            <p
              key={i}
              className="whitespace-pre-line text-base font-light leading-relaxed text-[var(--color-fg-muted)] md:text-lg"
            >
              {line}
            </p>
          ))}

          <p className="whitespace-pre-line font-[family-name:var(--font-display)] text-2xl leading-relaxed md:text-3xl">
            {highlight}
          </p>

          {closing.map((line, i) => (
            <p
              key={`c-${i}`}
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
