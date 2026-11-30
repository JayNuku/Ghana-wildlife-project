import Link from "next/link";
import { featuredPark, parks } from "@/lib/parks";
import { getAllNews, formatDate } from "@/lib/news";
import { ParkCard } from "@/components/ParkCard";
import { ButtonLink, Container, Eyebrow, Photo, SectionHeading } from "@/components/ui";
import { VisitSteps } from "@/components/VisitSteps";
import { HotlineBanner } from "@/components/HotlineBanner";

const figures = [
  { value: "13,489 km²", label: "of land under protection" },
  { value: "6.2%", label: "of Ghana’s total land area" },
  { value: "16", label: "wildlife protected areas" },
  { value: "729", label: "bird species recorded in Ghana" },
];

const wildlife = [
  { name: "Elephants", where: "Mole, Bia, Digya" },
  { name: "Hippos", where: "Bui, along the Black Volta" },
  { name: "Primates", where: "Kakum, Bia, Nini-Suhien" },
  { name: "Birds", where: "Kakum, Mole, coastal wetlands" },
];

const mandate = [
  {
    title: "Protected areas",
    body: "Protect and develop Ghana’s permanent estate of parks, reserves and sanctuaries.",
  },
  {
    title: "Community conservation",
    body: "Manage wildlife outside the parks, working with communities through CREMAs.",
  },
  {
    title: "Eco-tourism",
    body: "Open the parks to visitors in ways that fund conservation and benefit local people.",
  },
];

export default function HomePage() {
  const otherParks = parks.filter((p) => p.slug !== featuredPark.slug);
  const news = getAllNews().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-forest-700 text-white">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-[1fr_520px] lg:py-24">
          <div className="flex flex-col gap-7">
            <Eyebrow className="text-gold">Wildlife Division · Forestry Commission</Eyebrow>
            <h1 className="font-serif text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-[64px]">
              Protecting Ghana’s wild places, from the savanna to the rainforest.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-on-dark sm:text-[19px]">
              We manage the national parks, resource reserves and wildlife sanctuaries that keep
              Ghana’s elephants, primates, birds and forests alive. Come and see them for yourself.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/parks">Explore protected areas</ButtonLink>
              <ButtonLink href="/report" variant="onDark">
                Report a wildlife crime
              </ButtonLink>
            </div>
          </div>
          <Photo
            alt="Elephants at a waterhole, Mole National Park"
            tone="dark"
            className="h-[320px] rounded-2xl sm:h-[420px] lg:h-[500px]"
            priority
          />
        </Container>
      </section>

      {/* Key figures */}
      <section aria-label="Key figures" className="bg-white">
        <Container className="flex flex-col gap-6 py-12">
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse gap-1 border-l-[3px] border-forest-700 pl-5">
                <dt className="text-muted">{f.label}</dt>
                <dd className="whitespace-nowrap font-serif text-[42px] font-medium leading-tight text-forest-700">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[13px] text-muted">
            Sources: Wildlife Division (ghanawildlife.org); Ghana’s National Biodiversity Strategy (CBD).
          </p>
        </Container>
      </section>

      {/* Featured park */}
      <section>
        <Container className="grid items-center gap-12 pb-14 pt-24 lg:grid-cols-[640px_1fr] lg:pt-28">
          <Photo
            src={featuredPark.image}
            alt={featuredPark.photoCaption}
            tone="savanna"
            className="h-[300px] rounded-2xl sm:h-[460px]"
          />
          <div className="flex flex-col gap-5">
            <Eyebrow>Featured park · {featuredPark.region}</Eyebrow>
            <h2 className="font-serif text-5xl font-medium text-forest-700">{featuredPark.name}</h2>
            <p className="text-lg leading-relaxed text-muted">{featuredPark.intro.join(" ")}</p>
            <ul className="flex flex-col gap-3">
              {featuredPark.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 font-medium">
                  <span className="size-2.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <div>
              <ButtonLink href={`/parks/${featuredPark.slug}`} variant="outline">
                Plan a trip to Mole
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Other parks */}
      <section>
        <Container className="flex flex-col gap-8 pb-28 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Parks & reserves"
              title="Six more national parks to explore"
              intro="From the hills of the Togo border to the wet evergreen forests of the south-west."
            />
            <ButtonLink href="/parks" variant="outline">
              See all parks
            </ButtonLink>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherParks.map((p) => (
              <ParkCard key={p.slug} park={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* Wildlife */}
      <section id="wildlife" className="scroll-mt-4 bg-white">
        <Container className="flex flex-col gap-10 py-28">
          <SectionHeading
            eyebrow="Wildlife"
            title="What you can see"
            intro="Ghana has recorded 222 mammal species and 729 bird species. These are the ones most visitors come for."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wildlife.map((w) => (
              <div key={w.name} className="flex flex-col gap-3">
                <Photo alt={w.name.toLowerCase()} className="h-[200px] rounded-xl" />
                <h3 className="font-serif text-[26px] font-semibold">{w.name}</h3>
                <p className="text-muted">Where: {w.where}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Plan a visit */}
      <section className="bg-green-100">
        <Container className="flex flex-col gap-10 py-28">
          <SectionHeading
            eyebrow="Visit"
            title="Plan your visit"
            intro="Every park has a visitor office run by Wildlife Division staff and trained guides."
          />
          <VisitSteps />
          <div>
            <ButtonLink href="/visit#enquiry">Send a visit enquiry</ButtonLink>
          </div>
        </Container>
      </section>

      {/* Mandate */}
      <section id="mandate" className="scroll-mt-4">
        <Container className="grid gap-12 py-28 lg:grid-cols-[400px_1fr]">
          <div className="flex flex-col gap-4">
            <Eyebrow>Our mandate</Eyebrow>
            <h2 className="font-serif text-[34px] font-medium leading-tight text-forest-700">
              To conserve wildlife in Ghana, and manage protected areas across every ecological zone.
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {mandate.map((m) => (
              <div key={m.title} className="flex flex-col gap-2.5 border-t-[3px] border-forest-700 pt-5">
                <h3 className="text-xl font-bold">{m.title}</h3>
                <p className="text-muted">{m.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* News */}
      <section className="bg-white">
        <Container className="flex flex-col gap-10 py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="News" title="Latest from the parks" />
            <Link href="/news" className="font-bold text-forest-700 hover:underline">
              All news →
            </Link>
          </div>
          {news.length === 0 ? (
            <p className="text-muted">No news yet.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {news.map((n) => (
                <article key={n.slug} className="group relative flex flex-col gap-2.5">
                  <Photo src={n.image} alt="News photo" className="h-[200px] rounded-xl" />
                  <time dateTime={n.date} className="text-sm text-muted">
                    {formatDate(n.date)}
                  </time>
                  <h3 className="font-serif text-2xl font-semibold leading-snug">
                    <Link href={`/news/${n.slug}`} className="after:absolute after:inset-0 group-hover:underline">
                      {n.title}
                    </Link>
                  </h3>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>

      <HotlineBanner />
    </>
  );
}
