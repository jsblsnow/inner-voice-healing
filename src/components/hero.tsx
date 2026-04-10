"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { heroContainer, immersiveChild } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Floating orbs background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <motion.div
          animate={{ x: [0, 60, -40, 0], y: [0, -40, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -right-20 h-[420px] w-[420px] rounded-full bg-[#97A88B] opacity-50 blur-[90px] md:h-[560px] md:w-[560px]"
        />
        <motion.div
          animate={{ x: [0, -50, 40, 0], y: [0, 50, -30, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-24 -left-24 h-[380px] w-[380px] rounded-full bg-[#7A9268] opacity-45 blur-[85px] md:h-[500px] md:w-[500px]"
        />
        <motion.div
          animate={{ x: [0, 35, -35, 0], y: [0, -50, 25, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[55%] h-[260px] w-[260px] rounded-full bg-[#B8C9A2] opacity-40 blur-[70px] md:h-[340px] md:w-[340px]"
        />
      </div>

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
