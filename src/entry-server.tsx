import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import App from "./App";
import { navLinks, personalInfo, projects, skillCategories, experiences, achievements } from "@/lib/data";
import { SITE_URL, sameAs } from "@/lib/seo";

export const routes = ["/", ...navLinks.map((link) => link.href)];

export function render(path: string) {
  const context: { helmet?: HelmetServerState } = {};
  const markup = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  if (!context.helmet) throw new Error(`Missing metadata for ${path}`);
  const { title, meta, link, script } = context.helmet;
  return { markup, head: [title, meta, link, script].map((element) => element.toString()).join("\n") };
}

export function buildLlmsText() {
  const lines = [
    `# ${personalInfo.name}`,
    "",
    `> ${personalInfo.fullName} is a full-stack software engineer and AI engineer in ${personalInfo.location}. Official portfolio: ${SITE_URL}/.`,
    "",
    "## Background",
    personalInfo.summary,
    "",
    ...experiences.map((experience) => `- ${experience.title}, ${experience.organization} (${experience.duration}). ${experience.points.join(" ")}`),
    "",
    "## Technical skills",
    ...skillCategories.map((category) => `- ${category.name}: ${category.skills.join(", ")}`),
    "",
    "## Selected projects",
    "",
    ...projects.map((project) => [
      `### ${project.title}`,
      project.context,
      project.description,
      `Technologies: ${project.techStack.join(", ")}.`,
      project.performance && `${project.performance.source}: ${project.performance.metrics.map((metric) => `${metric.label}: ${metric.value}`).join(", ")}.`,
      `Portfolio: ${SITE_URL}/projects#project-${project.id}`,
      project.githubUrl && `Repository: ${project.githubUrl}`,
      project.modelUrl && `Model: ${project.modelUrl}`,
      project.contributionUrl && `Contribution: ${project.contributionUrl}`,
      project.liveUrl && `Demo: ${project.liveUrl}`,
      "",
    ].filter((line) => typeof line === "string").join("\n")),
    "## Achievements",
    ...achievements.map((achievement) => `- ${achievement.title}: ${achievement.description}${achievement.url ? ` (${achievement.url})` : ""}`),
    "",
    "## Official pages and profiles",
    ...routes.map((route) => `- ${route === "/" ? "Home" : navLinks.find((link) => link.href === route)?.label}: ${SITE_URL}${route}`),
    ...sameAs.map((url) => `- ${url}`),
    `- Email: ${personalInfo.secondaryEmail}, ${personalInfo.additionalEmail}, ${personalInfo.email}`,
    "",
  ];
  return lines.join("\n");
}
