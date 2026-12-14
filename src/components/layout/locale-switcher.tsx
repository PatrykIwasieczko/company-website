"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, swapLocaleInPath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  return (
    <div
      className="flex items-center gap-1 text-sm text-muted-foreground"
      aria-label="Language"
    >
      {locales.map((item, index) => (
        <span key={item} className="flex items-center gap-1">
          {index > 0 && <span aria-hidden="true">|</span>}
          <Link
            href={swapLocaleInPath(pathname, item)}
            hrefLang={item}
            className={cn(
              "rounded px-1.5 py-0.5 uppercase transition-colors hover:text-foreground",
              item === locale && "font-medium text-foreground",
            )}
            aria-current={item === locale ? "page" : undefined}
          >
            {item}
          </Link>
        </span>
      ))}
    </div>
  );
}
