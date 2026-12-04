import { describe, expect, it } from "vitest";
import { buildProblemSubmittedEmail, buildSolvedEmail } from "./email";
import { formatIST } from "../shared/time";

describe("source-aware civic notifications", () => {
  it("formats timestamps explicitly in IST", () => {
    const value = formatIST("2026-01-01T00:00:00.000Z");
    expect(value).toContain("IST");
    expect(value).toContain("01 January 2026");
  });

  it("builds the required problem submission email fields", () => {
    const body = buildProblemSubmittedEmail({
      code: "JS-2026-ABC123",
      title: "Water access near school",
      category: "Water Management",
      location: "Gaox, Ranchi",
      affectedPopulation: "500",
      priority: "high",
      submittedAt: "01 January 2026, 05:30 am IST",
    });
    expect(body).toContain("Problem ID: JS-2026-ABC123");
    expect(body).toContain("Current Status: SUBMITTED");
    expect(body).toContain("This platform update is advisory");
  });

  it("builds a verified solved report notification without promising a timeline", () => {
    const body = buildSolvedEmail({
      code: "JS-2026-ABC123",
      title: "Water access near school",
      institution: "Birla Institute of Technology, Mesra",
      department: "Civil Engineering",
      partners: "Community water committee",
      peopleBenefited: "500",
      impact: "Reliable water supply verified through field evidence.",
      solvedAt: "01 February 2026, 05:30 am IST",
    });
    expect(body).toContain("VERIFIED / SOLVED");
    expect(body).toContain("Complete Project Report");
    expect(body).not.toMatch(/guarantee|within \d+ days/i);
  });
});
