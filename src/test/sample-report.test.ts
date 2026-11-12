import { describe, expect, it } from "vitest";
import { getReport } from "@/lib/report/analysis-service";

describe("demo report", () => {
  it("is flagged as a demonstration while AI is not connected", () => {
    expect(getReport().isDemo).toBe(true);
  });

  it("states a fee on every certification", () => {
    for (const c of getReport().certifications) expect(c.fee).toMatch(/\$|fee/i);
  });
});
