import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPark, landscapeLabel, parks } from "@/lib/parks";
import { site } from "@/lib/site";
import { ButtonLink, Container, Eyebrow, Photo } from "@/components/ui";
import { ParkCard } from "@/components/ParkCard";

export function generateStaticParams() {
  return parks.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/parks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const park = getPark(slug);
  if (!park) return {};
  return { title: park.name, description: park.summary };
}

export default async function ParkPage({ params }: PageProps<"/parks/[slug]">) {
  const { slug } = await params;
  const park = getPark(slug);
  if (!park) notFound();

  const related = parks
    .filter((p) => p.landscape === park.landscape && p.slug !== park.slug)
    .slice(0, 3);

  return (
    <>
      <section className="bg-forest-700 text-white">
        <Container className="grid items-center gap-10 py-14 lg:grid-cols-[1fr_520px] lg:py-20">
          <div className="flex flex-col gap-5">
            <nav aria-label="Breadcrumb" className="text-sm text-on-dark">
              <Link href="/parks" className="hover:text-white hover:underline">
                Parks &amp; reserves
              </Link>{" "}
              / <span aria-current="page">{park.name}</span>
            </nav>
            <Eyebrow className="text-gold">
              {park.region} · {landscapeLabel[park.landscape]}
            </Eyebrow>
            <h1 className="font-serif text-5xl font-medium leading-tight sm:text-6xl">{park.name}</h1>
            <p className="text-lg leading-relaxed text-on-dark">{park.summary}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`/visit?park=${park.slug}#enquiry`}>Plan a visit</ButtonLink>
              <ButtonLink href={`/report?park=${park.slug}`} variant="onDark">
                Report a problem here
              </ButtonLink>
            </div>
          </div>
          <Photo
            src={park.image}
            alt={park.photoCaption}
            tone="dark"
            className="h-[300px] rounded-2xl sm:h-[400px]"
            priority
          />
        </Container>
      </section>

      <Container className="grid gap-12 py-20 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-10">
          <section className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-medium text-forest-700">About the park</h2>
            {park.intro.map((para) => (
              <p key={para} className="text-lg leading-relaxed">
                {para}
              </p>
            ))}
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-medium text-forest-700">Highlights</h2>
            <ul className="flex flex-col gap-3">
              {park.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-lg">
                  <span className="size-2.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-serif text-3xl font-medium text-forest-700">Wildlife to look for</h2>
            <ul className="flex flex-wrap gap-2">
              {park.wildlife.map((w) => (
                <li key={w} className="rounded-full bg-green-100 px-4 py-2 font-medium text-forest-700">
                  {w}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="flex h-fit flex-col gap-6 rounded-2xl border border-border-subtle bg-white p-8">
          <h2 className="text-xl font-bold">Visitor information</h2>
          <dl className="flex flex-col gap-4">
            <div>
              <dt className="text-sm font-bold uppercase tracking-wide text-amber-text">Activities</dt>
              <dd>{park.activities.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-wide text-amber-text">Entry fees</dt>
              <dd>
                Citizens {site.fees.citizen} · Residents {site.fees.resident} · International{" "}
                {site.fees.international}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-wide text-amber-text">Opening hours</dt>
              <dd>{site.hours}</dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-wide text-amber-text">Getting there</dt>
              <dd>{park.gettingThere}</dd>
            </div>
          </dl>
          <p className="rounded-lg bg-green-100 p-4 text-sm">
            Fees and opening arrangements can change. Confirm with the park office before you travel.
          </p>
          <ButtonLink href={`/visit?park=${park.slug}#enquiry`}>Send a visit enquiry</ButtonLink>
        </aside>
      </Container>

      {related.length > 0 && (
        <section className="bg-white">
          <Container className="flex flex-col gap-8 py-20">
            <h2 className="font-serif text-3xl font-medium text-forest-700">
              More {landscapeLabel[park.landscape].toLowerCase()} parks
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ParkCard key={p.slug} park={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
