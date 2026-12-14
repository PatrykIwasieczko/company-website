import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { getSiteContent, getUiCopy, resolveLocale } from "@/content/i18n";
import { getSitePrivacy } from "@/content/legal";
import { isLocale, localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type PrivacyPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PrivacyPageProps) {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);
  const { meta } = getSitePrivacy(locale);
  const site = getSiteContent(locale);

  return {
    title: meta.title,
    description: meta.description.replace(
      "Ars Cras Patryk Iwasieczko",
      site.company.name,
    ),
  };
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam;
  const { company, owner } = getSiteContent(locale);
  const ui = getUiCopy(locale);
  const { Policy, meta } = getSitePrivacy(locale);

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href={localePath(locale, "/")}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-8")}
      >
        {ui.backToHome}
      </Link>

      <h1 className="text-3xl font-semibold tracking-tight">{meta.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {ui.lastUpdated(meta.lastUpdated)}
      </p>

      <Policy company={company} owner={owner} />
    </div>
  );
}
