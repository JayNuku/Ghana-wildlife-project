"use client";

import { useSearchParams } from "next/navigation";
import { parks } from "@/lib/parks";
import { EnquiryForm } from "./EnquiryForm";
import { ReportForm } from "./ReportForm";

/** Pre-selects the park when arriving from a park page, e.g. /visit?park=mole */
function usePark() {
  const slug = useSearchParams().get("park") ?? "";
  return parks.some((p) => p.slug === slug) ? slug : "";
}

export function EnquiryFormWithPark() {
  return <EnquiryForm defaultPark={usePark()} />;
}

export function ReportFormWithPark() {
  return <ReportForm defaultPark={usePark()} />;
}
