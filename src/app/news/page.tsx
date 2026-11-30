import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllNews } from "@/lib/news";
import { Container, Photo, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "News",
  description: "News and updates from Ghana’s national parks and the Wildlife Division.",
};

export default function NewsPage() {
  const posts = getAllNews();
  return (
    <Container className="flex flex-col gap-12 py-16 lg:py-24">
      <SectionHeading as="h1" eyebrow="News" title="Latest from the parks" />
      {posts.length === 0 ? (
        <p className="text-muted">No news yet. Check back soon.</p>
      ) : (
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <article className="group relative flex flex-col gap-3">
                <Photo src={p.image} alt="News photo" className="h-[220px] rounded-xl" />
                <time dateTime={p.date} className="text-sm text-muted">
                  {formatDate(p.date)}
                </time>
                <h2 className="font-serif text-2xl font-semibold leading-snug">
                  <Link href={`/news/${p.slug}`} className="after:absolute after:inset-0 group-hover:underline">
                    {p.title}
                  </Link>
                </h2>
                <p className="text-muted">{p.summary}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
