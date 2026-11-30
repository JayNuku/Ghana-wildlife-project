import { site } from "@/lib/site";
import { ButtonLink, Container } from "./ui";

export function HotlineBanner() {
  return (
    <section aria-label="Report wildlife crime" className="bg-forest-700 text-white">
      <Container className="flex flex-wrap items-center justify-between gap-8 py-20">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="font-serif text-4xl font-medium leading-tight sm:text-[44px]">
            Seen poaching or illegal wildlife trade?
          </h2>
          <p className="text-lg text-on-dark">
            Call the Wildlife Division on {site.hotline}, or report it online. Reports can be made
            anonymously.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/report">Report a wildlife crime</ButtonLink>
          <ButtonLink href="/visit#enquiry" variant="onDark">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
