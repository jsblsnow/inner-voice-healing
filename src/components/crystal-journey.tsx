"use client";

import { motion } from "framer-motion";
import { FadeIn } from "./fade-in";
import { structuredContainer, structuredChild } from "@/lib/animations";
import { ImagePlaceholder } from "./image-placeholder";

const steps = [
  "靜坐冥想",
  "水晶能量引導",
  "內在視覺旅程",
  "記錄與整理夢境訊息",
];

export function CrystalJourney() {
  return (
    <section className="bg-[var(--color-bg-alt)] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        {/* Immersive intro */}
        <FadeIn className="mb-16 text-center">
          <p className="text-base font-light leading-relaxed text-[var(--color-fg-muted)] md:text-lg">
            在安靜裡
            <br />
            有些人會開始看見內在的畫面。
          </p>
          <p className="mt-4 text-base font-light leading-relaxed text-[var(--color-fg-muted)] md:text-lg">
            有些答案
            <br />
            不是透過思考出現
            <br />
            而是像夢一樣浮現。
          </p>
        </FadeIn>

        {/* Structured content */}
        <motion.div
          variants={structuredContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-12 md:grid-cols-2 md:items-start"
        >
          <motion.div variants={structuredChild}>
            <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl">
              水晶夢境旅程
            </h2>
            <p className="mt-6 text-sm font-light leading-relaxed text-[var(--color-fg-muted)]">
              在更深的寧靜裡，用水晶的能量引導內在視野。
              讓潛意識的聲音浮現，用夢境的語言對話。
            </p>
            <div className="mt-6">
              <p className="text-xs font-light uppercase tracking-wider text-[var(--color-fg-muted)]">
                適合
              </p>
              <ul className="mt-2 space-y-1 text-sm font-light">
                <li>想與內在深層連結</li>
                <li>探索潛意識的聲音</li>
                <li>用夢境找到答案</li>
              </ul>
            </div>
          </motion.div>

          <motion.div variants={structuredChild} className="space-y-8">
            <ImagePlaceholder
              label="水晶 / 冥想空間"
              aspect="square"
            />
            <div>
              <p className="text-xs font-light uppercase tracking-wider text-[var(--color-fg-muted)]">
                過程
              </p>
              <ol className="mt-4 space-y-4">
                {steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-accent)] text-xs text-[var(--color-accent)]">
                      {i + 1}
                    </span>
                    <span className="pt-1 text-sm font-light">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
