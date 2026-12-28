import Navbar from "@/components/portfolio/Navbar";
import PortfolioAbout from "@/components/portfolio/About";
import SiteFooter from "@/components/portfolio/SiteFooter";
import SEO from "@/components/SEO";
import { personalInfo } from "@/lib/data";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="About Soman Abbasi | Full-Stack & AI Engineer"
        description={personalInfo.metaDescription}
        path="/about"
      />
      <Navbar />
      <main className="pt-20 [&>section]:pt-10 sm:[&>section]:pt-14">
        <PortfolioAbout standalone />
      </main>
      <SiteFooter />
    </div>
  );
};
export default AboutPage;
