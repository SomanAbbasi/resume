import { skillCategories } from "@/lib/data";

const Skills = ({ standalone = false }: { standalone?: boolean }) => {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="skills" className="section-container scroll-mt-16">
      <Heading className="section-title">Skills & <span className="gradient-text">Tools</span></Heading>
      <p className="section-subtitle mb-9">Technologies across my software, AI and systems projects.</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <article key={category.name} className="rounded-xl border border-border bg-card/70 p-5 transition-colors hover:border-primary/40">
            <h3 className="mb-4 text-sm font-semibold">{category.name}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => <span key={skill} className="skill-badge">{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Skills;
