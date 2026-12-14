import Link from "next/link";

import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { buttonVariants } from "@/components/ui/button";
import { getSiteContent, getUiCopy } from "@/content/i18n";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Header({ locale }: { locale: Locale }) {
  const { company, navigation } = getSiteContent(locale);
  const ui = getUiCopy(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
        <Link
          href={localePath(locale, "/")}
          className="text-lg font-semibold tracking-tight transition-opacity hover:opacity-90"
        >
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            {company.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher locale={locale} />
          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "sm:hidden",
            )}
          >
            {ui.contactCta}
          </a>
        </div>
      </div>
    </header>
  );
}
