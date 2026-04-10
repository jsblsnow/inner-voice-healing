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
