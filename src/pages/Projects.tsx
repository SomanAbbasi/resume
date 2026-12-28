import Navbar from "@/components/portfolio/Navbar";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import SiteFooter from "@/components/portfolio/SiteFooter";
import SEO from "@/components/SEO";
import { buildProjectsJsonLd } from "@/lib/seo";

const ProjectsPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Projects | Soman Abbasi, Software & AI Engineer"
        description="Projects by Soman Abbasi in local LLM fine-tuning, AI agents, OSINT, cybersecurity, technical SEO, privacy, computer vision, Flutter mobile apps and C++ desktop systems."
        path="/projects"
        jsonLd={buildProjectsJsonLd()}
      />
      <Navbar />
      <main className="pt-20 [&>section]:pt-10 sm:[&>section]:pt-14">
        <ProjectsSection />
      </main>
      <SiteFooter />
    </div>
  );
};

export default ProjectsPage;
