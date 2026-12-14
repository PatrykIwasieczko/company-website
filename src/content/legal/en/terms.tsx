import type { Project, SiteContent } from "@/content/types";

export const termsMeta = {
  lastUpdated: "July 13, 2026",
} as const;

export function ProjectTerms({
  project,
  company,
  owner,
}: {
  project: Project;
  company: SiteContent["company"];
  owner: SiteContent["owner"];
}) {
  return (
    <div className="mt-10 space-y-6 text-muted-foreground">
      <p>
        These terms govern your use of the {project.name} application provided
        by {company.name}. By downloading or using the app, you agree to these
        terms.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">Use of the app</h2>
        <p className="mt-3 leading-relaxed">
          You may use {project.name} for personal, non-commercial purposes
          unless otherwise stated. You agree not to misuse the app, attempt to
          reverse engineer it, or use it in any way that violates applicable
          laws.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">Disclaimer</h2>
        <p className="mt-3 leading-relaxed">
          {project.name} is provided &quot;as is&quot; without warranties of
          any kind. We do not guarantee uninterrupted or error-free operation.
          Use the app at your own discretion.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Changes to these terms
        </h2>
        <p className="mt-3 leading-relaxed">
          We may update these terms from time to time. Continued use of{" "}
          {project.name} after changes are published constitutes acceptance of
          the updated terms.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">Contact</h2>
        <p className="mt-3 leading-relaxed">
          For questions about these terms, contact{" "}
          <a
            href={`mailto:${owner.email}`}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {owner.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
