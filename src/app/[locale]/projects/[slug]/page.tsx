import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  getSiteContent,
  getUiCopy,
  resolveLocale,
} from "@/content/i18n";
import { isLocale, localePath, locales } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllProjectSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const project = getProjectBySlug(locale, slug);
  const ui = getUiCopy(locale);

  if (!project) {
    return { title: ui.projectNotFound };
  }

  return {
    title: project.name,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale: localeParam, slug } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam;
  const project = getProjectBySlug(locale, slug);
  const ui = getUiCopy(locale);
  const site = getSiteContent(locale);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Link
        href={localePath(locale, "/#projects")}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-8")}
      >
        {ui.backToProjects}
      </Link>

      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted sm:aspect-[16/9]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          className="object-contain p-6 sm:p-10"
          priority
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Badge variant="secondary">{ui.status[project.status]}</Badge>
        {project.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>

      <h1 className="section-heading mt-4 text-4xl font-semibold tracking-tight">
        {project.name}
      </h1>

      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
        {project.fullDescription}
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        {project.links?.playStore && (
          <a
            href={project.links.playStore}
            className={cn(buttonVariants())}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ui.getOnGooglePlay}
          </a>
        )}
      </div>

      <div className="mt-12 rounded-xl border border-border/60 bg-muted/30 p-6">
        <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          {ui.legal}
        </h2>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <Link
            href={localePath(locale, `/projects/${project.slug}/privacy`)}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {ui.privacyPolicy}
          </Link>
          <Link
            href={localePath(locale, `/projects/${project.slug}/terms`)}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {ui.termsOfService}
          </Link>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          {ui.questionsAbout(project.name)}{" "}
          <a
            href={`mailto:${site.owner.email}`}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {site.owner.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
