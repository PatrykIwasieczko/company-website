import { getSiteContent } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

const linkClassName =
  "text-foreground underline-offset-4 hover:underline";

export const noWezZgadnijPrivacyMeta = {
  lastUpdated: "14 grudnia 2026",
  title: "Polityka prywatności No weź zgadnij",
  description:
    "Jak No weź zgadnij przetwarza informacje — lokalne ustawienia gry, analityka i raporty awarii Firebase, bez reklam i zakupów w obecnej wersji.",
} as const;

export function NoWezZgadnijPrivacyPolicy({ locale }: { locale: Locale }) {
  const { owner } = getSiteContent(locale);

  return (
    <div className="mt-10 space-y-8 text-muted-foreground">
      <p className="leading-relaxed">
        Niniejsza Polityka prywatności opisuje, w jaki sposób{" "}
        <strong className="text-foreground">No weź zgadnij</strong>{" "}
        (&quot;Aplikacja&quot;), publikowana przez{" "}
        <strong className="text-foreground">{owner.googlePlayName}</strong> /{" "}
        <strong className="text-foreground">Ars Cras Patryk Iwasieczko</strong>{" "}
        (&quot;my&quot;, &quot;nas&quot; lub &quot;deweloper&quot;), przetwarza
        informacje podczas korzystania z Aplikacji na Androidzie.
      </p>
      <p className="leading-relaxed">
        No weź zgadnij to imprezowa gra słowna. Główna rozgrywka (słowa, wyniki,
        timery, ustawienia) działa na urządzeniu. Obecne wydanie to promocja
        noworoczna: Aplikacja jest darmowa,{" "}
        <strong className="text-foreground">bez reklam</strong> i{" "}
        <strong className="text-foreground">bez zakupów w aplikacji</strong>.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">1. Podsumowanie</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">Nie</strong> tworzymy kont
            użytkowników w Aplikacji.
          </li>
          <li>
            Ustawienia gry, nazwy drużyn i ewentualny zapis trwającego turnieju
            są przechowywane{" "}
            <strong className="text-foreground">na urządzeniu</strong>.
          </li>
          <li>
            Obecna wersja ma{" "}
            <strong className="text-foreground">brak reklam</strong> i{" "}
            <strong className="text-foreground">brak zakupów Google Play</strong>
            . W ustawieniach może pojawić się opcjonalny zewnętrzny link na napiwek
            (&quot;buy me a coffee&quot;); to nie jest zakup w aplikacji.
          </li>
          <li>
            Aplikacja może korzystać z internetu na potrzeby{" "}
            <strong className="text-foreground">Firebase Analytics</strong> oraz{" "}
            <strong className="text-foreground">Firebase Crashlytics</strong>,
            abyśmy rozumieli zgrubne użycie i naprawiali awarie.
          </li>
          <li>
            <strong className="text-foreground">Nie</strong> sprzedajemy Twoich
            danych osobowych.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          2. Informacje przechowywane na urządzeniu
        </h2>
        <p className="mt-3 leading-relaxed">
          Przechowujemy lokalnie na urządzeniu (np. w preferencjach):
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            ustawienia gry (styl gry, czas rundy, dźwięk, czy widziano
            samouczek, czy odrzucono baner promo),
          </li>
          <li>ostatnio używane nazwy drużyn,</li>
          <li>
            migawkę trwającego turnieju (drużyny, wyniki, postęp rund —
            tylko na urządzeniu).
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Te dane pozostają na urządzeniu, chyba że zrobisz kopię zapasową lub
          przeniesiesz urządzenie narzędziami systemu albo konta Google.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          3. Analityka i raporty awarii
        </h2>
        <p className="mt-3 leading-relaxed">
          Korzystamy z <strong className="text-foreground">Firebase Analytics</strong>{" "}
          oraz <strong className="text-foreground">Firebase Crashlytics</strong>{" "}
          (Google). Te usługi mogą przetwarzać:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            wersję aplikacji, model urządzenia, wersję systemu, język oraz
            kraj/region (jak podaje SDK),
          </li>
          <li>anonimowe lub pseudonimowe identyfikatory instancji aplikacji,</li>
          <li>
            zdarzenia użycia, takie jak otwarcie aplikacji, tryb gry, styl gry,
            kategoria, start lub koniec rundy (w tym zbiorczy wynik i liczbę
            pominięć — <strong className="text-foreground">nie</strong> nazwy
            drużyn),
          </li>
          <li>logi awarii i informacje diagnostyczne.</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          <strong className="text-foreground">Nie</strong> zbieramy
          celowo Twojego imienia, adresu e-mail ani kontaktów przez analitykę gry.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          4. Reklamy i zakupy
        </h2>
        <p className="mt-3 leading-relaxed">
          <strong className="text-foreground">Obecna wersja</strong> Aplikacji{" "}
          <strong className="text-foreground">nie</strong> wyświetla reklam i{" "}
          <strong className="text-foreground">nie</strong> oferuje zakupów w
          aplikacji. W tym buildzie nie używamy AdMob ani Google Play Billing.
        </p>
        <p className="mt-3 leading-relaxed">
          Jeśli przyszła wersja ponownie wprowadzi reklamy lub funkcje płatne,
          polityka zostanie zaktualizowana przed ich wdrożeniem.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          5. Podstawy prawne (EOG / UK, jeśli dotyczy)
        </h2>
        <p className="mt-3 leading-relaxed">
          W zależności od regionu przetwarzanie może opierać się na umowie /
          świadczeniu usługi (dostarczenie gry) oraz prawnie uzasadnionym
          interesie (analityka i raportowanie awarii w celu utrzymania
          stabilności i ulepszania Aplikacji).
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">6. Retencja</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Ustawienia lokalne: do wyczyszczenia danych aplikacji lub
            odinstalowania.
          </li>
          <li>
            Dane analityki i awarii: zgodnie z ustawieniami retencji Firebase /
            Google.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          7. Twoje wybory i prawa
        </h2>
        <p className="mt-3 leading-relaxed">Możesz:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>zmieniać ustawienia gry w Aplikacji,</li>
          <li>
            wyczyścić dane lokalne w ustawieniach Androida lub przez
            odinstalowanie,
          </li>
          <li>
            skontaktować się z nami w sprawie praw do prywatności (dostęp,
            usunięcie, sprzeciw i podobne, jeśli przysługują).
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Jeśli jesteś w EOG lub UK, możesz też skontaktować się z lokalnym
          organem ochrony danych.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">8. Dzieci</h2>
        <p className="mt-3 leading-relaxed">
          Aplikacja to gra imprezowa dla ogólnej publiczności. Nie jest
          skierowana do dzieci poniżej 13. roku życia (lub wyższego wieku
          minimalnego wymaganego w Twoim kraju). Nie korzystaj z Aplikacji,
          jeśli nie masz wymaganego wieku.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          9. Usługi stron trzecich
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-4 font-medium text-foreground">
                  Usługa
                </th>
                <th className="py-2 font-medium text-foreground">Cel</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">Google Play</td>
                <td className="py-3">Dystrybucja</td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">Firebase Analytics</td>
                <td className="py-3">Analityka użycia</td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">Firebase Crashlytics</td>
                <td className="py-3">Raportowanie awarii</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 leading-relaxed">
          Do danych, które przetwarzają, stosuje się ich polityki prywatności.
          Opcjonalny link na napiwek (np.{" "}
          <a
            href="https://buycoffee.to/jordijor"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            buycoffee.to/jordijor
          </a>
          ) otwiera się w zewnętrznej przeglądarce i podlega warunkom tej
          usługi.
        </p>
        <p className="mt-3 leading-relaxed">
          Zobacz też{" "}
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
            Prywatność Firebase
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">10. Zmiany</h2>
        <p className="mt-3 leading-relaxed">
          Możemy aktualizować tę politykę, gdy zmienią się funkcje. Zmieni się
          data &quot;Ostatnia aktualizacja&quot;. Istotne zmiany mogą też być
          odnotowane w listingach Play Store lub w Aplikacji.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">11. Kontakt</h2>
        <p className="mt-3 leading-relaxed">
          W sprawach prywatności dotyczących No weź zgadnij napisz na{" "}
          <a href={`mailto:${owner.email}`} className={linkClassName}>
            {owner.email}
          </a>
          . Nazwa wydawcy w Play Console: {owner.googlePlayName}.
        </p>
      </section>
    </div>
  );
}
