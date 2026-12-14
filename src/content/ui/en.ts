import type { UiCopy } from "../types";

export const uiEn: UiCopy = {
  contactCta: "Contact",
  viewProjects: "View projects",
  getInTouch: "Get in touch",
  focusAreas: "Focus areas",
  googlePlayPrefix: "Google Play: ",
  privacyPolicy: "Privacy Policy",
  email: "Email",
  backToHome: "← Back to home",
  backToProjects: "← Back to projects",
  backToProject: (name) => `← Back to ${name}`,
  lastUpdated: (date) => `Last updated: ${date}`,
  getOnGooglePlay: "Get on Google Play",
  legal: "Legal",
  termsOfService: "Terms of Service",
  questionsAbout: (name) => `Questions about ${name}? Contact`,
  projectNotFound: "Project not found",
  status: {
    live: "Live",
    "in-development": "In development",
    "coming-soon": "Coming soon",
  },
};
