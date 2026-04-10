"use client";

import { motion } from "framer-motion";
import { immersiveChild } from "@/lib/animations";
import { ImageIcon } from "lucide-react";

interface ImageBreakProps {
  label?: string;
}

export function ImageBreak({ label = "全幅圖片待補" }: ImageBreakProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={immersiveChild}
      className="w-full"
    >
      <div className="flex h-[300px] items-center justify-center border-y border-dashed border-[var(--color-accent)]/20 bg-[var(--color-accent-soft)] md:h-[400px]">
        <div className="text-center">
          <ImageIcon
            size={36}
            className="mx-auto text-[var(--color-accent)] opacity-30"
          />
          <p className="mt-3 text-xs text-[var(--color-fg-muted)] opacity-40">
            {label}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
