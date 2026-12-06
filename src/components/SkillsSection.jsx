import { Code2, Database, FlaskConical, Wrench } from "lucide-react";
import {
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiReactrouter,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVite,
  SiVitest,
  SiZod,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { SectionHeading } from "@/components/SectionHeading";

const groups = [
  {
    title: "Frontend",
    icon: Code2,
    blurb: "Building interfaces that are fast, responsive and accessible.",
    skills: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: SiReact },
      { name: "React Router", icon: SiReactrouter },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "TanStack Query", icon: SiReactquery },
    ],
  },
  {
    title: "Backend & Data",
    icon: Database,
    blurb: "Designing REST APIs and databases that stay correct under real use.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Zod", icon: SiZod },
    ],
  },
  {
    title: "Testing & CI",
    icon: FlaskConical,
    blurb: "Automated checks on every push, so changes ship with confidence.",
    skills: [
      { name: "Vitest", icon: SiVitest },
      { name: "Testing Library", icon: SiTestinglibrary },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
  },
  {
    title: "Tooling & Design",
    icon: Wrench,
    blurb: "The workflow behind every project, from the first sketch in Figma to deploy.",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vite", icon: SiVite },
      { name: "VS Code", icon: VscVscode },
      { name: "Figma", icon: SiFigma },
    ],
  },
];

export const SkillsSection = () => {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section id="skills" className="pt-12 pb-24 md:pb-28 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="03 · Skills"
          title={<>My <span className="text-primary">Skills</span></>}
          subtitle="From the interface to the database, the tools I use every day."
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map(({ title, icon: GroupIcon, blurb, skills }, index) => (
            <div
              key={title}
              style={{ transitionDelay: inView ? `${index * 120}ms` : "0ms" }}
              className={cn(
                "rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col",
                "transition-all duration-700 ease-out",
                "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-full bg-primary/10">
                  <GroupIcon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="text-[21px] font-semibold">{title}</h3>
              </div>
              <p className="text-[15px] text-muted-foreground mb-5">{blurb}</p>

              <ul className="flex flex-wrap gap-2.5">
                {skills.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] border border-border bg-secondary text-secondary-foreground text-sm font-medium transition-colors hover:border-primary/40"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
