import { Code2, PenTool, Wrench } from "lucide-react";
import {
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiReactrouter,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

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
    ],
  },
  {
    title: "Tooling",
    icon: Wrench,
    blurb: "The workflow behind every project, from first commit to deploy.",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vite", icon: SiVite },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "VS Code", icon: VscVscode },
    ],
  },
  {
    title: "Design",
    icon: PenTool,
    blurb: "Planning layouts and flows before writing a line of code.",
    skills: [{ name: "Figma", icon: SiFigma }],
  },
];

export const SkillsSection = () => {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          The languages, frameworks and tools I use every day.
        </p>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map(({ title, icon: GroupIcon, blurb, skills }, index) => (
            <div
              key={title}
              style={{ transitionDelay: inView ? `${index * 120}ms` : "0ms" }}
              className={cn(
                "gradient-border p-6 flex flex-col",
                "transition-all duration-700 ease-out",
                "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-full bg-primary/10">
                  <GroupIcon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-5">{blurb}</p>

              <ul className="flex flex-wrap gap-2">
                {skills.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-secondary/70 text-secondary-foreground border border-border transition-colors hover:border-primary/40 hover:text-primary"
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
