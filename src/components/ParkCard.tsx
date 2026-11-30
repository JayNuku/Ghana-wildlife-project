import Link from "next/link";
import { type Park, landscapeLabel } from "@/lib/parks";
import { Photo } from "./ui";

export function ParkCard({ park }: { park: Park }) {
  const short = park.landscape === "savanna" ? "Savanna" : "Rainforest";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white transition-shadow duration-200 hover:shadow-lg">
      <div className="relative">
        <Photo
          src={park.image}
          alt={park.photoCaption}
          tone={park.landscape}
          className="h-[200px]"
        />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[13px] font-bold text-white ${
            park.landscape === "savanna" ? "bg-forest-700" : "bg-forest-900"
          }`}
          title={landscapeLabel[park.landscape]}
        >
          {short}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-amber-text">
          {park.region}
        </p>
        <h3 className="font-serif text-[26px] font-semibold leading-tight">
          {/* Stretched link: the whole card is clickable */}
          <Link href={`/parks/${park.slug}`} className="after:absolute after:inset-0">
            {park.name}
          </Link>
        </h3>
        <p className="flex-1 text-muted">{park.summary}</p>
        <span className="mt-2 font-bold text-forest-700 group-hover:underline" aria-hidden="true">
          Explore the park →
        </span>
      </div>
    </article>
  );
}
