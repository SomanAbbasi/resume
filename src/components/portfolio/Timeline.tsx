import { BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";
import { experiences } from "@/lib/data";

const Timeline = ({ standalone = false }: { standalone?: boolean }) => {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section id="experience" className="section-container scroll-mt-16">
      <Heading className="section-title mb-10">
        Experience & <span className="gradient-text">Education</span>
      </Heading>
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
        {(["work", "education"] as const).map((type) => {
          const Icon = type === "work" ? BriefcaseBusiness : GraduationCap;
          return (
            <div key={type}>
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold"><Icon className="text-primary" size={21} />{type === "work" ? "Professional experience" : "Education"}</h3>
              <div className="space-y-4 border-l border-border pl-5">
                {experiences.filter((experience) => experience.type === type).map((experience) => (
                  <article className="relative rounded-xl border border-border bg-card/70 p-5 sm:p-6" key={experience.id}>
                    <span className="absolute -left-[26px] top-7 h-3 w-3 rounded-full border-2 border-background bg-primary" aria-hidden />
                    <p className="text-xs font-medium text-muted-foreground mb-2">{experience.duration}</p>
                    <h4 className="text-lg font-bold leading-snug">{experience.title}</h4>
                    <p className="mt-1 text-sm font-medium text-primary">{experience.organization}</p>
                    {experience.location && <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin size={13} />{experience.location}</p>}
                    <ul className="mt-4 space-y-2 pl-4 list-disc marker:text-primary">
                      {experience.points.map((point) => <li key={point} className="text-sm leading-relaxed text-muted-foreground">{point}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Timeline;
