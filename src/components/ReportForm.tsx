"use client";

import { useActionState, useState } from "react";
import { submitReport } from "@/app/actions";
import { initialFormState, reportCategories } from "@/lib/forms";
import { parks } from "@/lib/parks";
import { buttonClass } from "./ui";
import { Field, FormStatus, Honeypot, describe, inputClass } from "./FormFields";

export function ReportForm({ defaultPark = "" }: { defaultPark?: string }) {
  const [state, action, pending] = useActionState(submitReport, initialFormState);
  const e = state.errors ?? {};
  const v = state.values ?? {};
  const [anonymous, setAnonymous] = useState(true);

  if (state.status === "success") {
    return <FormStatus status="success" message={state.message} reference={state.reference} />;
  }

  return (
    <form key={state.attempt ?? 0} action={action} noValidate className="relative flex flex-col gap-6">
      <FormStatus status={state.status} message={state.message} />
      <Honeypot />

      <Field id="category" label="What did you see?" error={e.category}>
        <select {...describe("category", e.category)} required defaultValue={v.category ?? ""} className={inputClass}>
          <option value="" disabled>
            Choose one
          </option>
          {reportCategories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="location" label="Where did it happen?" error={e.location}>
          <select {...describe("location", e.location)} required defaultValue={v.location ?? defaultPark} className={inputClass}>
            <option value="" disabled>
              Choose a place
            </option>
            {parks.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
            <option value="Another protected area">Another protected area</option>
            <option value="Outside a protected area">Outside a protected area</option>
          </select>
        </Field>
        <Field id="when" label="When did you see it?" error={e.when}>
          <input {...describe("when", e.when)} type="date" required defaultValue={v.when} className={inputClass} />
        </Field>
      </div>

      <Field
        id="locationDetail"
        label="More about the location"
        hint="A village, road, landmark or market name helps officers find it."
        optional
        error={e.locationDetail}
      >
        <input {...describe("locationDetail", e.locationDetail, true)} defaultValue={v.locationDetail} className={inputClass} />
      </Field>

      <Field
        id="description"
        label="Describe what you saw"
        hint="What happened, how many people were involved, vehicles or animals, and anything else you noticed."
        error={e.description}
      >
        <textarea {...describe("description", e.description, true)} rows={6} required defaultValue={v.description} className={inputClass} />
      </Field>

      <fieldset className="flex flex-col gap-4 rounded-xl border-2 border-border-subtle bg-white p-5">
        <legend className="px-1 font-bold">Your details</legend>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="anonymous"
            checked={anonymous}
            onChange={(ev) => setAnonymous(ev.target.checked)}
            className="mt-1 size-5 accent-forest-700"
          />
          <span>
            <span className="font-bold">Report anonymously</span>
            <span className="block text-sm text-muted">
              We won’t ask for or store your name or contact details. Officers won’t be able to contact you.
            </span>
          </span>
        </label>
        {!anonymous && (
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="name" label="Your name" optional error={e.name}>
              <input {...describe("name", e.name)} autoComplete="name" defaultValue={v.name} className={inputClass} />
            </Field>
            <Field id="contact" label="Phone or email" error={e.contact}>
              <input {...describe("contact", e.contact)} autoComplete="tel" defaultValue={v.contact} className={inputClass} />
            </Field>
          </div>
        )}
      </fieldset>

      <div>
        <button type="submit" disabled={pending} className={`${buttonClass("primary")} cursor-pointer disabled:cursor-wait disabled:opacity-70`}>
          {pending ? "Sending…" : "Send report"}
        </button>
      </div>
    </form>
  );
}
