import type { SiteContent } from "@/content/types";

export const sitePrivacyMeta = {
  lastUpdated: "13 lipca 2026",
  title: "Polityka prywatności",
  description:
    "Polityka prywatności produktów i strony Ars Cras Patryk Iwasieczko.",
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
        Niniejsza polityka prywatności opisuje, w jaki sposób {company.name}{" "}
        (&quot;my&quot;, &quot;nas&quot;) zbiera, wykorzystuje i chroni informacje
        podczas korzystania z naszej strony internetowej i aplikacji mobilnych.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Jakie informacje zbieramy
        </h2>
        <p className="mt-3">
          Zakres danych zależy od konkretnego produktu. Co do zasady zbieramy
          tylko to, co jest niezbędne do świadczenia i ulepszania usług. Przed
          publikacją uzupełnij tę sekcję szczegółami właściwymi dla aplikacji.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          Jak wykorzystujemy informacje
        </h2>
        <p className="mt-3">
          Wykorzystujemy zebrane informacje do działania produktów, odpowiedzi
          na zgłoszenia wsparcia, naprawy błędów i poprawy doświadczenia
          użytkownika. Nie sprzedajemy danych osobowych stronom trzecim.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">Kontakt</h2>
        <p className="mt-3">
          W sprawach związanych z prywatnością skontaktuj się z nami pod adresem{" "}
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
