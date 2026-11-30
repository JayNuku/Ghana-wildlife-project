import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllNews, getNews } from "@/lib/news";
import { Container, Photo } from "@/components/ui";

export function generateStaticParams() {
  const posts = getAllNews();
  // Cache Components needs at least one sample param at build time.
  return posts.length > 0 ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getNews(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function NewsPostPage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = getNews(slug);
  if (!post) notFound();

  return (
    <article>
      <Container className="flex max-w-[800px] flex-col gap-6 py-16 lg:py-24">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/news" className="hover:text-forest-700 hover:underline">
            News
          </Link>{" "}
          / <span aria-current="page">{post.title}</span>
        </nav>
        <time dateTime={post.date} className="font-bold text-amber-text">
          {formatDate(post.date)}
        </time>
        <h1 className="font-serif text-4xl font-medium leading-tight text-forest-700 sm:text-5xl">
          {post.title}
        </h1>
        <p className="text-xl leading-relaxed text-muted">{post.summary}</p>
        {post.image && (
          <Photo src={post.image} alt={post.title} className="h-[260px] rounded-2xl sm:h-[420px]" />
        )}
        {/* Content comes from the Division's own Markdown files in /content/news */}
        <div className="prose-article" dangerouslySetInnerHTML={{ __html: post.html }} />
        <Link href="/news" className="font-bold text-forest-700 hover:underline">
          ← Back to all news
        </Link>
      </Container>
    </article>
  );
}
