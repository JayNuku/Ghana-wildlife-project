import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="bg-forest-900 text-on-dark">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-[22px] font-semibold text-white">{site.name}</p>
          <p>A division of the {site.parent}</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-white">Head office</p>
          <p>{site.address}</p>
          <p>{site.phone}</p>
          <p>{site.email}</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-white">Explore</p>
          <Link href="/parks" className="hover:text-white hover:underline">Parks &amp; reserves</Link>
          <Link href="/visit" className="hover:text-white hover:underline">Plan a visit</Link>
          <Link href="/news" className="hover:text-white hover:underline">News</Link>
          <Link href="/report" className="hover:text-white hover:underline">Report wildlife crime</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-bold text-white">Partners</p>
          <p>[Partner logos]</p>
        </div>
      </Container>
      <Container className="border-t border-forest-600 py-6 text-[13px]">
        © {"[YEAR]"} {site.parent}. All rights reserved.
      </Container>
    </footer>
  );
}
