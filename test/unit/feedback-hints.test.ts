import { describe, expect, it } from "vitest";

// @ts-expect-error CommonJS module without type definitions
import { errorHint, successHint } from "../../native/commands/feedback-hints.cjs";

describe("lens-tab feedback hints", () => {
  it("guides an empty tab list toward opening a tab", () => {
    expect(successHint("tab.list", { tabs: [] })).toContain("lens-tab open <url>");
  });

  it("guides a successful open toward inspection", () => {
    expect(successHint("open", { success: true })).toContain("lens-tab page.inspect");
  });

  it("guides a stale element ref toward page.inspect", () => {
    expect(errorHint("click", "Element not found: e4")).toContain("lens-tab page.inspect");
  });

  it("guides a connection failure toward tab recovery", () => {
    expect(errorHint("open", "Socket not found")).toContain("lens-tab tab.list");
  });
});
