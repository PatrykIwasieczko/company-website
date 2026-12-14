import { getSiteContent } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

const linkClassName =
  "text-foreground underline-offset-4 hover:underline";

export const upkeepPrivacyMeta = {
  lastUpdated: "11 grudnia 2026",
  title: "Polityka prywatności Upkeep",
  description:
    "Jak Upkeep przetwarza informacje — dane lokalne o rzeczach, opcjonalne powiadomienia, kopie zapasowe, które eksportujesz, oraz awarie/diagnostyka Firebase.",
} as const;

export function UpkeepPrivacyPolicy({ locale }: { locale: Locale }) {
  const { owner } = getSiteContent(locale);

  return (
    <div className="mt-10 space-y-8 text-muted-foreground">
      <p className="leading-relaxed">
        Niniejsza Polityka prywatności opisuje, w jaki sposób{" "}
        <strong className="text-foreground">Upkeep</strong> (&quot;Aplikacja&quot;),
        tworzona przez{" "}
        <strong className="text-foreground">{owner.googlePlayName}</strong>{" "}
        (&quot;my&quot;, &quot;nas&quot; lub &quot;deweloper&quot;), przetwarza
        informacje podczas korzystania z Aplikacji na Androidzie (i później na
        innych platformach, jeśli zostaną opublikowane).
      </p>
      <p className="leading-relaxed">
        Upkeep to osobista aplikacja do opieki nad rzeczami i zobowiązaniami.
        Śledzisz aktywa i cykliczne harmonogramy opieki (np. samochód, kocioł,
        paszport, termin podatkowy), możesz otrzymywać opcjonalne codzienne
        przypomnienie oraz prowadzić lekką historię serwisową z opcjonalnymi
        notatkami o koszcie po wykonaniu pracy.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">1. Podsumowanie</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            W obecnej wersji Aplikacji <strong className="text-foreground">nie</strong>{" "}
            tworzymy kont użytkowników.
          </li>
          <li>
            Twoje aktywa, harmonogramy i historia są domyślnie przechowywane{" "}
            <strong className="text-foreground">na urządzeniu</strong>.
          </li>
          <li>
            <strong className="text-foreground">Nie</strong> wyświetlamy reklam i{" "}
            <strong className="text-foreground">nie</strong> sprzedajemy Twoich
            danych osobowych.
          </li>
          <li>
            Aplikacja może wysyłać{" "}
            <strong className="text-foreground">raporty awarii</strong> oraz{" "}
            <strong className="text-foreground">ograniczoną diagnostykę /
            analitykę</strong>{" "}
            do Firebase (Google), aby utrzymać stabilność i zrozumieć zgrubne
            użycie — nie treść Twoich aktywów ani notatek.
          </li>
          <li>
            Kopie zapasowe to{" "}
            <strong className="text-foreground">inicjowane przez Ciebie</strong>{" "}
            eksporty, które sam udostępniasz; nie przesyłamy automatycznie Twojej
            bazy danych.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          2. Informacje przechowywane na urządzeniu
        </h2>
        <p className="mt-3 leading-relaxed">
          Aplikacja przechowuje poniższe dane{" "}
          <strong className="text-foreground">lokalnie</strong> na telefonie
          (baza SQLite i preferencje aplikacji):
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-4 font-medium text-foreground">Dane</th>
                <th className="py-2 font-medium text-foreground">Cel</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">
                  Aktywa (nazwy, kategorie, opcjonalna gwarancja / wygaśnięcie /
                  szczegóły)
                </td>
                <td className="py-3">
                  Aby śledzić to, co posiadasz, i powiązane zobowiązania
                </td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">
                  Harmonogramy konserwacji (terminy, reguły powtórzeń,
                  priorytety, preferencje przypomnień)
                </td>
                <td className="py-3">
                  Aby ekran główny i przeglądy wiedziały, co wymaga opieki
                </td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">
                  Historia wykonania (opcjonalne notatki, koszt, licznik,
                  wykonawca)
                </td>
                <td className="py-3">
                  Dziennik serwisowy i opcjonalna świadomość wydatków na
                  urządzeniu
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-3 pr-4">
                  Ustawienia (powiadomienia, godzina przeglądu, wskazówki
                  onboarding / backup)
                </td>
                <td className="py-3">Aby zapamiętać Twoje preferencje</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed">
          Te informacje pozostają na urządzeniu, chyba że{" "}
          <strong className="text-foreground">Ty</strong> wyeksportujesz kopię
          zapasową lub udostępnisz plik. Odinstalowanie Aplikacji lub
          wyczyszczenie jej pamięci usuwa dane lokalne. Nie mamy zdalnego
          dostępu do lokalnej bazy.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          3. Informacje, które możemy otrzymywać przez Firebase
        </h2>
        <p className="mt-3 leading-relaxed">
          Aplikacja korzysta z usług Google Firebase:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">Firebase Crashlytics</strong> —
            raporty awarii i błędów (stack trace, informacje o urządzeniu/OS,
            wersja Aplikacji), abyśmy mogli naprawiać błędy. Zbieranie jest
            przewidziane dla buildów produkcyjnych.
          </li>
          <li>
            <strong className="text-foreground">Firebase Analytics</strong> —
            ograniczone zdarzenia bez treści (np. że Aplikacja się otworzyła lub
            użyto funkcji). Projektujemy zdarzenia tak, by{" "}
            <strong className="text-foreground">nie</strong> zawierały nazw
            aktywów, notatek, kosztów ani innej treści, którą wpisujesz.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Google przetwarza te dane jako dostawca usług zgodnie ze swoimi
          politykami. Zobacz{" "}
          <a
            href="https://policies.google.com/privacy"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            Politykę prywatności Google
          </a>{" "}
          oraz{" "}
          <a
            href="https://firebase.google.com/support/privacy"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            Prywatność i bezpieczeństwo Firebase
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">4. Uprawnienia</h2>
        <p className="mt-3 leading-relaxed">
          W zależności od platformy Aplikacja może prosić o:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">Powiadomienia</strong> —
            opcjonalne codzienne przypomnienia o opiece, która jest do wykonania.
            Możesz wyłączyć przeglądy w Ustawieniach.
          </li>
          <li>
            <strong className="text-foreground">Dokładne alarmy / harmonogram</strong>{" "}
            (Android) — aby dostarczyć przegląd o wybranej godzinie, gdy
            platforma tego wymaga.
          </li>
          <li>
            <strong className="text-foreground">Udostępnianie / pliki</strong> —
            tylko gdy eksportujesz lub importujesz wybrany przez Ciebie plik
            JSON kopii zapasowej.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          W obecnej wersji Aplikacja nie prosi o kontakty, dokładną lokalizację,
          mikrofon ani aparat.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          5. Kopie zapasowe, które eksportujesz
        </h2>
        <p className="mt-3 leading-relaxed">
          Eksport tworzy plik JSON na urządzeniu i otwiera systemowy arkusz
          udostępniania. Gdzie go wyślesz (e-mail, dysk w chmurze, komunikator)
          zależy od{" "}
          <strong className="text-foreground">Ciebie</strong> i warunków tej
          usługi. Import zastępuje wszystkie lokalne dane Aplikacji treścią
          wybranego pliku.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          6. Przyszłe funkcje (synchronizacja w chmurze / Premium)
        </h2>
        <p className="mt-3 leading-relaxed">
          Późniejsza wersja może oferować opcjonalną synchronizację w chmurze,
          konta lub płatne funkcje Premium (np. przywracanie na wielu
          urządzeniach lub współdzielenie w gospodarstwie). Jeśli je dodamy,
          zaktualizujemy tę Politykę prywatności oraz ujawnienia bezpieczeństwa
          danych w sklepie przed lub w momencie ich wprowadzenia.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          7. Prywatność dzieci
        </h2>
        <p className="mt-3 leading-relaxed">
          Aplikacja nie jest skierowana do dzieci. Nie zbieramy świadomie danych
          osobowych dzieci. Jeśli uważasz, że dziecko przesłało nam dane
          osobowe e-mailem, skontaktuj się z nami — usuniemy je.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">8. Bezpieczeństwo danych</h2>
        <p className="mt-3 leading-relaxed">
          Dane lokalne chroni normalne zabezpieczenie urządzenia (ekran blokady,
          piaskownica systemu). Ruch awarii i analityki korzysta z zabezpieczeń
          Firebase / Google. Żadna metoda przechowywania ani transmisji nie jest
          w 100% bezpieczna; chroń urządzenie jak przy każdej aplikacji z
          osobistymi notatkami.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          9. Zmiany tej polityki
        </h2>
        <p className="mt-3 leading-relaxed">
          Możemy od czasu do czasu aktualizować tę Politykę prywatności. Data
          &quot;Ostatnia aktualizacja&quot; na górze zmieni się wtedy. Dalsze
          korzystanie z Aplikacji po aktualizacji oznacza akceptację zmienionej
          polityki. Przy istotnych zmianach możemy też wspomnieć o nich w opisie
          w sklepie, gdy to praktyczne.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">10. Twoje wybory</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Wyłącz powiadomienia w{" "}
            <strong className="text-foreground">Ustawieniach</strong> lub w
            ustawieniach systemu.
          </li>
          <li>
            Wyeksportuj kopię zapasową przed wyczyszczeniem danych, zmianą
            telefonu lub odinstalowaniem.
          </li>
          <li>
            Usuń dane lokalne, czyszcząc pamięć Aplikacji lub ją odinstalowując.
          </li>
          <li>
            Skontaktuj się z nami (poniżej) w sprawach prywatności lub żądań
            usunięcia informacji, które do nas napisałeś.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">11. Kontakt</h2>
        <p className="mt-3 leading-relaxed">
          W sprawach prywatności dotyczących Upkeep napisz:
        </p>
        <ul className="mt-3 list-none space-y-2 leading-relaxed">
          <li>
            <strong className="text-foreground">E-mail:</strong>{" "}
            <a href={`mailto:${owner.email}`} className={linkClassName}>
              {owner.email}
            </a>
          </li>
          <li>
            <strong className="text-foreground">Deweloper:</strong>{" "}
            {owner.googlePlayName}
          </li>
          <li>
            <strong className="text-foreground">Aplikacja:</strong> Upkeep
            (Google Play)
          </li>
          <li>
            <strong className="text-foreground">Pakiet:</strong>{" "}
            com.jordijor.upkeep
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          12. Uwaga prawna
        </h2>
        <p className="mt-3 leading-relaxed">
          Ta polityka wyjaśnia, jak Upkeep przetwarza informacje. Nie stanowi
          porady prawnej. Jeśli potrzebujesz formalnej oceny prawnej dla swojej
          jurysdykcji, skonsultuj się z wykwalifikowanym specjalistą.
        </p>
      </section>
    </div>
  );
}
