import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import { buildLocalAnalysis } from "./ai";
import type { TrpcContext } from "./_core/context";

const anonymousContext: TrpcContext = {
  user: null,
  req: { protocol: "https", headers: {} } as TrpcContext["req"],
  res: {} as TrpcContext["res"],
};

describe("JAN-SAMADHAN platform", () => {
  it("reports a healthy API", async () => {
    const result = await appRouter.createCaller(anonymousContext).system.health();
    expect(result.ok).toBe(true);
    expect(result.timestamp).toEqual(expect.any(Number));
  });

  it("returns null for an anonymous auth check", async () => {
    const result = await appRouter.createCaller(anonymousContext).auth.me();
    expect(result).toBeNull();
  });

  it("creates an explainable water-priority analysis locally", () => {
    const analysis = buildLocalAnalysis("No drinking water at school", "The village school has had no reliable drinking water for months and children walk far to collect it.", "", "");
    expect(analysis.category).toBe("Water Management");
    expect(analysis.priority).toBe("high");
    expect(analysis.expertise).toContain("Water Treatment");
    expect(analysis.implementationApproach.length).toBeGreaterThan(2);
  });
});
