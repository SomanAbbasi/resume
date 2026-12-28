import { Code2, BrainCircuit, Smartphone, Trophy } from "lucide-react";
import { personalInfo } from "@/lib/data";

const areas = [
  { title: "Full-stack engineering", description: "Responsive experiences, backend APIs, data models and real-world workflows.", icon: Code2 },
  { title: "Applied AI", description: "Agent orchestration, RAG, LoRA fine-tuning, local inference and computer vision.", icon: BrainCircuit },
  { title: "Mobile & systems", description: "Offline-first Flutter applications, browser extensions and multithreaded desktop tools.", icon: Smartphone },
  { title: "Algorithmic foundations", description: "500+ LeetCode problems, two ICPC regionals and a Calico bronze medal.", icon: Trophy },
];

const About = ({ standalone = false }: { standalone?: boolean }) => {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="about" className="section-container scroll-mt-16">
      <Heading className="section-title">About <span className="gradient-text">Me</span></Heading>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          {standalone && <p className="mb-3 text-sm font-semibold text-primary">{personalInfo.fullName}</p>}
          <p className="text-lg leading-relaxed text-muted-foreground">{personalInfo.summary}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-3xl font-bold tracking-tight">500+</p>
              <p className="mt-1 text-xs text-muted-foreground">LeetCode problems</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-3xl font-bold tracking-tight">2×</p>
              <p className="mt-1 text-xs text-muted-foreground">ICPC regionalist</p>
            </div>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {areas.map(({ title, description, icon: Icon }) => (
            <article key={title} className="rounded-xl border border-border bg-card/70 p-4">
              <Icon size={20} className="mb-3 text-primary" />
              <h3 className="font-semibold text-sm">{title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
