import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

describe("official source validation", () => {
  function adminContext(): TrpcContext {
    return {
      user: {
        id: 1,
        openId: "admin-dry-run",
        name: "Dry-run administrator",
        email: "admin@example.com",
        loginMethod: "test",
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      },
      req: { protocol: "https", headers: {} } as TrpcContext["req"],
      res: {} as TrpcContext["res"],
    };
  }

  it("rejects incomplete institution rows before import", async () => {
    const caller = appRouter.createCaller(adminContext());
    const result = await caller.admin.validateSourceRecords({
      entityType: "institution",
      records: [{ name: "Incomplete institute", city: "Ranchi" }],
    });
    expect(result.ready).toBe(false);
    expect(result.rejected).toBe(1);
    expect(result.errors[0]?.fields).toEqual(expect.arrayContaining(["type", "state", "researchAreas", "sourceUrl", "sourceName"]));
  });

  it("accepts complete source-attributed startup rows", async () => {
    const caller = appRouter.createCaller(adminContext());
    const result = await caller.admin.validateSourceRecords({
      entityType: "startup",
      records: [{ name: "Water Systems Lab", sector: "Water", city: "Ranchi", sourceUrl: "https://example.gov/source", sourceName: "Official source" }],
    });
    expect(result).toEqual({ accepted: 1, rejected: 0, errors: [], ready: true });
  });
});
