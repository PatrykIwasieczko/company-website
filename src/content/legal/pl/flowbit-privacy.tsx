import { getSiteContent } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

const linkClassName =
  "text-foreground underline-offset-4 hover:underline";

export const flowbitPrivacyMeta = {
  lastUpdated: "29 lipca 2026",
  title: "Polityka prywatności FlowBit",
  description:
    "Jak FlowBit przetwarza informacje na Androidzie i iOS — bez kont, bez reklam, dane treningów tylko lokalnie.",
} as const;

export function FlowbitPrivacyPolicy({ locale }: { locale: Locale }) {
  const { owner } = getSiteContent(locale);

  return (
    <div className="mt-10 space-y-8 text-muted-foreground">
      <p className="leading-relaxed">
        Niniejsza Polityka prywatności opisuje, w jaki sposób{" "}
        <strong className="text-foreground">FlowBit</strong> (&quot;Aplikacja&quot;),
        tworzona przez{" "}
        <strong className="text-foreground">{owner.googlePlayName}</strong>{" "}
        (&quot;my&quot;, &quot;nas&quot; lub &quot;deweloper&quot;), przetwarza
        informacje podczas korzystania z Aplikacji na Androidzie lub iOS.
      </p>
      <p className="leading-relaxed">
        FlowBit to timer treningów interwałowych. Możesz tworzyć i uruchamiać
        timed workouts, zapisywać własne plany na urządzeniu oraz opcjonalnie
        odblokować FlowBit Pro przez zakup w aplikacji.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">1. Podsumowanie</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">Nie</strong> tworzymy kont
            użytkowników.
          </li>
          <li>
            <strong className="text-foreground">Nie</strong> zbieramy danych
            osobowych do reklam, analityki ani profilowania.
          </li>
          <li>
            Plany treningowe i ustawienia są przechowywane{" "}
            <strong className="text-foreground">tylko na Twoim urządzeniu</strong>.
          </li>
          <li>
            Zakupy obsługuje{" "}
            <strong className="text-foreground">Google Play</strong> lub{" "}
            <strong className="text-foreground">Apple App Store</strong>, a nie
            nasze serwery.
          </li>
          <li>
            Aplikacja <strong className="text-foreground">nie</strong> zawiera
            zewnętrznych SDK analityki, reklam ani raportowania awarii.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          2. Informacji, których nie zbieramy
        </h2>
        <p className="mt-3 leading-relaxed">
          FlowBit <strong className="text-foreground">nie</strong> zbiera,
          nie przesyła, nie sprzedaje ani nie wynajmuje:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Imienia, adresu e-mail, numeru telefonu ani adresu pocztowego (chyba
            że sam napiszesz do nas w sprawie wsparcia)
          </li>
          <li>Dokładnej ani przybliżonej lokalizacji</li>
          <li>
            Zdjęć, kontaktów ani plików z urządzenia (poza pamięcią Aplikacji
            opisaną poniżej)
          </li>
          <li>Danych zdrowotnych lub fitness z innych aplikacji czy sensorów</li>
          <li>Identyfikatorów reklamowych do śledzenia</li>
          <li>Analityki użycia ani profili marketingowych</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Nie ma rejestracji ani synchronizacji treningów w chmurze.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          3. Informacje przechowywane na urządzeniu
        </h2>
        <p className="mt-3 leading-relaxed">
          Aplikacja może przechowywać następujące dane{" "}
          <strong className="text-foreground">lokalnie</strong> na telefonie
          (np. w preferencjach urządzenia):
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
                  Własne plany treningowe (nazwy, kroki, czasy interwałów)
                </td>
                <td className="py-3">
                  Aby plany były dostępne przy kolejnym uruchomieniu Aplikacji
                </td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">
                  Ustawienia (dźwięk, wibracje, odliczanie)
                </td>
                <td className="py-3">Aby zapamiętać Twoje preferencje</td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">Migawka ostatniego treningu</td>
                <td className="py-3">
                  Aby szybko ponowić trening, który ostatnio uruchomiłeś
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-3 pr-4">Status odblokowania FlowBit Pro</td>
                <td className="py-3">
                  Aby zakupione odblokowanie pozostało dostępne po zamknięciu
                  Aplikacji
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed">
          Te informacje pozostają na urządzeniu. Znikają po odinstalowaniu
          Aplikacji lub wyczyszczeniu jej pamięci w ustawieniach urządzenia. Nie
          mamy do nich zdalnego dostępu.
        </p>
        <p className="mt-3 leading-relaxed">
          Dołączone gotowe treningi są częścią pakietu Aplikacji; nie są
          przesyłane z Twojego urządzenia.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">4. Uprawnienia</h2>
        <p className="mt-3 leading-relaxed">
          W zależności od platformy Aplikacja może korzystać z:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">Wibracji / haptyki</strong> —
            opcjonalna informacja zwrotna na koniec interwału lub treningu
            (sterowana w Ustawieniach).
          </li>
          <li>
            <strong className="text-foreground">Podtrzymania ekranu</strong> —
            gdy jesteś na karcie Timera lub trening trwa, Aplikacja utrzymuje
            ekran włączony, aby timer był dokładny. To nie jest ustawienie
            użytkownika.
          </li>
          <li>
            <strong className="text-foreground">Płatności sklepu</strong> —
            Google Play / App Store obsługują zakupy i przywracanie FlowBit Pro.
            Aplikacja nie wysyła Twoich planów treningowych na nasze serwery.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Dźwięki i sygnały odliczania używają krótkich plików audio dołączonych
          do Aplikacji (odtwarzanych na urządzeniu), gdy dźwięk jest włączony w
          Ustawieniach. Treningi zawsze zaczynają się krótkim odliczaniem 3-2-1.
          Opcjonalne odliczanie przed końcem bloku można włączyć lub wyłączyć w
          Ustawieniach.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          5. Zakupy w aplikacji i strony trzecie
        </h2>
        <p className="mt-3 leading-relaxed">
          FlowBit Pro to jednorazowy (niekonsumowalny) zakup w aplikacji, który
          odblokowuje m.in. nieograniczoną liczbę zapisanych planów i pełną
          bibliotekę presetów.
        </p>
        <p className="mt-3 leading-relaxed">
          Zakupy i przywracanie obsługują:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">Google Play Billing</strong> na
            Androidzie
          </li>
          <li>
            <strong className="text-foreground">Apple In-App Purchase</strong> na
            iOS
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Dane płatności (np. numery kart) przetwarza Google lub Apple zgodnie z
          własnymi politykami prywatności. Nie otrzymujemy pełnych danych karty.
          Możemy jedynie dowiedzieć się, że zakup się udał, aby Aplikacja
          odblokowała Pro na urządzeniu.
        </p>
        <p className="mt-3 leading-relaxed">
          Istotne polityki (dla odniesienia):
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <a
              href="https://policies.google.com/privacy"
              className={linkClassName}
              target="_blank"
              rel="noopener noreferrer"
            >
              Polityka prywatności Google
            </a>
          </li>
          <li>
            <a
              href="https://www.apple.com/legal/privacy/"
              className={linkClassName}
              target="_blank"
              rel="noopener noreferrer"
            >
              Polityka prywatności Apple
            </a>
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Poza rozliczeniami sklepu FlowBit nie udostępnia danych Aplikacji
          firmom reklamowym ani analitycznym.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          6. Prywatność dzieci
        </h2>
        <p className="mt-3 leading-relaxed">
          Aplikacja to ogólne narzędzie timerowe do treningu. Nie zbieramy
          świadomie danych osobowych dzieci. Ponieważ nie prowadzimy kont ani
          nie zbieramy danych osobowych przez Aplikację, nie staramy się
          identyfikować wieku użytkowników. Jeśli uważasz, że dziecko przekazało
          nam dane osobowe e-mailem, skontaktuj się z nami — usuniemy je.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">7. Bezpieczeństwo danych</h2>
        <p className="mt-3 leading-relaxed">
          Dane lokalne chroni normalne zabezpieczenie urządzenia (ekran blokady,
          piaskownica systemu). Nie prowadzimy backendu FlowBit przechowującego
          Twoje treningi. Żadna metoda przechowywania nie jest w 100%
          bezpieczna; chroń urządzenie jak przy każdej aplikacji.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          8. Zmiany tej polityki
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
        <h2 className="text-xl font-medium text-foreground">9. Twoje wybory</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Włączaj lub wyłączaj dźwięk, wibracje i odliczanie w{" "}
            <strong className="text-foreground">Ustawieniach</strong>.
          </li>
          <li>
            Usuń zapisane plany w Aplikacji, odrzuć Ostatni bieg na karcie
            Timera albo wyczyść pamięć Aplikacji / odinstaluj, by usunąć dane
            lokalne.
          </li>
          <li>
            Zarządzaj zakupami lub proś o zwroty przez Google Play albo App
            Store zgodnie z ich zasadami.
          </li>
          <li>Skontaktuj się z nami (poniżej) w sprawach prywatności.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">10. Kontakt</h2>
        <p className="mt-3 leading-relaxed">
          W sprawach prywatności dotyczących FlowBit napisz:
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
            <strong className="text-foreground">Aplikacja:</strong> FlowBit
            (Google Play / Apple App Store)
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          11. Uwaga prawna
        </h2>
        <p className="mt-3 leading-relaxed">
          Ta polityka wyjaśnia, jak FlowBit przetwarza informacje. Nie stanowi
          porady prawnej. Jeśli potrzebujesz formalnej oceny prawnej dla swojej
          jurysdykcji, skonsultuj się z wykwalifikowanym specjalistą.
        </p>
      </section>
    </div>
  );
}
