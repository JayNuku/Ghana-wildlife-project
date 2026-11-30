import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * News posts are Markdown files in /content/news.
 * The file name (without .md) becomes the URL: /news/<file-name>.
 * Front matter: title, date (YYYY-MM-DD), summary, optional image.
 */
export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  image?: string;
  html: string;
};

const NEWS_DIR = path.join(process.cwd(), "content", "news");

function readPost(file: string): NewsPost {
  const raw = fs.readFileSync(path.join(NEWS_DIR, file), "utf-8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title ?? "Untitled"),
    date: String(data.date ?? ""),
    summary: String(data.summary ?? ""),
    image: data.image ? String(data.image) : undefined,
    html: marked.parse(content, { async: false }),
  };
}

export function getAllNews(): NewsPost[] {
  if (!fs.existsSync(NEWS_DIR)) return [];
  return fs
    .readdirSync(NEWS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readPost)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getNews(slug: string): NewsPost | undefined {
  return getAllNews().find((p) => p.slug === slug);
}

export function formatDate(date: string) {
  const d = new Date(date + "T00:00:00Z");
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
