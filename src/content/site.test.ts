import { describe, expect, it } from "vitest";

import { getProjects, getSiteContent } from "@/content/i18n";

describe("siteContent", () => {
  it("has required sections for a public company site in both locales", () => {
    for (const locale of ["en", "pl"] as const) {
      const site = getSiteContent(locale);
      expect(site.company.name).toBeTruthy();
      expect(site.owner.email).toContain("@");
      expect(getProjects(locale).length).toBeGreaterThan(0);
      expect(site.navigation.length).toBeGreaterThan(0);
    }
  });
});
