import { getSiteContent } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

const linkClassName =
  "text-foreground underline-offset-4 hover:underline";

export const noWezZgadnijPrivacyMeta = {
  lastUpdated: "21 grudnia 2026",
  title: "Polityka prywatności No weź zgadnij",
  description:
    "Jak No weź zgadnij przetwarza informacje — lokalne ustawienia gry, analityka i raporty awarii Firebase, bez reklam i zakupów w obecnej wersji.",
} as const;

export function NoWezZgadnijPrivacyPolicy({ locale }: { locale: Locale }) {
  const { owner } = getSiteContent(locale);

  return (
    <div className="mt-10 space-y-8 text-muted-foreground">
      <p className="leading-relaxed">
        Niniejsza polityka prywatności dotyczy aplikacji mobilnej{" "}
        <strong className="text-foreground">No weź zgadnij</strong>{" "}
        („Aplikacja”). Korzystając z Aplikacji, akceptujesz opisane poniżej
        zasady.
      </p>
      <p className="leading-relaxed">
        Wydawca: <strong className="text-foreground">{owner.googlePlayName}</strong>{" "}
        (Ars Cras Patryk Iwasieczko). Kontakt:{" "}
        <a href={`mailto:${owner.email}`} className={linkClassName}>
          {owner.email}
        </a>
        . Pakiet Android:{" "}
        <strong className="text-foreground">com.jordijor.nowezzgadnij</strong>.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">1. Kim jesteśmy</h2>
        <p className="mt-3 leading-relaxed">
          Aplikację wydaje{" "}
          <strong className="text-foreground">{owner.googlePlayName}</strong> /{" "}
          <strong className="text-foreground">Ars Cras Patryk Iwasieczko</strong>.
        </p>
        <p className="mt-3 leading-relaxed">
          Pytania dotyczące prywatności:{" "}
          <a href={`mailto:${owner.email}`} className={linkClassName}>
            {owner.email}
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          2. Jak działa Aplikacja
        </h2>
        <p className="mt-3 leading-relaxed">
          No weź zgadnij to imprezowa gra słowna. Rdzeń rozgrywki (hasła,
          punkty, czas, ustawienia) działa na Twoim urządzeniu.
        </p>
        <p className="mt-3 leading-relaxed">
          Aplikacja może korzystać z internetu w celu:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>analityki użycia,</li>
          <li>raportowania awarii.</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          <strong className="text-foreground">
            Bieżąca wersja (oferta świąteczna):
          </strong>{" "}
          Aplikacja jest darmowa —{" "}
          <strong className="text-foreground">bez reklam</strong> i{" "}
          <strong className="text-foreground">bez zakupów w aplikacji</strong>.
          W ustawieniach może pojawić się opcjonalny zewnętrzny link „postaw
          kawę”; to nie jest zakup Google Play i obsługuje go wyłącznie
          zewnętrzna strona napiwków.
        </p>
        <p className="mt-3 leading-relaxed">
          W Aplikacji <strong className="text-foreground">nie ma</strong>{" "}
          rejestracji konta.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          3. Jakie dane przetwarzamy
        </h2>
        <h3 className="mt-4 text-lg font-medium text-foreground">
          3.1 Dane tylko na urządzeniu
        </h3>
        <p className="mt-3 leading-relaxed">Lokalnie zapisujemy m.in.:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            ustawienia gry (styl gry, czas rundy, dźwięk, czy pokazano
            tutorial, czy zamknięto baner oferty),
          </li>
          <li>ostatnio używane nazwy drużyn,</li>
          <li>
            zapis niedokończonego turnieju (drużyny, wyniki, postęp rund —
            tylko na urządzeniu).
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Te dane pozostają na urządzeniu, chyba że zrobisz kopię zapasową /
          przeniesiesz dane narzędziami systemu lub konta Google.
        </p>

        <h3 className="mt-4 text-lg font-medium text-foreground">
          3.2 Analityka i awarie
        </h3>
        <p className="mt-3 leading-relaxed">
          Korzystamy z{" "}
          <strong className="text-foreground">Firebase Analytics</strong> oraz{" "}
          <strong className="text-foreground">Firebase Crashlytics</strong>{" "}
          (Google). Usługi te mogą przetwarzać:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            wersję aplikacji, model urządzenia, system, język, kraj/region
            (jak podaje SDK),
          </li>
          <li>anonimowe lub pseudonimowe identyfikatory instancji aplikacji,</li>
          <li>
            zdarzenia użycia, np.: otwarcie aplikacji, tryb gry, styl gry,
            kategoria, start i koniec rundy (zagregowany wynik i liczba
            pominięć —{" "}
            <strong className="text-foreground">bez</strong> nazw drużyn),
          </li>
          <li>logi awarii i dane diagnostyczne.</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Służą do zrozumienia popularności kategorii i trybów, naprawy błędów
          oraz rozwoju Aplikacji.{" "}
          <strong className="text-foreground">Nie zbieramy celowo</strong>{" "}
          imienia, adresu e-mail ani kontaktów poprzez analitykę gry.
        </p>

        <h3 className="mt-4 text-lg font-medium text-foreground">
          3.3 Reklamy i zakupy
        </h3>
        <p className="mt-3 leading-relaxed">
          <strong className="text-foreground">Bieżąca wersja</strong> Aplikacji{" "}
          <strong className="text-foreground">nie wyświetla reklam</strong> i{" "}
          <strong className="text-foreground">
            nie oferuje zakupów w aplikacji
          </strong>
          . W tym buildzie <strong className="text-foreground">nie używamy</strong>{" "}
          AdMob ani Google Play Billing.
        </p>
        <p className="mt-3 leading-relaxed">
          Jeśli przyszła wersja przywróci reklamy lub płatne funkcje, ta
          polityka zostanie zaktualizowana przed ich wdrożeniem.
        </p>

        <h3 className="mt-4 text-lg font-medium text-foreground">
          3.4 Sprzedaż danych
        </h3>
        <p className="mt-3 leading-relaxed">
          <strong className="text-foreground">Nie sprzedajemy</strong> Twoich
          danych osobowych.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          4. Podstawy przetwarzania (EOG / UK, gdy dotyczy)
        </h2>
        <p className="mt-3 leading-relaxed">
          W zależności od regionu przetwarzanie może opierać się na:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">
              umowie / świadczeniu usługi
            </strong>{" "}
            — udostępnienie gry,
          </li>
          <li>
            <strong className="text-foreground">
              prawnie uzasadnionym interesie
            </strong>{" "}
            — analityka i awarie (stabilność i rozwój).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          5. Okres przechowywania
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            ustawienia lokalne: do wyczyszczenia danych aplikacji lub
            odinstalowania,
          </li>
          <li>
            analityka i awarie: zgodnie z retencją Firebase / Google.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          6. Twoje prawa i wybory
        </h2>
        <p className="mt-3 leading-relaxed">Możesz m.in.:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>zmieniać ustawienia w Aplikacji,</li>
          <li>
            wyczyścić dane w ustawieniach Androida lub odinstalować Aplikację,
          </li>
          <li>
            napisać w sprawie praw (dostęp, usunięcie, sprzeciw itd., gdy
            przysługują):{" "}
            <a href={`mailto:${owner.email}`} className={linkClassName}>
              {owner.email}
            </a>.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          W EOG / UK możesz też skontaktować się z organem ochrony danych.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">7. Dzieci</h2>
        <p className="mt-3 leading-relaxed">
          Aplikacja ma charakter ogólny (impreza). Nie jest skierowana do
          dzieci poniżej 13. roku życia (lub wyższego wieku wymaganego w Twoim
          kraju). Nie korzystaj z Aplikacji, jeśli nie masz wymaganego wieku.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          8. Usługi zewnętrzne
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
                <td className="py-3">Analityka</td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">Firebase Crashlytics</td>
                <td className="py-3">Raporty awarii</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 leading-relaxed">
          Do danych przetwarzanych przez te usługi stosują się ich polityki
          prywatności.
        </p>
        <p className="mt-3 leading-relaxed">
          Opcjonalny link napiwku (
          <a
            href="https://buycoffee.to/jordijor"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            buycoffee.to/jordijor
          </a>
          ) otwiera się w zewnętrznej przeglądarce i podlega zasadom tej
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
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          9. Języki i przyszłe aktualizacje
        </h2>
        <p className="mt-3 leading-relaxed">
          Ta sama aplikacja Android może później dostać dodatkowe języki.
          Polityka obejmuje <strong className="text-foreground">No weź zgadnij</strong>{" "}
          oraz lokalizowane tytuły w sklepie u tego samego wydawcy, o ile nie
          opublikujemy osobnego adresu polityki.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">10. Zmiany</h2>
        <p className="mt-3 leading-relaxed">
          Politykę możemy aktualizować przy zmianie funkcji. Zmieni się data
          „Ostatnia aktualizacja”. Istotne zmiany mogą też pojawić się w
          karcie sklepu lub w Aplikacji.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">11. Kontakt</h2>
        <p className="mt-3 leading-relaxed">
          E-mail:{" "}
          <a href={`mailto:${owner.email}`} className={linkClassName}>
            {owner.email}
          </a>
        </p>
        <p className="mt-3 leading-relaxed">
          Nazwa wydawcy w Google Play: {owner.googlePlayName}
        </p>
      </section>
    </div>
  );
}
