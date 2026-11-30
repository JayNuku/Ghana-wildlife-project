import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { Container, SectionHeading } from "@/components/ui";
import { ReportForm } from "@/components/ReportForm";
import { ReportFormWithPark } from "@/components/ParkFromQuery";

export const metadata: Metadata = {
  title: "Report wildlife crime",
  description: "Report poaching, illegal wildlife trade or other wildlife crime to the Ghana Wildlife Division. Anonymous reports are welcome.",
};

export default function ReportPage() {
  return (
    <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_360px] lg:py-24">
      <div className="flex flex-col gap-8">
        <SectionHeading
          as="h1"
          eyebrow="Report wildlife crime"
          title="Seen poaching or illegal wildlife trade?"
          intro="Tell the Wildlife Division what you saw. You can report anonymously. Every report is read by the Division."
        />
        <Suspense fallback={<ReportForm />}>
          <ReportFormWithPark />
        </Suspense>
      </div>

      <aside className="flex h-fit flex-col gap-5">
        <div role="note" className="rounded-2xl border-2 border-red-700 bg-red-50 p-6">
          <h2 className="text-lg font-bold text-red-800">Is someone in danger right now?</h2>
          <p className="mt-2 text-red-900">
            Don’t use this form. Call the national emergency number <strong>{site.emergencyNumber}</strong>.
            Never confront poachers yourself.
          </p>
        </div>
        <div className="rounded-2xl border border-border-subtle bg-white p-6">
          <h2 className="text-lg font-bold">Prefer to call?</h2>
          <p className="mt-2">
            Wildlife Division hotline: <strong>{site.hotline}</strong>
          </p>
        </div>
      </aside>
    </Container>
  );
}
