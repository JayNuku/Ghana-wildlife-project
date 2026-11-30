import { z } from "zod";
import { parks } from "./parks";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  reference?: string;
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
  /** Changes on every submission so the form re-mounts with the returned values. */
  attempt?: number;
};

export const initialFormState: FormState = { status: "idle" };

const parkSlugs = parks.map((p) => p.slug) as [string, ...string[]];

export const visitorTypes = [
  { id: "citizen", label: "Ghanaian citizen" },
  { id: "resident", label: "Resident of Ghana" },
  { id: "international", label: "International visitor" },
] as const;

export const activityOptions = [
  "Guided walk or safari",
  "Canopy walk",
  "Game drive",
  "River or lake trip",
  "Hiking",
  "School or group visit",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.email("Enter a valid email address"),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  park: z.enum([...parkSlugs, "not-sure"], { error: "Choose a park" }),
  date: z.iso.date({ error: "Choose a date" }).refine(
    (d) => d >= new Date().toISOString().slice(0, 10),
    "Choose a date in the future",
  ),
  groupSize: z.coerce
    .number({ error: "Enter the number of people" })
    .int()
    .min(1, "At least 1 person")
    .max(500, "For groups over 500, contact the park office directly"),
  visitorType: z.enum(visitorTypes.map((v) => v.id) as [string, ...string[]], {
    error: "Choose who is visiting",
  }),
  activities: z.array(z.enum(activityOptions)).default([]),
  message: z.string().trim().max(2000, "Keep your message under 2,000 characters").optional(),
});

export const reportCategories = [
  "Poaching or hunting in a protected area",
  "Bushmeat or wildlife products for sale",
  "Live animals kept or sold illegally",
  "Illegal logging or mining in a protected area",
  "Bushfire or setting fires",
  "Something else",
] as const;

export const reportSchema = z
  .object({
    category: z.enum(reportCategories, { error: "Choose what you saw" }),
    location: z.string().trim().min(1, "Choose where it happened"),
    locationDetail: z.string().trim().max(300).optional(),
    when: z.iso.date({ error: "Enter the date it happened" }).refine(
      (d) => d <= new Date().toISOString().slice(0, 10),
      "The date can’t be in the future",
    ),
    description: z
      .string()
      .trim()
      .min(20, "Describe what you saw in at least a sentence or two (20+ characters)")
      .max(4000),
    anonymous: z.boolean(),
    name: z.string().trim().max(100).optional(),
    contact: z.string().trim().max(120).optional(),
  })
  .refine((d) => d.anonymous || (d.contact && d.contact.length >= 5), {
    path: ["contact"],
    message: "Add a phone number or email, or choose to report anonymously",
  });

export function fieldsFrom(formData: FormData, keys: string[]) {
  return Object.fromEntries(keys.map((k) => [k, String(formData.get(k) ?? "")]));
}
