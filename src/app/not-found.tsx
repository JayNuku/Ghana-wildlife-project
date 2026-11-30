import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-6 py-24">
      <p className="text-sm font-bold uppercase tracking-[0.08em] text-amber-text">Page not found</p>
      <h1 className="font-serif text-5xl font-medium text-forest-700">
        This trail doesn’t lead anywhere.
      </h1>
      <p className="text-lg text-muted">The page you’re looking for has moved or doesn’t exist.</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/parks" variant="outline">
          Explore the parks
        </ButtonLink>
      </div>
    </Container>
  );
}
