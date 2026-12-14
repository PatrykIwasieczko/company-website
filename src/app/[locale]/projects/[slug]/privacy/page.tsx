import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  getSiteContent,
  getUiCopy,
  resolveLocale,
} from "@/content/i18n";
import {
  getDedicatedProjectPrivacy,
  getGenericProjectPrivacy,
} from "@/content/legal";
import { isLocale, localePath, locales } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LegalPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllProjectSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: LegalPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const project = getProjectBySlug(locale, slug);
  const ui = getUiCopy(locale);

  if (!project) {
    return { title: ui.privacyPolicy };
  }

  const dedicated = getDedicatedProjectPrivacy(locale, slug);
  if (dedicated) {
    return {
      title: dedicated.meta.title,
      description: dedicated.meta.description,
    };
  }

  return {
    title: `${project.name} — ${ui.privacyPolicy}`,
    description: `${ui.privacyPolicy}: ${project.name}`,
  };
}

export default async function ProjectPrivacyPage({ params }: LegalPageProps) {
  const { locale: localeParam, slug } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam;
  const project = getProjectBySlug(locale, slug);
  const ui = getUiCopy(locale);

  if (!project) {
    notFound();
  }

  const dedicated = getDedicatedProjectPrivacy(locale, slug);

  if (dedicated) {
    const { Policy, meta, heading } = dedicated;

    return (
      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <Link
          href={localePath(locale, `/projects/${project.slug}`)}
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "mb-8",
          )}
        >
          {ui.backToProject(project.name)}
        </Link>

        <h1 className="text-3xl font-semibold tracking-tight">{heading}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {ui.lastUpdated(meta.lastUpdated)}
        </p>

        <Policy locale={locale} />
      </div>
    );
  }

  const { company, owner } = getSiteContent(locale);
  const { Policy, meta } = getGenericProjectPrivacy(locale);

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Link
        href={localePath(locale, `/projects/${project.slug}`)}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-8")}
      >
        {ui.backToProject(project.name)}
      </Link>

      <h1 className="text-3xl font-semibold tracking-tight">
        {project.name} — {ui.privacyPolicy}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {ui.lastUpdated(meta.lastUpdated)}
      </p>

      <Policy project={project} company={company} owner={owner} />
    </div>
  );
}
