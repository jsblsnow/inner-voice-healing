"use client";

import { motion, type Variants } from "framer-motion";
import { immersiveContainer, immersiveChild } from "@/lib/animations";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  variants?: { container: Variants; child: Variants };
}

export function FadeIn({
  children,
  className,
  variants,
}: FadeInProps) {
  const container = variants?.container ?? immersiveContainer;
  const child = variants?.child ?? immersiveChild;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={className}
    >
      {Array.isArray(children) ? (
        children.map((c, i) => (
          <motion.div key={i} variants={child}>
            {c}
          </motion.div>
        ))
      ) : (
        <motion.div variants={child}>{children}</motion.div>
      )}
    </motion.div>
  );
}
