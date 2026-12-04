import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import { buildLocalAnalysis } from "./ai";
import type { TrpcContext } from "./_core/context";

function publicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

describe("JAN-SAMADHAN feature extension", () => {
  it("returns explainable high priority reasoning when an essential service affects a large population", () => {
    const result = buildLocalAnalysis("No drinking water", "The handpump is broken and families walk several kilometres.", "", "", 900, false);
    expect(result.priority).toBe("critical");
    expect(result.severity).toBe(5);
    expect(result.reason).toContain("significant number");
    expect(result.implementationApproach.length).toBeGreaterThan(2);
  });

  it("does not pretend uncertain population data is precise", () => {
    const result = buildLocalAnalysis("Broken clinic", "Medicine is not available for our village.", "Healthcare", "Healthcare access", undefined, true);
    expect(result.affectedPopulation).toContain("confirmed");
    expect(result.reason).toContain("uncertain");
  });

  it("exposes platform health with the official display timezone", async () => {
    const result = await appRouter.createCaller(publicContext()).system.health();
    expect(result.ok).toBe(true);
    expect(result.timezone).toBe("Asia/Kolkata");
  });

  it("returns a safe invalid result for an unknown certificate code", async () => {
    const result = await appRouter.createCaller(publicContext()).certificates.verify({ code: "JS-CERT-DOES-NOT-EXIST" });
    expect(result.valid).toBe(false);
  });

  it("keeps project mutation routes protected", async () => {
    await expect(appRouter.createCaller(publicContext()).projects.create({ problemId: 1, name: "Test project", objective: "A sufficiently detailed project objective for testing." })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });
});
