"use client";

import { FadeIn } from "./fade-in";

export function WhatIs() {
  return (
    <section className="bg-[var(--color-bg-alt)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-[600px] text-center">
        <FadeIn>
          <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl">
            空白時間是什麼
          </h2>
          <p className="mt-8 text-base font-light leading-relaxed text-[var(--color-fg-muted)] md:text-lg">
            不是課程 · 不是諮詢
            <br />
            也不是一定要療癒什麼。
          </p>
          <p className="mt-4 text-base font-light leading-relaxed md:text-lg">
            只是替自己保留一段時間。
          </p>
          <p className="mt-8 text-sm font-light text-[var(--color-fg-muted)]">
            在這段時間裡：
          </p>
          <p className="mt-2 text-sm font-light text-[var(--color-fg-muted)]">
            不用說話 · 不用解釋 · 不用表現得很好
          </p>
          <p className="mt-6 text-base font-light leading-relaxed md:text-lg">
            只是讓自己慢慢回來。
          </p>
          <p className="mt-4 text-sm font-light text-[var(--color-fg-muted)]">
            有時候答案不是想出來的
            <br />
            而是在安靜裡浮現。
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
