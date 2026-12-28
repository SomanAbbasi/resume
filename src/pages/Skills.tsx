import Navbar from "@/components/portfolio/Navbar";
import Skills from "@/components/portfolio/Skills";
import SiteFooter from "@/components/portfolio/SiteFooter";
import SEO from "@/components/SEO";

const SkillsPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Skills | Soman Abbasi, Full-Stack & AI Engineer"
        description="Engineering skills of Soman Abbasi in React, Next.js, Django, PHP, Flutter, Python, C++, LangGraph, RAG, LoRA fine-tuning and computer vision."
        path="/skills"
      />
      <Navbar />
      <main className="pt-20 [&>section]:pt-10 sm:[&>section]:pt-14">
        <Skills standalone />
      </main>
      <SiteFooter />
    </div>
  );
};

export default SkillsPage;
