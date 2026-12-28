import { useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import { projectCategories, projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

const projectFilters = ["All", ...projectCategories] as const;
type ProjectFilter = (typeof projectFilters)[number];

const ProjectsSection = ({ preview = false }: { preview?: boolean }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const matches = projects.filter((project) => {
    const matchesCategory = activeFilter === "All" || project.categories.includes(activeFilter);
    const searchable = [project.title, project.description, project.context, ...project.categories, ...project.techStack].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(normalizedQuery);
  });
  const isPreview = preview && activeFilter === "All" && !normalizedQuery;
  const visibleProjects = isPreview ? matches.filter((project) => project.featured) : matches;
  const Heading = preview ? "h2" : "h1";

  return (
    <section id="projects" className="section-container scroll-mt-16">
      <header className="mb-9">
        <Heading className="section-title">
          {preview ? "Selected" : "Engineering"} <span className="gradient-text">Projects</span>
        </Heading>
        <p className="section-subtitle">
          From low-level systems and production applications to locally deployed AI.
        </p>
      </header>

      <div className="mb-8 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {projectFilters.map((filter) => {
            const isActive = filter === activeFilter;
            const count = filter === "All" ? projects.length : projects.filter((project) => project.categories.includes(filter)).length;
            return (
              <button key={filter} type="button" aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${isActive ? "border-primary/50 bg-primary text-primary-foreground" : "border-border bg-card/50 text-muted-foreground hover:border-primary/50 hover:text-foreground"}`}>
                {filter} <span className="ml-1 text-xs opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="relative block w-full sm:w-80">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects or technologies"
              aria-label="Search projects or technologies"
              className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-10 text-sm outline-none focus:ring-2 focus:ring-primary" />
            {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X size={16} /></button>}
          </label>
          <p className="text-xs text-muted-foreground" aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}{isPreview ? ` of ${projects.length}` : ""}</p>
        </div>
      </div>

      {visibleProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
      ) : (
        <div className="glass-card p-10 text-center text-muted-foreground">
          No projects match your search.
          <button type="button" className="ml-2 text-primary font-medium hover:underline" onClick={() => { setQuery(""); setActiveFilter("All"); }}>Clear filters</button>
        </div>
      )}

      {isPreview && visibleProjects.length < projects.length && (
        <div className="mt-9 flex justify-center">
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary">
            Explore all {projects.length} projects <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
