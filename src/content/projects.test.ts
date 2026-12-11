import { describe, expect, it } from "vitest";

import { getAllProjectSlugs, getProjectBySlug, projects } from "@/content/projects";

describe("projects", () => {
  it("lists commercial projects", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "upkeep",
      "flowbit",
      "no-wez-zgadnij",
    ]);
  });

  it("resolves projects by slug", () => {
    expect(getProjectBySlug("upkeep")?.name).toBe("Upkeep");
    expect(getProjectBySlug("flowbit")?.name).toBe("Flowbit");
    expect(getProjectBySlug("no-wez-zgadnij")?.name).toBe("No weź zgadnij");
    expect(getProjectBySlug("missing")).toBeUndefined();
  });

  it("generates static params for all slugs", () => {
    expect(getAllProjectSlugs()).toHaveLength(3);
  });
});
