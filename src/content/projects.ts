import { getAllProjectSlugs, getProjectBySlug as getBySlug, getProjects } from "./i18n";
import { projectsEn } from "./projects/en";

/** @deprecated Prefer getProjects(locale) from `@/content/i18n`. */
export const projects = projectsEn;

/** @deprecated Prefer getProjectBySlug(locale, slug) from `@/content/i18n`. */
export function getProjectBySlug(slug: string) {
  return getBySlug("en", slug);
}

export { getAllProjectSlugs, getProjects };
