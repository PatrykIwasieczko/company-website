export const locales = ["en", "pl"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefix an absolute site path with the locale. Hash-only paths are left unchanged. */
export function localePath(locale: Locale, path: string): string {
  if (path.startsWith("#")) {
    return path;
  }

  const normalized = path.startsWith("/") ? path : `/${path}`;

  if (normalized === "/") {
    return `/${locale}`;
  }

  return `/${locale}${normalized}`;
}

/** Swap the locale segment of a pathname, preserving the rest. */
export function swapLocaleInPath(pathname: string, nextLocale: Locale): string {
  const segments = pathname.split("/");
  // ["", "en", "projects", ...] or ["", "en"]
  if (segments.length >= 2 && isLocale(segments[1])) {
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }

  return localePath(nextLocale, pathname || "/");
}

export function getPreferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) {
    return defaultLocale;
  }

  const candidates = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, qValue] = part.trim().split(";q=");
      const language = tag.toLowerCase().split("-")[0];
      const quality = qValue ? Number.parseFloat(qValue) : 1;
      return { language, quality: Number.isFinite(quality) ? quality : 0 };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const { language } of candidates) {
    if (isLocale(language)) {
      return language;
    }
  }

  return defaultLocale;
}
