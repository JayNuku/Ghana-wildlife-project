import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";

export type SubmissionKind = "visit-enquiry" | "wildlife-report";

type Delivery = { delivered: "email" | "file"; reference: string };

/**
 * Sends a form submission by email when SMTP is configured
 * (see .env.example), otherwise saves it to data/submissions/<kind>.jsonl
 * so the forms still work during local development.
 */
export async function deliverSubmission(
  kind: SubmissionKind,
  subject: string,
  fields: Record<string, string>,
  replyTo?: string,
): Promise<Delivery> {
  const reference = `${kind === "visit-enquiry" ? "VE" : "WR"}-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomUUID()
    .slice(0, 4)
    .toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  const to = kind === "visit-enquiry" ? process.env.ENQUIRY_TO : process.env.REPORT_TO;

  if (process.env.SMTP_HOST && to) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });
    const text = [
      `Reference: ${reference}`,
      `Received: ${receivedAt}`,
      "",
      ...Object.entries(fields).map(([k, v]) => `${k}: ${v || "—"}`),
    ].join("\n");
    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
      to,
      replyTo,
      subject: `[${reference}] ${subject}`,
      text,
    });
    return { delivered: "email", reference };
  }

  const dir = path.join(process.cwd(), "data", "submissions");
  await fs.mkdir(dir, { recursive: true });
  await fs.appendFile(
    path.join(dir, `${kind}.jsonl`),
    JSON.stringify({ reference, receivedAt, subject, ...fields }) + "\n",
    "utf-8",
  );
  return { delivered: "file", reference };
}
