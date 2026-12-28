import { ArrowUpRight, Github, ExternalLink, BrainCircuit, GitPullRequest } from "lucide-react";
import { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const links = [
    { label: "Source code", href: project.githubUrl, icon: Github },
    { label: "View demo", href: project.liveUrl, icon: ExternalLink },
    { label: "Hugging Face", href: project.modelUrl, icon: BrainCircuit },
    { label: "GitHub PR", href: project.contributionUrl, icon: GitPullRequest },
  ].filter((link) => link.href);

  return (
    <article id={`project-${project.id}`} className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl scroll-mt-24 ${project.performance ? "md:col-span-2 lg:grid lg:grid-cols-[1.05fr_1fr] lg:grid-rows-[auto_1fr]" : ""}`}>
      <div className={`relative aspect-video overflow-hidden bg-secondary ${project.performance ? "lg:col-start-1 lg:row-start-1 lg:self-start" : ""}`}>
        <img
          src={project.image}
          alt={project.imageAlt ?? project.title}
          className={`h-full w-full transition-transform duration-700 motion-safe:group-hover:scale-[1.035] ${project.imageFit === "contain" ? "object-contain p-4" : "object-cover"}`}
          width={1280} height={720}
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/25 to-transparent pointer-events-none" />
      </div>

      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${project.performance ? "lg:contents" : ""}`}>
        <div className={project.performance ? "lg:col-start-2 lg:row-start-1 lg:p-6 lg:pb-0" : undefined}>
          <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-primary">
            {project.categories.map((category) => <span key={category}>{category}</span>)}
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">{project.title}</h3>
          {project.context && <p className="mt-1.5 text-xs font-medium text-muted-foreground">{project.context}</p>}
          <p className="mt-3 mb-5 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        </div>
        {project.performance && (
          <div className="mb-5 rounded-xl border border-border bg-background/70 p-3.5 lg:col-start-1 lg:row-start-2 lg:m-5 lg:self-start">
            <p className="mb-3 text-xs font-medium text-muted-foreground">{project.performance.source}</p>
            <dl className="grid grid-cols-2 gap-3 sm:gap-4">
              {project.performance.metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-border/70 bg-card px-3 py-2.5">
                  <dt className="text-xs text-muted-foreground">{metric.label}</dt>
                  <dd className="mt-1 text-xl font-bold tabular-nums tracking-tight text-foreground">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <div className={`flex flex-1 flex-col ${project.performance ? "lg:col-start-2 lg:row-start-2 lg:px-6 lg:pb-6" : ""}`}>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => <span key={tech} className="rounded-md border border-border bg-secondary/50 px-2 py-1 text-xs font-medium text-muted-foreground">{tech}</span>)}
          </div>
          {links.length > 0 && (
            <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-4">
              {links.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={`${project.title}: ${label}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary">
                  <Icon size={15} /> {label} <ArrowUpRight size={13} className="opacity-60" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
