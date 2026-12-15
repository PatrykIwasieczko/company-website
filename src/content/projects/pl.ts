import type { Project } from "../types";

export const projectsPl: Project[] = [
  {
    slug: "upkeep",
    name: "Upkeep",
    shortDescription:
      "Offlineowa opieka nad tym, co posiadasz — rzeczy, harmonogramy konserwacji, przypomnienia i lekka historia serwisowa.",
    fullDescription:
      "Upkeep to osobisty system opieki nad rzeczami i zobowiązaniami. Śledź to, co ważne — samochód, kocioł, paszport, termin podatkowy — z konkretnymi datami i powtórzeniami w kalendarzu. Ekran główny pokazuje, co wymaga uwagi; opcjonalny dzienny przegląd przypomina bez spamu zadaniami. Po wykonaniu pracy możesz zapisać notatki, koszt i wykonawcę, a na Historii zobaczysz proste podsumowanie wydatków. Dane zostają na urządzeniu; w każdej chwili wyeksportujesz kopię JSON. Premium z synchronizacją w chmurze jest planowane później — darmowy rdzeń pozostaje pełną lokalną aplikacją.",
    image: "/projects/upkeep-icon.png",
    imageAlt: "Podgląd aplikacji Upkeep",
    tags: ["Android", "Flutter", "Produktywność"],
    status: "in-development",
  },
  {
    slug: "flowbit",
    name: "Flowbit",
    shortDescription:
      "Własne timery interwałowe na siłownię, rozciąganie i każdą pracę w powtarzalnych cyklach.",
    fullDescription:
      "Flowbit to skupiona aplikacja timerowa dla osób pracujących w interwałach — na siłowni, przy rozciąganiu, w rundach HIIT albo przy każdej powtarzalnej pracy podzielonej na bloki czasu. Ustaw okresy pracy i odpoczynku, zapisuj ulubione rutyny i pozwól aplikacji trzymać rytm, żebyś mógł zostać w strefie. Bez zbędnych elementów i rozpraszaczy — czysty timing, gdy liczy się powtórzenie.",
    image: "/projects/flowbit-icon.png",
    imageAlt: "Podgląd aplikacji Flowbit",
    tags: ["Android", "Timery", "Fitness"],
    status: "in-development",
  },
  {
    slug: "no-wez-zgadnij",
    name: "No weź zgadnij",
    shortDescription:
      "Imprezowa gra w zgadywanie, w której niejasne wskazówki, szalone interpretacje i grupowy chaos czynią każdą rundę nieprzewidywalną.",
    fullDescription:
      "No weź zgadnij to towarzyska gra w zgadywanie na wieczory ze znajomymi. Jeden gracz daje wskazówki — często niejasne, często absurdalne — a reszta ściga się, by odgadnąć odpowiedź przed końcem czasu. Zabawa tkwi w nieporozumieniach: w pół zrozumianych hintach, pewnych siebie błędnych strzałach i momentach, gdy ktoś krzyczy odpowiedź, której nikt się nie spodziewał. Łatwa do ogarnięcia, głośna w grze i za każdym razem inna, gdy zbierze się grupa.",
    image: "/projects/no-wez-zgadnij-icon.png",
    imageAlt: "Podgląd aplikacji No weź zgadnij",
    tags: ["Android", "Gra imprezowa", "Multiplayer"],
    status: "in-development",
  },
];
