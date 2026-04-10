"use client";

import { motion } from "framer-motion";
import { ChevronDown, ImageIcon } from "lucide-react";
import { heroContainer, immersiveChild } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Background image placeholder */}
      <div className="absolute inset-0 flex items-center justify-center border-b border-dashed border-[var(--color-accent)]/10 bg-[var(--color-accent-soft)]">
        <div className="text-center opacity-20">
          <ImageIcon size={48} className="mx-auto text-[var(--color-accent)]" />
          <p className="mt-2 text-xs text-[var(--color-fg-muted)]">
            Hero 背景圖片待補
          </p>
        </div>
      </div>
      {/* Content overlay */}
      <div className="absolute inset-0 bg-[var(--color-bg)]/85" />

      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-xl"
      >
        <motion.h1
          variants={immersiveChild}
          className="font-[family-name:var(--font-display)] text-4xl leading-snug tracking-wide md:text-5xl"
        >
          世界很吵
        </motion.h1>
        <motion.h1
          variants={immersiveChild}
          className="mt-2 font-[family-name:var(--font-display)] text-4xl leading-snug tracking-wide md:text-5xl"
        >
          但你可以安靜
        </motion.h1>
        <motion.p
          variants={immersiveChild}
          className="mt-8 text-lg font-light text-[var(--color-fg-muted)]"
        >
          城市很快，讓我們慢一點
        </motion.p>
        <motion.p
          variants={immersiveChild}
          className="mt-6 text-sm font-light text-[var(--color-fg-muted)]"
        >
          不用說話 · 不用急著得到答案 · 只是先停下來
        </motion.p>
        <motion.div variants={immersiveChild} className="mt-12">
          <a
            href="#programs"
            className="inline-block rounded-full bg-[var(--color-accent)] px-8 py-3 text-sm text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            了解空白時間
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 z-10"
      >
        <ChevronDown
          size={24}
          className="animate-bounce text-[var(--color-fg-muted)] opacity-40"
        />
      </motion.div>
    </section>
  );
}
