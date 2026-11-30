import { site } from "@/lib/site";

const steps = [
  {
    title: "Choose a park",
    body: "Compare landscapes, wildlife and travel time from Accra, Kumasi or Tamale.",
  },
  {
    title: "Check fees and hours",
    body: `Entry for citizens ${site.fees.citizen}, residents ${site.fees.resident} and international visitors ${site.fees.international}. Open ${site.hours}.`,
  },
  {
    title: "Book a guided tour",
    body: "Walking safaris, canopy walks and other guided activities, booked with the park office in advance.",
  },
];

export function VisitSteps() {
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-3.5 rounded-2xl bg-white p-8">
          <span
            className="flex size-12 items-center justify-center rounded-full bg-forest-700 text-lg font-bold text-white"
            aria-hidden="true"
          >
            {i + 1}
          </span>
          <h3 className="text-xl font-bold">{s.title}</h3>
          <p className="text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
