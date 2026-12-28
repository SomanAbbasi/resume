import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import Timeline from "@/components/portfolio/Timeline";
import Achievements from "@/components/portfolio/Achievements";

import SiteFooter from "@/components/portfolio/SiteFooter";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProjectsSection preview />
        <Skills />
        <Timeline />
        <Achievements />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
