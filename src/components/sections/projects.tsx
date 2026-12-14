import { ProjectCard } from "@/components/projects/project-card";
import { getProjects, getSiteContent } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

export function Projects({ locale }: { locale: Locale }) {
  const { projects: projectsSection } = getSiteContent(locale);
  const projects = getProjects(locale);

  return (
    <section id="projects" className="scroll-mt-16 border-t border-border/60">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="section-heading text-3xl font-semibold tracking-tight">
          {projectsSection.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {projectsSection.description}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
