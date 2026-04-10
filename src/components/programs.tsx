"use client";

import { motion } from "framer-motion";
import { structuredContainer, structuredChild } from "@/lib/animations";
import { ImagePlaceholder } from "./image-placeholder";

const addons = ["頌缽放鬆", "芳療放鬆", "靈氣流動", "自然白噪音", "完全安靜"];

const programs = [
  {
    title: "一小時",
    subtitle: "空白時間",
    suited: ["想暫停一下", "想離開手機", "腦袋一直轉"],
    description:
      "你可以躺著或坐著，我們一起安靜待著。我會在旁邊，慢慢平衡能量與脈輪。讓大腦按下空白鍵。",
    hasAddons: true,
    image: "療癒空間 / 安靜角落",
  },
  {
    title: "半日",
    subtitle: "空白時間",
    suited: ["想抽離生活幾個小時", "最近有點累", "想慢下來"],
    description: "幾個小時的安靜空間，一些簡單療癒，很多留白。沒有緊湊安排。",
    hasAddons: false,
    image: "半日療癒空間",
  },
  {
    title: "兩日",
    subtitle: "空白時間",
    suited: ["想真正離開原本節奏", "想重新整理自己"],
    description: "兩天的時間，慢慢抽離生活速度。有療癒，也有很多空白。",
    hasAddons: false,
    image: "兩日旅程環境",
  },
];

export function Programs() {
  return (
    <section id="programs" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-16 text-center font-[family-name:var(--font-display)] text-2xl md:text-3xl">
          三種空白時間
        </h2>

        <motion.div
          variants={structuredContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 md:grid-cols-3"
        >
          {programs.map((p) => (
            <motion.div
              key={p.title}
              variants={structuredChild}
              className="overflow-hidden rounded-2xl border border-[var(--color-accent-soft)] bg-[var(--color-bg)] transition-shadow hover:shadow-lg"
            >
              <ImagePlaceholder
                label={p.image}
                aspect="video"
                className="rounded-none border-0"
              />
              <div className="p-8">
              <div className="mb-6 h-[3px] w-12 rounded-full bg-[var(--color-accent)]" />
              <p className="text-sm font-light text-[var(--color-fg-muted)]">
                {p.subtitle}
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl">
                {p.title}
              </h3>

              <div className="mt-6">
                <p className="text-xs font-light uppercase tracking-wider text-[var(--color-fg-muted)]">
                  適合
                </p>
                <ul className="mt-2 space-y-1">
                  {p.suited.map((s) => (
                    <li key={s} className="text-sm font-light">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 text-sm font-light leading-relaxed text-[var(--color-fg-muted)]">
                {p.description}
              </p>

              {p.hasAddons && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {addons.map((a) => (
                    <span
                      key={a}
                      className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
