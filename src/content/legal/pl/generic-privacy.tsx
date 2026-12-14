import type { Project, SiteContent } from "@/content/types";

export const genericPrivacyMeta = {
  lastUpdated: "13 lipca 2026",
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
        Niniejsza polityka prywatności dotyczy aplikacji mobilnej {project.name}{" "}
        publikowanej przez {company.name} (&quot;my&quot;, &quot;nas&quot;).
        Korzystając z aplikacji, akceptujesz opisane poniżej zasady.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Jakie informacje zbieramy
        </h2>
        <p className="mt-3 leading-relaxed">
          {project.name} jest zaprojektowana tak, by zbierać jak najmniej danych
          osobowych. W zależności od funkcji aplikacji możemy zbierać analitykę
          użycia, raporty awarii lub dane, które dobrowolnie podasz (np.
          zapisane ustawienia). Przed publikacją w Google Play uzupełnij tę
          sekcję konkretami.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Jak wykorzystujemy informacje
        </h2>
        <p className="mt-3 leading-relaxed">
          Wykorzystujemy zebrane informacje wyłącznie do działania, utrzymania i
          ulepszania {project.name}. Nie sprzedajemy Twoich danych osobowych
          stronom trzecim.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Przechowywanie i usuwanie danych
        </h2>
        <p className="mt-3 leading-relaxed">
          Dane są przechowywane tylko tak długo, jak jest to potrzebne do
          świadczenia usługi lub spełnienia obowiązków prawnych. Możesz
          poprosić o usunięcie swoich danych, kontaktując się z nami.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">Kontakt</h2>
        <p className="mt-3 leading-relaxed">
          W sprawach prywatności dotyczących {project.name} napisz na{" "}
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
