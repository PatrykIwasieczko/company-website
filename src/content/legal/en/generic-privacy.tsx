import type { Project, SiteContent } from "@/content/types";

export const genericPrivacyMeta = {
  lastUpdated: "July 13, 2026",
} as const;

export function GenericProjectPrivacy({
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
        This privacy policy applies to the {project.name} mobile application
        published by {company.name} (&quot;we&quot;, &quot;us&quot;). By using
        the app, you agree to the practices described below.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Information we collect
        </h2>
        <p className="mt-3 leading-relaxed">
          {project.name} is designed to collect as little personal data as
          possible. Depending on app features, we may collect usage analytics,
          crash reports, or data you voluntarily provide (such as saved
          settings). Replace this section with specifics before publishing to
          Google Play.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          How we use information
        </h2>
        <p className="mt-3 leading-relaxed">
          We use collected information solely to operate, maintain, and improve{" "}
          {project.name}. We do not sell your personal data to third parties.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Data retention &amp; deletion
        </h2>
        <p className="mt-3 leading-relaxed">
          Data is retained only as long as needed to provide the service or
          comply with legal obligations. You may request deletion of your data
          by contacting us.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">Contact</h2>
        <p className="mt-3 leading-relaxed">
          For privacy-related questions about {project.name}, contact{" "}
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
