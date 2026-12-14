import type { UiCopy } from "../types";

export const uiPl: UiCopy = {
  contactCta: "Kontakt",
  viewProjects: "Zobacz projekty",
  getInTouch: "Napisz do mnie",
  focusAreas: "Obszary specjalizacji",
  googlePlayPrefix: "Google Play: ",
  privacyPolicy: "Polityka prywatności",
  email: "E-mail",
  backToHome: "← Powrót do strony głównej",
  backToProjects: "← Powrót do projektów",
  backToProject: (name) => `← Powrót do ${name}`,
  lastUpdated: (date) => `Ostatnia aktualizacja: ${date}`,
  getOnGooglePlay: "Pobierz z Google Play",
  legal: "Informacje prawne",
  termsOfService: "Regulamin",
  questionsAbout: (name) => `Pytania o ${name}? Napisz na`,
  projectNotFound: "Nie znaleziono projektu",
  status: {
    live: "Dostępna",
    "in-development": "W trakcie rozwoju",
    "coming-soon": "Wkrótce",
  },
};
