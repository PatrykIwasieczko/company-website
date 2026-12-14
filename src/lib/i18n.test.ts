import { describe, expect, it } from "vitest";

import {
  getPreferredLocale,
  localePath,
  swapLocaleInPath,
} from "@/lib/i18n";

describe("i18n helpers", () => {
  it("prefixes paths with locale", () => {
    expect(localePath("en", "/")).toBe("/en");
    expect(localePath("pl", "/projects/flowbit")).toBe("/pl/projects/flowbit");
    expect(localePath("en", "#about")).toBe("#about");
  });

  it("swaps locale in pathname", () => {
    expect(swapLocaleInPath("/en/projects/flowbit", "pl")).toBe(
      "/pl/projects/flowbit",
    );
    expect(swapLocaleInPath("/pl", "en")).toBe("/en");
  });

  it("prefers Accept-Language when supported", () => {
    expect(getPreferredLocale("pl-PL,pl;q=0.9,en;q=0.8")).toBe("pl");
    expect(getPreferredLocale("de-DE,de;q=0.9")).toBe("en");
    expect(getPreferredLocale(null)).toBe("en");
  });
});
