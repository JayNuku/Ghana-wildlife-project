import Link from "next/link";
import { nav, site } from "@/lib/site";
import { ButtonLink, Container } from "./ui";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header>
      <div className="bg-forest-900 py-2.5 text-[13px]">
        <Container className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-on-dark">A division of the {site.parent}</span>
          <Link href="/report" className="font-bold text-gold hover:underline">
            Report poaching: {site.hotline}
          </Link>
        </Container>
      </div>
      <div className="border-b border-border-subtle bg-white">
        <Container className="flex items-center justify-between gap-6 py-4">
          <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
            <Logo />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-xl font-semibold text-forest-700 sm:text-[22px]">
                {site.name}
              </span>
              <span className="text-xs text-muted">{site.parent}</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-medium text-ink hover:text-forest-700 hover:underline"
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/visit#enquiry">Plan a visit</ButtonLink>
          </nav>

          {/* Mobile menu: works without JavaScript */}
          <details className="group relative lg:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border-2 border-forest-700 px-4 font-bold text-forest-700 [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute right-0 z-40 mt-2 flex w-64 flex-col rounded-xl border border-border-subtle bg-white p-2 shadow-lg"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-4 py-3 font-medium hover:bg-green-100"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/report"
                className="rounded-lg px-4 py-3 font-medium hover:bg-green-100"
              >
                Report wildlife crime
              </Link>
            </nav>
          </details>
        </Container>
      </div>
    </header>
  );
}
