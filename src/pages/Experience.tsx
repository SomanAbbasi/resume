import Navbar from "@/components/portfolio/Navbar";
import Timeline from "@/components/portfolio/Timeline";
import SiteFooter from "@/components/portfolio/SiteFooter";
import SEO from "@/components/SEO";

const ExperiencePage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Experience & Education | Soman Abbasi"
        description="Software engineering experience of Soman Abbasi at SKAFS International, freelance full-stack development, BS Computer Science at PUCIT and competitive programming achievements."
        path="/experience"
      />
      <Navbar />
      <main className="pt-20 [&>section]:pt-10 sm:[&>section]:pt-14">
        <Timeline standalone />
      </main>
      <SiteFooter />
    </div>
  );
};

export default ExperiencePage;
