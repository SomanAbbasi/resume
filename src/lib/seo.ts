import { personalInfo, projects, skillCategories } from "@/lib/data";

export const SITE_URL = "https://www.somanabbasi.tech";
export const SITE_NAME = "Soman Abbasi";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const fullName = personalInfo.fullName;
export const alternateNames = [personalInfo.name, "Muhammad Soman", "Muhammad Soman Shabbir"] as const;
export const defaultTitle = "Soman Abbasi | Full-Stack & AI Engineer";
export const defaultDescription = personalInfo.metaDescription;
export const profileImage = `${SITE_URL}${personalInfo.profileImageSeo}`;
export const profileImageAlt = `${fullName} (Soman Abbasi), Full-Stack & AI Engineer`;
export const knowsAbout = [...new Set([
  "Software Engineering", "Full-Stack Development", "AI Engineering",
  "Mobile App Development", "Desktop Application Development", "LLM Fine-Tuning",
  "Retrieval-Augmented Generation", "Local AI", "Computer Vision",
  "Data Structures and Algorithms", "Competitive Programming",
  ...skillCategories.filter((category) => category.name !== "Competitive Programming").flatMap((category) => category.skills),
])];

export const sameAs = [
  personalInfo.linkedin, personalInfo.github, personalInfo.fiverr, personalInfo.upwork,
  personalInfo.codeforces, personalInfo.leetcode,
];

export function buildPersonJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: fullName,
    alternateName: [...alternateNames],
    url: `${SITE_URL}/`,
    mainEntityOfPage: { "@id": `${SITE_URL}/about#webpage` },
    image: { "@type": "ImageObject", url: profileImage, caption: profileImageAlt },
    email: [personalInfo.secondaryEmail, personalInfo.additionalEmail, personalInfo.email],
    jobTitle: ["Software Engineer", "Full-Stack Engineer", "AI Engineer"],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Punjab University College of Information Technology (PUCIT), University of the Punjab",
    },
    address: { "@type": "PostalAddress", addressCountry: "PK", addressRegion: "Punjab", addressLocality: "Lahore" },
    homeLocation: { "@type": "Place", name: "Lahore, Punjab, Pakistan" },
    knowsAbout,

    sameAs,
    description: personalInfo.summary,
    award: ["2× ICPC Regionalist", "Calico Bronze Medalist (2025)"],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: defaultDescription,
    publisher: { "@id": PERSON_ID },
    inLanguage: "en",
  };
}

export function buildProjectsJsonLd() {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/projects#project-list`,
    name: "Software and AI projects by Soman Abbasi",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => {

      const url = `${SITE_URL}/projects#project-${project.id}`;
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          "@id": url,
          url,
          name: project.title,
          description: project.performance
            ? `${project.description} ${project.performance.source}: ${project.performance.metrics.map((metric) => `${metric.label}: ${metric.value}`).join(", ")}.`
            : project.description,
          image: `${SITE_URL}${project.image}`,
          keywords: [...project.categories, ...project.techStack],
          ...(project.collaborative ? { contributor: { "@id": PERSON_ID } } : { creator: { "@id": PERSON_ID } }),
          sameAs: [project.githubUrl, project.modelUrl, project.contributionUrl, project.liveUrl].filter(Boolean),
        },
      };
    }),
  };
}

export type PageSeoProps = {
  title?: string;
  description?: string;
  path?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};
