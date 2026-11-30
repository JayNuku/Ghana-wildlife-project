import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { Container, SectionHeading } from "@/components/ui";
import { VisitSteps } from "@/components/VisitSteps";
import { EnquiryForm } from "@/components/EnquiryForm";
import { EnquiryFormWithPark } from "@/components/ParkFromQuery";

export const metadata: Metadata = {
  title: "Plan a visit",
  description: "Fees, opening hours and visit enquiries for Ghana’s national parks.",
};

export default function VisitPage() {
  return (
    <>
      <section className="bg-green-100">
        <Container className="flex flex-col gap-10 py-16 lg:py-24">
          <SectionHeading
            as="h1"
            eyebrow="Visit"
            title="Plan your visit"
            intro="Every park has a visitor office run by Wildlife Division staff and trained guides. Here’s how to get started."
          />
          <VisitSteps />
        </Container>
      </section>

      <Container className="grid gap-12 py-20 lg:grid-cols-[1fr_360px]">
        <section id="enquiry" className="scroll-mt-6 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="font-serif text-4xl font-medium text-forest-700">Send a visit enquiry</h2>
            <p className="text-lg text-muted">
              Tell us when you’d like to come and what you’d like to do. The Division will reply by email.
            </p>
          </div>
          <Suspense fallback={<EnquiryForm />}>
            <EnquiryFormWithPark />
          </Suspense>
        </section>

        <aside className="flex h-fit flex-col gap-5 rounded-2xl border border-border-subtle bg-white p-8">
          <h2 className="text-xl font-bold">Good to know</h2>
          <dl className="flex flex-col gap-4">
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
              <dt className="text-sm font-bold uppercase tracking-wide text-amber-text">Head office</dt>
              <dd>
                {site.phone}
                <br />
                {site.email}
              </dd>
            </div>
          </dl>
          <p className="rounded-lg bg-green-100 p-4 text-sm">
            Fees and opening arrangements can change. Confirm with the park office before you travel.
          </p>
        </aside>
      </Container>
    </>
  );
}
