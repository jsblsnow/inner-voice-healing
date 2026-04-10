# Inner Voice Healing Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the 嚮語療癒 Inner Voice Healing brand website — a single-page homepage with blog, using the "Breathing Rhythm" design approach (immersive sections for emotional content, structured cards for informational content).

**Architecture:** Next.js 16 App Router with static generation. All content is hardcoded in TypeScript — no CMS, no backend, no database. Homepage is composed of 9 section components. Blog uses static TS data files. LINE booking links use placeholder URLs.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS 4, Framer Motion 12, Lucide React, TypeScript, Vercel deployment.

**Design Spec:** `docs/superpowers/specs/2026-04-10-inner-voice-healing-website-design.md`

**Reference Repo:** [bonniestudio2021/bonnie-website](https://github.com/bonniestudio2021/bonnie-website) — same stack, similar structure.

---

## File Map

```
inner-voice-healing/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Homepage: composes all section components
│   │   ├── layout.tsx                  # Root layout: fonts, metadata, body wrapper
│   │   ├── globals.css                 # Tailwind v4 import + design tokens + custom styles
│   │   ├── blog/
│   │   │   ├── page.tsx                # Blog list page (paginated)
│   │   │   └── [slug]/
│   │   │       └── page.tsx            # Individual blog post page
│   │   ├── sitemap.ts                  # Dynamic sitemap generation
│   │   ├── robots.ts                   # robots.txt
│   │   └── llms.txt/
│   │       └── route.ts               # Plain text site description for AI crawlers
│   ├── components/
│   │   ├── navbar.tsx                  # Fixed navbar with anchor links + mobile menu
│   │   ├── hero.tsx                    # Full-screen hero with staggered text animation
│   │   ├── pain-points.tsx             # Immersive scroll: "你有過這種時候嗎？"
│   │   ├── what-is.tsx                 # Transition section: what is 空白時間
│   │   ├── programs.tsx                # Three program cards (1hr / half-day / 2-day)
│   │   ├── crystal-journey.tsx         # Crystal dream journey feature section
│   │   ├── brand-story.tsx             # Immersive scroll: brand story
│   │   ├── closing-cta.tsx             # Final CTA with LINE buttons
│   │   ├── footer.tsx                  # Simple footer
│   │   ├── fade-in.tsx                 # Reusable scroll-triggered fade-in wrapper
│   │   └── blog-list.tsx               # Blog card grid (client component)
│   └── lib/
│       ├── animations.ts               # Framer Motion variant definitions
│       └── blog.ts                     # Blog post data + utility functions
├── public/                             # Static assets (empty for now)
├── postcss.config.mjs                  # PostCSS config for Tailwind v4
├── next.config.ts                      # Next.js config
├── tsconfig.json                       # TypeScript config (from create-next-app)
├── package.json
└── .gitignore
```

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`
- Modify: existing `.gitignore` (merge with create-next-app output)

- [ ] **Step 1: Create Next.js project**

```bash
cd /Users/luke
npx create-next-app@latest inner-voice-healing-tmp \
  --typescript --tailwind --eslint --app --src-dir \
  --no-turbopack --no-import-alias
```

Note: We already have `/Users/luke/inner-voice-healing` with git + specs. We scaffold to a temp dir, then move files over.

- [ ] **Step 2: Move scaffold files into existing project**

```bash
cd /Users/luke
# Copy scaffold files (don't overwrite our .gitignore or docs/)
cp inner-voice-healing-tmp/package.json inner-voice-healing/
cp inner-voice-healing-tmp/package-lock.json inner-voice-healing/
cp inner-voice-healing-tmp/tsconfig.json inner-voice-healing/
cp inner-voice-healing-tmp/next.config.ts inner-voice-healing/
cp -r inner-voice-healing-tmp/src inner-voice-healing/
cp -r inner-voice-healing-tmp/public inner-voice-healing/
# Merge .gitignore
cat inner-voice-healing-tmp/.gitignore >> inner-voice-healing/.gitignore
sort -u inner-voice-healing/.gitignore -o inner-voice-healing/.gitignore
# Clean up
rm -rf inner-voice-healing-tmp
```

- [ ] **Step 3: Configure PostCSS for Tailwind v4**

Write `postcss.config.mjs`:

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

- [ ] **Step 4: Install exact dependencies**

```bash
cd /Users/luke/inner-voice-healing
npm install framer-motion@^12 lucide-react@^1
npm install -D @tailwindcss/typography@^0.5
```

- [ ] **Step 5: Clean up scaffold defaults**

Delete scaffold placeholder content. Replace `src/app/page.tsx` with:

```tsx
export default function Home() {
  return (
    <main>
      <h1>嚮語療癒</h1>
    </main>
  );
}
```

Delete `src/app/favicon.ico` if it exists (we have no favicon yet).

- [ ] **Step 6: Verify build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 7: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add -A
git commit -m "feat: scaffold Next.js project with Tailwind 4 + Framer Motion"
```

---

## Task 2: Design System — Layout, Fonts, CSS Tokens

**Files:**
- Create: `src/app/globals.css`, `src/app/layout.tsx`

- [ ] **Step 1: Write globals.css with design tokens**

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme inline {
  --color-bg: #F4F2EA;
  --color-bg-alt: #EBE8DE;
  --color-fg: #3A3D38;
  --color-fg-muted: #6B6E68;
  --color-accent: #97A88B;
  --color-accent-hover: #7F9471;
  --color-accent-soft: rgba(151, 168, 139, 0.12);

  --font-display: var(--font-cormorant), var(--font-noto-serif), Georgia, serif;
  --font-body: var(--font-noto-sans), system-ui, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--color-bg);
  color: var(--color-fg);
  font-family: var(--font-body);
  line-height: 1.8;
}

/* Blog article typography */
.prose h2 {
  border-left: 3px solid var(--color-accent);
  padding-left: 0.75rem;
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Write layout.tsx with fonts and metadata**

```tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Serif_TC, Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const notoSerif = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-noto-serif",
  display: "swap",
});

const notoSans = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "嚮語療癒 Inner Voice Healing｜在很吵的世界裡，保留一段空白",
    template: "%s｜嚮語療癒 Inner Voice Healing",
  },
  description:
    "嚮語療癒提供「空白時間」——不是課程、不是諮詢，只是替自己保留一段安靜的時間。一小時、半日、或兩日，讓生活慢一點。",
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "嚮語療癒 Inner Voice Healing",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-TW"
      className={`${cormorant.variable} ${notoSerif.variable} ${notoSans.variable}`}
    >
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Verify build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds. Fonts load. Body has correct background color and font.

- [ ] **Step 4: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: add design system — color tokens, fonts, layout"
```

---

## Task 3: Animation Utilities

**Files:**
- Create: `src/lib/animations.ts`, `src/components/fade-in.tsx`

- [ ] **Step 1: Write Framer Motion variants**

`src/lib/animations.ts`:

```ts
import type { Variants } from "framer-motion";

// Immersive sections: Hero, Pain Points, Brand Story
export const immersiveContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export const immersiveChild: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

// Hero-specific: slower stagger
export const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.3 },
  },
};

// Structured sections: Programs, Crystal Journey
export const structuredContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

export const structuredChild: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};
```

- [ ] **Step 2: Write FadeIn wrapper component**

`src/components/fade-in.tsx`:

```tsx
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
```

- [ ] **Step 3: Verify build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds.

- [ ] **Step 4: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add src/lib/animations.ts src/components/fade-in.tsx
git commit -m "feat: add Framer Motion animation variants and FadeIn wrapper"
```

---

## Task 4: Navbar

**Files:**
- Create: `src/components/navbar.tsx`

- [ ] **Step 1: Write Navbar component**

`src/components/navbar.tsx`:

```tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "空白時間", href: "#programs" },
  { label: "品牌故事", href: "#story" },
  { label: "預約", href: "#booking" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[var(--color-bg)]/95 backdrop-blur-md border-b border-[var(--color-accent-soft)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-[family-name:var(--font-display)] text-lg tracking-wide"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          嚮語療癒
        </a>

        {/* Desktop */}
        <ul className="hidden gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-light text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "關閉選單" : "開啟選單"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 z-50 flex h-dvh w-64 flex-col bg-[var(--color-bg)] px-8 pt-20"
            >
              <button
                className="absolute top-5 right-6"
                onClick={() => setOpen(false)}
                aria-label="關閉選單"
              >
                <X size={24} />
              </button>
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="border-b border-[var(--color-accent-soft)] py-4 text-base font-light"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add src/components/navbar.tsx
git commit -m "feat: add Navbar with anchor links and mobile menu"
```

---

## Task 5: Hero Section

**Files:**
- Create: `src/components/hero.tsx`

- [ ] **Step 1: Write Hero component**

`src/components/hero.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { heroContainer, immersiveChild } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="max-w-xl"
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
        className="absolute bottom-12"
      >
        <ChevronDown
          size={24}
          className="animate-bounce text-[var(--color-fg-muted)] opacity-40"
        />
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add src/components/hero.tsx
git commit -m "feat: add Hero section with staggered text animation"
```

---

## Task 6: Pain Points Section

**Files:**
- Create: `src/components/pain-points.tsx`

- [ ] **Step 1: Write Pain Points component**

`src/components/pain-points.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add src/components/pain-points.tsx
git commit -m "feat: add Pain Points immersive scroll section"
```

---

## Task 7: What Is Section

**Files:**
- Create: `src/components/what-is.tsx`

- [ ] **Step 1: Write What Is component**

`src/components/what-is.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify build and commit**

```bash
cd /Users/luke/inner-voice-healing
npm run build
git add src/components/what-is.tsx
git commit -m "feat: add What Is transition section"
```

---

## Task 8: Programs Section (Three Cards)

**Files:**
- Create: `src/components/programs.tsx`

- [ ] **Step 1: Write Programs component**

`src/components/programs.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";
import { structuredContainer, structuredChild } from "@/lib/animations";

const addons = ["頌缽放鬆", "芳療放鬆", "靈氣流動", "自然白噪音", "完全安靜"];

const programs = [
  {
    title: "一小時",
    subtitle: "空白時間",
    suited: ["想暫停一下", "想離開手機", "腦袋一直轉"],
    description:
      "你可以躺著或坐著，我們一起安靜待著。我會在旁邊，慢慢平衡能量與脈輪。讓大腦按下空白鍵。",
    hasAddons: true,
  },
  {
    title: "半日",
    subtitle: "空白時間",
    suited: ["想抽離生活幾個小時", "最近有點累", "想慢下來"],
    description: "幾個小時的安靜空間，一些簡單療癒，很多留白。沒有緊湊安排。",
    hasAddons: false,
  },
  {
    title: "兩日",
    subtitle: "空白時間",
    suited: ["想真正離開原本節奏", "想重新整理自己"],
    description: "兩天的時間，慢慢抽離生活速度。有療癒，也有很多空白。",
    hasAddons: false,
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
              className="rounded-2xl border border-[var(--color-accent-soft)] bg-[var(--color-bg)] p-8 transition-shadow hover:shadow-lg"
            >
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build and commit**

```bash
cd /Users/luke/inner-voice-healing
npm run build
git add src/components/programs.tsx
git commit -m "feat: add Programs section with three service cards"
```

---

## Task 9: Crystal Journey Section

**Files:**
- Create: `src/components/crystal-journey.tsx`

- [ ] **Step 1: Write Crystal Journey component**

`src/components/crystal-journey.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";
import { FadeIn } from "./fade-in";
import { structuredContainer, structuredChild } from "@/lib/animations";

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

          <motion.div variants={structuredChild}>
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build and commit**

```bash
cd /Users/luke/inner-voice-healing
npm run build
git add src/components/crystal-journey.tsx
git commit -m "feat: add Crystal Journey section"
```

---

## Task 10: Brand Story Section

**Files:**
- Create: `src/components/brand-story.tsx`

- [ ] **Step 1: Write Brand Story component**

`src/components/brand-story.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify build and commit**

```bash
cd /Users/luke/inner-voice-healing
npm run build
git add src/components/brand-story.tsx
git commit -m "feat: add Brand Story immersive scroll section"
```

---

## Task 11: Closing CTA

**Files:**
- Create: `src/components/closing-cta.tsx`

- [ ] **Step 1: Write Closing CTA component**

`src/components/closing-cta.tsx`:

```tsx
"use client";

import { FadeIn } from "./fade-in";

export function ClosingCta() {
  return (
    <section id="booking" className="px-6 py-24 text-center md:py-32">
      <div className="mx-auto max-w-xl">
        <FadeIn>
          <p className="font-[family-name:var(--font-display)] text-2xl leading-relaxed md:text-3xl">
            在很吵的世界裡
            <br />
            保留一段空白。
          </p>
          <p className="mt-8 text-base font-light text-[var(--color-fg-muted)]">
            準備好為自己保留一段空白嗎？
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#"
              className="inline-block rounded-full bg-[var(--color-accent)] px-8 py-3 text-sm text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              預約現在
            </a>
            <a
              href="#"
              className="inline-block rounded-full border border-[var(--color-accent)] px-8 py-3 text-sm text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)] hover:text-white"
            >
              LINE 聯絡
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify build and commit**

```bash
cd /Users/luke/inner-voice-healing
npm run build
git add src/components/closing-cta.tsx
git commit -m "feat: add Closing CTA section with LINE buttons"
```

---

## Task 12: Footer

**Files:**
- Create: `src/components/footer.tsx`

- [ ] **Step 1: Write Footer component**

`src/components/footer.tsx`:

```tsx
export function Footer() {
  return (
    <footer className="bg-[var(--color-fg)] px-6 py-10 text-center text-sm text-[var(--color-bg)]">
      <p className="font-light opacity-80">
        © 2026 嚮語療癒 Inner Voice Healing
      </p>
      <div className="mt-3 flex justify-center gap-4 text-xs opacity-60">
        <a href="/blog" className="transition-opacity hover:opacity-100">
          部落格
        </a>
        <span>·</span>
        <a href="#" className="transition-opacity hover:opacity-100">
          LINE
        </a>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify build and commit**

```bash
cd /Users/luke/inner-voice-healing
npm run build
git add src/components/footer.tsx
git commit -m "feat: add Footer component"
```

---

## Task 13: Assemble Homepage

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Compose all sections in page.tsx**

`src/app/page.tsx`:

```tsx
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PainPoints } from "@/components/pain-points";
import { WhatIs } from "@/components/what-is";
import { Programs } from "@/components/programs";
import { CrystalJourney } from "@/components/crystal-journey";
import { BrandStory } from "@/components/brand-story";
import { ClosingCta } from "@/components/closing-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PainPoints />
        <WhatIs />
        <Programs />
        <CrystalJourney />
        <BrandStory />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Run dev server and visually verify**

```bash
cd /Users/luke/inner-voice-healing
npm run dev
```

Open `http://localhost:3000` in browser. Verify:
- Navbar shows and becomes solid on scroll
- Hero text animates in with stagger
- All sections render with correct colors and fonts
- Scroll animations trigger on each section
- Mobile menu works
- CTA buttons are visible

- [ ] **Step 3: Run production build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 4: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add src/app/page.tsx
git commit -m "feat: assemble homepage with all sections"
```

---

## Task 14: Blog Infrastructure

**Files:**
- Create: `src/lib/blog.ts`, `src/components/blog-list.tsx`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`

- [ ] **Step 1: Write blog data types and utilities**

`src/lib/blog.ts`:

```ts
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  content: string;
}

// Blog posts will be added here over time
const posts: BlogPost[] = [];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return posts.map((p) => p.slug);
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  posts.forEach((p) => p.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

const POSTS_PER_PAGE = 9;

export function getPaginatedPosts(page: number) {
  const all = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE));
  const start = (page - 1) * POSTS_PER_PAGE;
  return {
    posts: all.slice(start, start + POSTS_PER_PAGE),
    totalPages,
    currentPage: page,
  };
}
```

- [ ] **Step 2: Write BlogList client component**

`src/components/blog-list.tsx`:

```tsx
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
```

- [ ] **Step 3: Write blog list page**

`src/app/blog/page.tsx`:

```tsx
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BlogList } from "@/components/blog-list";
import { getPaginatedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "嚮語日誌",
  description: "關於安靜、空白、與回到自己的文字。",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const { posts, totalPages, currentPage } = getPaginatedPosts(page);

  return (
    <>
      <Navbar />
      <main className="flex-1 px-6 pt-28 pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-16 text-center">
            <h1 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl">
              嚮語日誌
            </h1>
            <p className="mt-4 text-sm font-light text-[var(--color-fg-muted)]">
              關於安靜、空白、與回到自己的文字。
            </p>
          </div>
          <BlogList
            posts={posts}
            totalPages={totalPages}
            currentPage={currentPage}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 4: Write individual blog post page**

`src/app/blog/[slug]/page.tsx`:

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getPostBySlug, getAllSlugs } from "@/lib/blog";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1 px-6 pt-28 pb-20">
        <article className="mx-auto max-w-[680px]">
          <header className="mb-12 text-center">
            <div className="flex justify-center gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-snug md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-[var(--color-fg-muted)]">
              {post.date}
            </p>
          </header>

          <div
            className="prose prose-lg mx-auto max-w-none leading-[1.9] [&>p]:text-[var(--color-fg)] [&>p]:font-light"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-16 border-t border-[var(--color-accent-soft)] pt-8 text-center">
            <a
              href="/blog"
              className="text-sm text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
            >
              ← 回到嚮語日誌
            </a>
          </div>
        </article>

        {/* JSON-LD Article structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description: post.excerpt,
              datePublished: post.date,
              author: {
                "@type": "Organization",
                name: "嚮語療癒 Inner Voice Healing",
              },
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 5: Verify build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds. `/blog` route renders the empty state message.

- [ ] **Step 6: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add src/lib/blog.ts src/components/blog-list.tsx src/app/blog/
git commit -m "feat: add blog infrastructure — list page, article page, data utilities"
```

---

## Task 15: SEO — Sitemap, Robots, llms.txt

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms.txt/route.ts`

- [ ] **Step 1: Write sitemap.ts**

`src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/blog";

export const dynamic = "force-static";

const BASE_URL = "https://inner-voice-healing.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const blogPages: MetadataRoute.Sitemap = getAllSlugs().map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
```

- [ ] **Step 2: Write robots.ts**

`src/app/robots.ts`:

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://inner-voice-healing.vercel.app/sitemap.xml",
  };
}
```

- [ ] **Step 3: Write llms.txt route**

`src/app/llms.txt/route.ts`:

```ts
export const dynamic = "force-static";

export function GET() {
  const content = `# 嚮語療癒 Inner Voice Healing

> 在很吵的世界裡，保留一段空白。

## 這是什麼

嚮語療癒提供「空白時間」——不是課程、不是諮詢，也不是一定要療癒什麼。
只是替自己保留一段安靜的時間。

## 服務

### 空白時間｜一小時
適合想暫停一下、想離開手機、腦袋一直轉的人。
可以躺著或坐著，一起安靜待著。平衡能量與脈輪。
加值選項：頌缽放鬆、芳療放鬆、靈氣流動、自然白噪音、完全安靜。

### 空白時間｜半日
適合想抽離生活幾個小時、最近有點累、想慢下來的人。
幾個小時的安靜空間，一些簡單療癒，很多留白。

### 空白時間｜兩日
適合想真正離開原本節奏、想重新整理自己的人。
兩天的時間，慢慢抽離生活速度。有療癒，也有很多空白。

### 水晶夢境旅程
在更深的寧靜裡，用水晶的能量引導內在視野。
讓潛意識的聲音浮現，用夢境的語言對話。
過程：靜坐冥想、水晶能量引導、內在視覺旅程、記錄與整理夢境訊息。

## 聯絡方式

透過 LINE 預約。

## 品牌理念

嚮語療癒是一個讓人暫停的地方。
不是為了逃離生活，而是讓你回到生活之前，先回到自己。

© 2026 嚮語療癒 Inner Voice Healing
`;

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
```

- [ ] **Step 4: Verify build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds. Sitemap, robots.txt, and llms.txt routes are generated.

- [ ] **Step 5: Commit**

```bash
cd /Users/luke/inner-voice-healing
git add src/app/sitemap.ts src/app/robots.ts src/app/llms.txt/
git commit -m "feat: add SEO — sitemap, robots.txt, llms.txt"
```

---

## Task 16: Final Verification & Deploy Prep

**Files:**
- No new files

- [ ] **Step 1: Full production build**

```bash
cd /Users/luke/inner-voice-healing
npm run build
```

Expected: Build succeeds with zero errors and zero warnings.

- [ ] **Step 2: Start production server and verify all routes**

```bash
cd /Users/luke/inner-voice-healing
npm start
```

Verify in browser:
- `http://localhost:3000` — Homepage loads, all sections render, animations work, mobile menu works
- `http://localhost:3000/blog` — Blog page shows empty state
- `http://localhost:3000/sitemap.xml` — Sitemap renders
- `http://localhost:3000/robots.txt` — Robots file renders
- `http://localhost:3000/llms.txt` — Plain text renders

- [ ] **Step 3: Commit any final adjustments**

```bash
cd /Users/luke/inner-voice-healing
git add -A
git status
# Only commit if there are changes
git commit -m "chore: final adjustments before deploy"
```

- [ ] **Step 4: Deploy to Vercel (optional — when user is ready)**

```bash
cd /Users/luke/inner-voice-healing
npx vercel --yes
```

Or connect the git repo to Vercel dashboard for automatic deploys.
