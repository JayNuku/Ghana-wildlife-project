import type { Metadata } from "next";
import { parks } from "@/lib/parks";
import { ParkFilter } from "@/components/ParkFilter";
import { Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "National parks",
  description: "Explore Ghana’s seven national parks, from northern savanna to south-western rainforest.",
};

export default function ParksPage() {
  return (
    <Container className="flex flex-col gap-10 py-16 lg:py-24">
      <SectionHeading
        as="h1"
        eyebrow="Parks & reserves"
        title="Ghana’s national parks"
        intro="Seven parks across two very different worlds: the open savanna of the north and middle belt, and the wet evergreen forests of the south-west. The Division also manages resource reserves, wildlife sanctuaries and coastal wetlands."
      />
      <ParkFilter parks={parks} />
    </Container>
  );
}
