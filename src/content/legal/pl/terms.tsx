import type { Project, SiteContent } from "@/content/types";

export const termsMeta = {
  lastUpdated: "13 lipca 2026",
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
        Niniejszy regulamin określa zasady korzystania z aplikacji{" "}
        {project.name} udostępnianej przez {company.name}. Pobierając lub
        używając aplikacji, akceptujesz te warunki.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Korzystanie z aplikacji
        </h2>
        <p className="mt-3 leading-relaxed">
          Możesz używać {project.name} do celów osobistych, niekomercyjnych, o
          ile nie wskazano inaczej. Zobowiązujesz się nie nadużywać aplikacji,
          nie próbować jej reverse engineerować ani nie używać jej w sposób
          naruszający obowiązujące prawo.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">Wyłączenie odpowiedzialności</h2>
        <p className="mt-3 leading-relaxed">
          {project.name} jest udostępniana &quot;tak jak jest&quot;, bez
          jakichkolwiek gwarancji. Nie gwarantujemy nieprzerwanej ani
          bezbłędnej pracy. Korzystasz z aplikacji na własną odpowiedzialność.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Zmiany regulaminu
        </h2>
        <p className="mt-3 leading-relaxed">
          Możemy od czasu do czasu aktualizować te warunki. Dalsze korzystanie z{" "}
          {project.name} po opublikowaniu zmian oznacza ich akceptację.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">Kontakt</h2>
        <p className="mt-3 leading-relaxed">
          W sprawach dotyczących regulaminu napisz na{" "}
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
