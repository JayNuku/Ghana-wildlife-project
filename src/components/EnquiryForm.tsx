"use client";

import { useActionState } from "react";
import { submitEnquiry } from "@/app/actions";
import { activityOptions, initialFormState, visitorTypes } from "@/lib/forms";
import { parks } from "@/lib/parks";
import { buttonClass } from "./ui";
import { Field, FormStatus, Honeypot, describe, inputClass } from "./FormFields";

export function EnquiryForm({ defaultPark = "" }: { defaultPark?: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initialFormState);
  const e = state.errors ?? {};
  const v = state.values ?? {};

  if (state.status === "success") {
    return <FormStatus status="success" message={state.message} reference={state.reference} />;
  }

  return (
    <form key={state.attempt ?? 0} action={action} noValidate className="relative flex flex-col gap-6">
      <FormStatus status={state.status} message={state.message} />
      <Honeypot />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={e.name}>
          <input {...describe("name", e.name)} required autoComplete="name" defaultValue={v.name} className={inputClass} />
        </Field>
        <Field id="email" label="Email" error={e.email}>
          <input {...describe("email", e.email)} type="email" required autoComplete="email" defaultValue={v.email} className={inputClass} />
        </Field>
        <Field id="phone" label="Phone" optional error={e.phone}>
          <input {...describe("phone", e.phone)} type="tel" autoComplete="tel" defaultValue={v.phone} className={inputClass} />
        </Field>
        <Field id="park" label="Which park?" error={e.park}>
          <select {...describe("park", e.park)} required defaultValue={v.park ?? defaultPark} className={inputClass}>
            <option value="" disabled>
              Choose a park
            </option>
            {parks.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
        </Field>
        <Field id="date" label="Preferred visit date" error={e.date}>
          <input {...describe("date", e.date)} type="date" required defaultValue={v.date} className={inputClass} />
        </Field>
        <Field id="groupSize" label="Number of people" error={e.groupSize}>
          <input
            {...describe("groupSize", e.groupSize)}
            type="number"
            min={1}
            max={500}
            inputMode="numeric"
            required
            defaultValue={v.groupSize ?? "2"}
            className={inputClass}
          />
        </Field>
      </div>

      <fieldset className="flex flex-col gap-3" aria-describedby={e.visitorType ? "visitorType-error" : undefined}>
        <legend className="mb-1 font-bold">Who is visiting?</legend>
        <div className="flex flex-wrap gap-3">
          {visitorTypes.map((t) => (
            <label
              key={t.id}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border-2 border-border-strong bg-white px-4 has-[:checked]:border-forest-700 has-[:checked]:bg-green-100"
            >
              <input
                type="radio"
                name="visitorType"
                value={t.id}
                defaultChecked={v.visitorType === t.id}
                className="size-5 accent-forest-700"
              />
              {t.label}
            </label>
          ))}
        </div>
        {e.visitorType && (
          <p id="visitorType-error" className="text-sm font-medium text-red-700">
            {e.visitorType[0]}
          </p>
        )}
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 font-bold">
          Activities you’re interested in <span className="font-normal text-muted">(optional)</span>
        </legend>
        <p className="text-sm text-muted">Not every activity is offered at every park. We’ll tell you what’s possible.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {activityOptions.map((a) => (
            <label key={a} className="flex min-h-11 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                name="activities"
                value={a}
                defaultChecked={(v.activities ?? "").split("|").includes(a)}
                className="size-5 accent-forest-700"
              />
              {a}
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="message" label="Anything else we should know?" optional error={e.message}>
        <textarea {...describe("message", e.message)} rows={5} defaultValue={v.message} className={inputClass} />
      </Field>

      <div>
        <button type="submit" disabled={pending} className={`${buttonClass("primary")} cursor-pointer disabled:cursor-wait disabled:opacity-70`}>
          {pending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
