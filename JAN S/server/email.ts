import { emailNotifications } from "../drizzle/schema";
import { getDb } from "./db";

export type EmailQueueInput = {
  problemId?: number;
  projectId?: number;
  recipientEmail: string;
  subject: string;
  bodyText: string;
};

/**
 * Durable email abstraction. The current deployment records outbound mail as
 * queued and never blocks a civic transaction on a provider. A production
 * worker/provider can claim queued rows and move them to processing/sent.
 */
export async function queueEmail(input: EmailQueueInput) {
  const db = await getDb();
  if (!db) return { queued: false, status: "database_unavailable" as const };
  const result = await db.insert(emailNotifications).values({
    problemId: input.problemId,
    projectId: input.projectId,
    recipientEmail: input.recipientEmail.trim().toLowerCase(),
    subject: input.subject,
    bodyText: input.bodyText,
    status: "queued",
  });
  return { queued: true, status: "queued" as const, id: Number(result[0].insertId) };
}

export function buildProblemSubmittedEmail(input: {
  code: string;
  title: string;
  category: string;
  location: string;
  affectedPopulation: string;
  priority: string;
  submittedAt: string;
  problemUrl?: string;
}) {
  return [
    "JAN-SAMADHAN",
    "",
    "Your problem has been successfully registered.",
    "",
    `Problem ID: ${input.code}`,
    `Problem Title: ${input.title}`,
    `Category: ${input.category}`,
    `Location: ${input.location}`,
    `Affected Population: ${input.affectedPopulation}`,
    `Priority: ${input.priority}`,
    "Current Status: SUBMITTED",
    `Submission Date & Time: ${input.submittedAt}`,
    "",
    input.problemUrl ? `View Problem: ${input.problemUrl}` : "View Problem: Available from your JAN-SAMADHAN account",
    "Track Status: Sign in to JAN-SAMADHAN to view the latest lifecycle update",
    "",
    "This platform update is advisory and does not promise a fixed resolution time.",
  ].join("\n");
}

export function buildSolvedEmail(input: {
  code: string;
  title: string;
  institution: string;
  department: string;
  partners: string;
  peopleBenefited: string;
  impact: string;
  solvedAt: string;
  reportUrl?: string;
}) {
  return [
    "JAN-SAMADHAN",
    "",
    "Your reported problem has been implemented, verified and marked as SOLVED.",
    "",
    `Problem ID: ${input.code}`,
    `Problem Title: ${input.title}`,
    "Solved Status: VERIFIED / SOLVED",
    `Research Institution: ${input.institution}`,
    `Department: ${input.department}`,
    `Partners: ${input.partners}`,
    `People Benefited: ${input.peopleBenefited}`,
    `Impact: ${input.impact}`,
    `Solved Date: ${input.solvedAt}`,
    input.reportUrl ? `Complete Project Report: ${input.reportUrl}` : "Complete Project Report: Available from JAN-SAMADHAN",
  ].join("\n");
}
