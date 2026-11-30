"use server";

import { z } from "zod";
import { deliverSubmission } from "@/lib/submissions";
import { enquirySchema, fieldsFrom, reportSchema, type FormState } from "@/lib/forms";
import { getPark } from "@/lib/parks";

const ENQUIRY_KEYS = ["name", "email", "phone", "park", "date", "groupSize", "visitorType", "message"];
const REPORT_KEYS = ["category", "location", "locationDetail", "when", "description", "name", "contact"];

/** Bots fill in the hidden "website" field; people never see it. */
function isSpam(formData: FormData) {
  return String(formData.get("website") ?? "").length > 0;
}

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = fieldsFrom(formData, ENQUIRY_KEYS);
  if (isSpam(formData)) return { status: "success", message: "Thank you.", reference: "—" };

  const parsed = enquirySchema.safeParse({
    ...values,
    activities: formData.getAll("activities").map(String),
  });
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values: { ...values, activities: formData.getAll("activities").map(String).join("|") },
      attempt: Date.now(),
    };
  }

  const d = parsed.data;
  const parkName = d.park === "not-sure" ? "Not sure yet" : (getPark(d.park)?.name ?? d.park);
  try {
    const { reference } = await deliverSubmission(
      "visit-enquiry",
      `Visit enquiry: ${parkName}, ${d.date}`,
      {
        Name: d.name,
        Email: d.email,
        Phone: d.phone ?? "",
        Park: parkName,
        "Visit date": d.date,
        "Group size": String(d.groupSize),
        "Visitor type": d.visitorType,
        Activities: d.activities.join(", "),
        Message: d.message ?? "",
      },
      d.email,
    );
    return {
      status: "success",
      reference,
      message: `Thank you, ${d.name}. Your enquiry has been sent to the Wildlife Division. We’ll reply to ${d.email}.`,
    };
  } catch (err) {
    console.error("Visit enquiry delivery failed", err);
    return {
      status: "error",
      message: "Sorry, we couldn’t send your enquiry just now. Please try again, or contact the park office directly.",
      values: { ...values, activities: formData.getAll("activities").map(String).join("|") },
      attempt: Date.now(),
    };
  }
}

export async function submitReport(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = fieldsFrom(formData, REPORT_KEYS);
  const anonymous = formData.get("anonymous") === "on";
  if (isSpam(formData)) return { status: "success", message: "Thank you.", reference: "—" };

  const parsed = reportSchema.safeParse({ ...values, anonymous });
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values: { ...values, anonymous: anonymous ? "on" : "" },
      attempt: Date.now(),
    };
  }

  const d = parsed.data;
  const location = getPark(d.location)?.name ?? d.location;
  try {
    const { reference } = await deliverSubmission("wildlife-report", `Wildlife crime report: ${d.category}`, {
      Category: d.category,
      Location: location,
      "Location details": d.locationDetail ?? "",
      "Date seen": d.when,
      Description: d.description,
      // Anonymous reports never store the reporter's details.
      Reporter: d.anonymous ? "Anonymous" : d.name || "Not given",
      Contact: d.anonymous ? "Anonymous" : (d.contact ?? ""),
    });
    return {
      status: "success",
      reference,
      message: d.anonymous
        ? "Thank you. Your anonymous report has been sent to the Wildlife Division."
        : "Thank you. Your report has been sent, and an officer may contact you for more details.",
    };
  } catch (err) {
    console.error("Wildlife report delivery failed", err);
    return {
      status: "error",
      message: "Sorry, we couldn’t send your report just now. Please try again or call the hotline.",
      values: { ...values, anonymous: anonymous ? "on" : "" },
      attempt: Date.now(),
    };
  }
}
