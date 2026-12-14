import type { SiteContent } from "@/content/types";

export const sitePrivacyMeta = {
  lastUpdated: "July 13, 2026",
  title: "Privacy Policy",
  description: "Privacy policy for Ars Cras Patryk Iwasieczko products and website.",
} as const;

export function SitePrivacyPolicy({
  company,
  owner,
}: {
  company: SiteContent["company"];
  owner: SiteContent["owner"];
}) {
  return (
    <div className="prose prose-neutral mt-10 max-w-none space-y-6 text-muted-foreground dark:prose-invert">
      <p>
        This privacy policy describes how {company.name} (&quot;we&quot;,
        &quot;us&quot;) collects, uses, and protects information when you use
        our website and mobile applications.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Information we collect
        </h2>
        <p className="mt-3">
          The specific data collected depends on each product. Generally, we
          aim to collect only what is necessary to provide and improve our
          services. Replace this section with details specific to your apps.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          How we use information
        </h2>
        <p className="mt-3">
          We use collected information to operate our products, respond to
          support requests, fix bugs, and improve user experience. We do not
          sell personal data to third parties.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">Contact</h2>
        <p className="mt-3">
          For privacy-related questions, contact us at{" "}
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
