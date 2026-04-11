import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  content: string;
  schema?: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content/blog");

function loadPosts(): BlogPost[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const { data, content } = matter(raw);

    // Strip leading h1 since the page already renders the title from frontmatter
    const stripped = content.replace(/^\s*#\s+.*$/m, "").trimStart();

    return {
      slug: data.slug || file.replace(/\.md$/, ""),
      title: data.title || "",
      date: String(data.date || ""),
      tags: data.keywords || data.tags || [],
      excerpt: data.description || "",
      content: marked.parse(stripped, { async: false }) as string,
      schema: data.schema || undefined,
    };
  });
}

let _cache: BlogPost[] | null = null;

function getPosts(): BlogPost[] {
  if (!_cache) {
    _cache = loadPosts().sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }
  return _cache;
}

export function getAllPosts(): BlogPost[] {
  return getPosts();
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return getPosts().map((p) => p.slug);
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  getPosts().forEach((p) => p.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

const POSTS_PER_PAGE = 24;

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
