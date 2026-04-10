"use client";

import { motion } from "framer-motion";
import { structuredContainer, structuredChild } from "@/lib/animations";
import type { BlogPost } from "@/lib/blog";

interface BlogListProps {
  posts: BlogPost[];
  totalPages: number;
  currentPage: number;
}

export function BlogList({ posts, totalPages, currentPage }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-[var(--color-fg-muted)]">
          文章準備中，敬請期待。
        </p>
      </div>
    );
  }

  return (
    <>
      <motion.div
        variants={structuredContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-6 md:grid-cols-2"
      >
        {posts.map((post) => (
          <motion.a
            key={post.slug}
            href={`/blog/${post.slug}`}
            variants={structuredChild}
            className="block rounded-2xl border border-[var(--color-accent-soft)] p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--color-accent-soft)] px-2 py-0.5 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl">
              {post.title}
            </h3>
            <p className="mt-2 text-sm font-light text-[var(--color-fg-muted)]">
              {post.excerpt}
            </p>
            <p className="mt-4 text-xs text-[var(--color-fg-muted)]">
              {post.date}
            </p>
          </motion.a>
        ))}
      </motion.div>

      {totalPages > 1 && (
        <div className="mt-12 flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`/blog?page=${p}`}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm ${
                p === currentPage
                  ? "bg-[var(--color-accent)] text-white"
                  : "text-[var(--color-fg-muted)] hover:bg-[var(--color-accent-soft)]"
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
