import type { ReactNode } from "react";

export const inputClass =
  "w-full min-h-12 rounded-lg border-2 border-border-strong bg-white px-4 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-forest-700 focus:outline-none aria-[invalid=true]:border-red-700";

export function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string[];
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-bold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && error.length > 0 && (
        <p id={`${id}-error`} className="text-sm font-medium text-red-700">
          {error[0]}
        </p>
      )}
    </div>
  );
}

/** Props that wire an input to its hint and error message. */
export function describe(id: string, error?: string[], hint?: boolean) {
  const ids = [hint ? `${id}-hint` : null, error?.length ? `${id}-error` : null].filter(Boolean);
  return {
    id,
    name: id,
    "aria-invalid": error?.length ? true : undefined,
    "aria-describedby": ids.length ? ids.join(" ") : undefined,
  } as const;
}

/** Hidden from people; bots that fill it in are ignored. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function FormStatus({
  status,
  message,
  reference,
}: {
  status: "idle" | "success" | "error";
  message?: string;
  reference?: string;
}) {
  if (status === "idle" || !message) return null;
  if (status === "success") {
    return (
      <div role="status" className="flex flex-col gap-2 rounded-xl border-2 border-forest-700 bg-green-100 p-6">
        <p className="text-lg font-bold text-forest-700">{message}</p>
        {reference && reference !== "—" && (
          <p>
            Your reference number is <strong className="font-mono">{reference}</strong>. Keep it if you need
            to follow up.
          </p>
        )}
      </div>
    );
  }
  return (
    <div role="alert" className="rounded-xl border-2 border-red-700 bg-red-50 p-4 font-medium text-red-800">
      {message}
    </div>
  );
}
