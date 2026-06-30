export const siteConfig = {
  name: "DD Tools",
  description:
    "Plateforme gratuite et open source regroupant des outils simples pour le quotidien.",
  repositoryUrl: "https://github.com/djamdeen/dd_tools",
  contactEmail: "djamal.madougou@gmail.com",
  author: "Djamal Madougou",
} as const;

export const siteLinks = {
  github: siteConfig.repositoryUrl,
  contact: `mailto:${siteConfig.contactEmail}`,
} as const;
