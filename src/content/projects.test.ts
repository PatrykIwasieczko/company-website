import { describe, expect, it } from "vitest";

import {
  getAllProjectSlugs,
  getProjectBySlug,
  getProjects,
} from "@/content/i18n";

describe("projects", () => {
  it("lists commercial projects", () => {
    expect(getProjects("en").map((p) => p.slug)).toEqual([
      "upkeep",
      "flowbit",
      "no-wez-zgadnij",
    ]);
  });

  it("resolves projects by slug in both locales", () => {
    expect(getProjectBySlug("en", "upkeep")?.name).toBe("Upkeep");
    expect(getProjectBySlug("pl", "flowbit")?.name).toBe("Flowbit");
    expect(getProjectBySlug("en", "no-wez-zgadnij")?.name).toBe(
      "No weź zgadnij",
    );
    expect(getProjectBySlug("en", "missing")).toBeUndefined();
  });

  it("generates static params for all slugs", () => {
    expect(getAllProjectSlugs()).toHaveLength(3);
  });
});
