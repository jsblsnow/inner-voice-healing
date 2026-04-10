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

        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: post.schema
              ? post.schema
              : JSON.stringify({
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
