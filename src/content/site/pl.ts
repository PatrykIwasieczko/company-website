import type { SiteContent } from "../types";

export const siteContentPl: SiteContent = {
  company: {
    name: "Ars Cras Patryk Iwasieczko",
    tagline: "Tworzę przemyślane produkty cyfrowe",
    description:
      "Niezależne studio oprogramowania skupione na aplikacjach mobilnych i webowych, które rozwiązują realne problemy.",
  },
  owner: {
    name: "Patryk Iwasieczko",
    role: "Założyciel i programista",
    bio: "Programista z pasją do czystych, przyjaznych użytkownikowi aplikacji. Tworzę i publikuję komercyjne produkty na platformach mobilnych i webowych.",
    email: "patryk.iwasieczko@gmail.com",
    googlePlayName: "Jordi_Jor",
    location: "Polska",
  },
  navigation: [
    { label: "O mnie", href: "#about" },
    { label: "Projekty", href: "#projects" },
    { label: "Kontakt", href: "#contact" },
  ],
  about: {
    heading: "O mnie",
    paragraphs: [
      "Jestem Patryk Iwasieczko, niezależny programista tworzący komercyjne produkty programistyczne pod marką Ars Cras. Skupiam się na praktycznych narzędziach, które są proste w użyciu i niezawodne w produkcji.",
      "Ta strona prezentuje moje aktywne i nadchodzące projekty. Każdy produkt projektuję, rozwijam i utrzymuję od A do Z — od koncepcji, przez wydanie, po dalsze aktualizacje.",
    ],
    highlights: [
      "Aplikacje mobilne (Android i cross-platform)",
      "Aplikacje webowe w nowoczesnym stacku React",
      "Projektowanie i dostarczanie produktu end-to-end",
      "Architektura z myślą o prywatności i utrzymaniu",
    ],
  },
  projects: {
    heading: "Projekty komercyjne",
    description:
      "Aplikacje mobilne, które buduję i utrzymuję. Kliknij projekt, aby dowiedzieć się więcej.",
  },
  contact: {
    heading: "Kontakt",
    description:
      "Masz pytanie o moje produkty lub chcesz się odezwać? Napisz e-mail — zwykle odpowiadam w ciągu kilku dni roboczych.",
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Ars Cras Patryk Iwasieczko. Wszelkie prawa zastrzeżone.`,
  },
};
