export type NavItem = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  tags: string[];
  status: "live" | "in-development" | "coming-soon";
  links?: {
    playStore?: string;
    appStore?: string;
  };
};

export type SiteContent = {
  company: {
    name: string;
    tagline: string;
    description: string;
  };
  owner: {
    name: string;
    role: string;
    bio: string;
    email: string;
    googlePlayName: string;
    location: string;
  };
  navigation: NavItem[];
  about: {
    heading: string;
    paragraphs: string[];
    highlights: string[];
  };
  projects: {
    heading: string;
    description: string;
  };
  contact: {
    heading: string;
    description: string;
  };
  footer: {
    copyright: string;
  };
};

export type UiCopy = {
  contactCta: string;
  viewProjects: string;
  getInTouch: string;
  focusAreas: string;
  googlePlayPrefix: string;
  privacyPolicy: string;
  email: string;
  backToHome: string;
  backToProjects: string;
  backToProject: (name: string) => string;
  lastUpdated: (date: string) => string;
  getOnGooglePlay: string;
  legal: string;
  termsOfService: string;
  questionsAbout: (name: string) => string;
  projectNotFound: string;
  status: {
    live: string;
    "in-development": string;
    "coming-soon": string;
  };
};
