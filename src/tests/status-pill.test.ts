import { describe, expect, it } from "vitest";

import { canEditTemplates, canPublishAll, canSeeIntegrations } from "@/lib/permissions";
import { getStatusPresentation } from "@/components/shared/status-pill";

describe("status pill presentation", () => {
  it("maps offline to expected label", () => {
    expect(getStatusPresentation("offline").label).toBe("Offline");
  });

  it("maps active_86 to expected label", () => {
    expect(getStatusPresentation("active_86").label).toBe("86 Active");
  });
});

describe("role permissions", () => {
  it("allows corporate to edit templates", () => {
    expect(canEditTemplates("brand_corporate")).toBe(true);
  });

  it("blocks franchisee from publish-all", () => {
    expect(canPublishAll("franchisee_operator")).toBe(false);
  });

  it("allows brand IT for integrations", () => {
    expect(canSeeIntegrations("brand_it")).toBe(true);
  });
});
