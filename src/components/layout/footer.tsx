import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import { getSiteContent, getUiCopy } from "@/content/i18n";
import { localePath, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const { footer, company, owner } = getSiteContent(locale);
  const ui = getUiCopy(locale);

  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">{company.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{owner.email}</p>
          </div>

          <nav className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <Link
              href={localePath(locale, "/privacy")}
              className="transition-colors hover:text-foreground"
            >
              {ui.privacyPolicy}
            </Link>
            <a
              href={`mailto:${owner.email}`}
              className="transition-colors hover:text-foreground"
            >
              {ui.email}
            </a>
          </nav>
        </div>

        <Separator className="my-6" />

        <p className="text-sm text-muted-foreground">{footer.copyright}</p>
      </div>
    </footer>
  );
}
