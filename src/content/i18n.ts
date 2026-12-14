import type { Locale } from "@/lib/i18n";
import { defaultLocale, isLocale } from "@/lib/i18n";

import { projectsEn } from "./projects/en";
import { projectsPl } from "./projects/pl";
import { siteContentEn } from "./site/en";
import { siteContentPl } from "./site/pl";
import type { Project, SiteContent, UiCopy } from "./types";
import { uiEn } from "./ui/en";
import { uiPl } from "./ui/pl";

const siteByLocale: Record<Locale, SiteContent> = {
  en: siteContentEn,
  pl: siteContentPl,
};

const projectsByLocale: Record<Locale, Project[]> = {
  en: projectsEn,
  pl: projectsPl,
};

const uiByLocale: Record<Locale, UiCopy> = {
  en: uiEn,
  pl: uiPl,
};

export function resolveLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function getSiteContent(locale: Locale): SiteContent {
  return siteByLocale[locale];
}

export function getProjects(locale: Locale): Project[] {
  return projectsByLocale[locale];
}

export function getUiCopy(locale: Locale): UiCopy {
  return uiByLocale[locale];
}

export function getProjectBySlug(
  locale: Locale,
  slug: string,
): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projectsEn.map((project) => project.slug);
}
