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
import { getProjectTerms } from "@/content/legal";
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
    return { title: ui.termsOfService };
  }

  return {
    title: `${project.name} — ${ui.termsOfService}`,
    description: `${ui.termsOfService}: ${project.name}`,
  };
}

export default async function ProjectTermsPage({ params }: LegalPageProps) {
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

  const { company, owner } = getSiteContent(locale);
  const { Terms, meta } = getProjectTerms(locale);

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Link
        href={localePath(locale, `/projects/${project.slug}`)}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-8")}
      >
        {ui.backToProject(project.name)}
      </Link>

      <h1 className="text-3xl font-semibold tracking-tight">
        {project.name} — {ui.termsOfService}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {ui.lastUpdated(meta.lastUpdated)}
      </p>

      <Terms project={project} company={company} owner={owner} />
    </div>
  );
}
