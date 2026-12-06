import { Code, Download, Languages, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { SectionHeading } from "@/components/SectionHeading";

const techStack = ["React", "TypeScript", "Tailwind CSS", "Next.js"];

const services = [
  {
    icon: Code,
    title: "Web Development",
    text: "Responsive, accessible React and TypeScript apps, from the interface down to the API when the project needs it.",
  },
  {
    icon: Palette,
    title: "People-First UX",
    text: "Years of support calls and classrooms taught me where people get stuck. I design so they don’t.",
  },
  {
    icon: Languages,
    title: "Clear Communication",
    text: "Fluent in Arabic and English. I explain technical decisions in plain language and keep everyone in the loop.",
  },
];

const reveal = (inView) =>
  cn(
    "transition-all duration-700 ease-out",
    "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
  );

export const AboutSection = () => {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section id="about" className="py-24 md:py-28 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="01 · About"
          title={<>About <span className="text-primary">Me</span></>}
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
          {/* Left column: the button row has mt-auto so it lines up with
              the bottom of the panel on the right */}
          <div className={cn("flex flex-col gap-5 text-center md:text-left", reveal(inView))}>
            <h3 className="text-[26px] font-semibold">Who am I?</h3>

            <p className="text-muted-foreground text-[17px] leading-relaxed">
              I’m a full-stack developer from Egypt. I build responsive,
              accessible interfaces with React, TypeScript and Tailwind CSS,
              backed by APIs built with Express and PostgreSQL. My latest
              project ships with its own database, tests and CI.
            </p>

            <ul className="flex flex-wrap justify-center md:justify-start gap-2">
              {techStack.map((tech) => (
                <li
                  key={tech}
                  className="px-3 py-1 text-[13px] rounded-full bg-primary/10 text-primary border border-primary/20"
                >
                  {tech}
                </li>
              ))}
              <li className="px-3 py-1 text-[13px] rounded-full border border-border text-muted-foreground">
                Arabic · English
              </li>
            </ul>

            <p className="text-muted-foreground text-[17px] leading-relaxed">
              I came to code the long way round. I studied law, solved technical
              problems for Vodafone UK customers, taught English at Berlitz,
              translated between Arabic and English, and volunteered as a teacher
              through Worldpackers. Every one of those jobs came down to the same
              thing: work out what someone really needs, then make it simple for
              them. That’s how I build interfaces.
            </p>

            <div className="mt-auto pt-2 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>
              <a href="/Abdelrahman-Elmasry-CV.pdf" download className="outline-button">
                <Download size={16} aria-hidden="true" /> Download CV
              </a>
            </div>
          </div>

          {/* Right column: one bordered panel, three rows split by dividers.
              flex-1 on each row stretches the panel to the left column's height. */}
          <div
            style={{ transitionDelay: inView ? "150ms" : "0ms" }}
            className={cn(
              "flex flex-col rounded-2xl border border-border bg-card overflow-hidden divide-y divide-border",
              reveal(inView)
            )}
          >
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex-1 flex gap-4 items-start p-6 sm:p-7">
                <div className="size-11 shrink-0 grid place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-semibold text-lg mb-1">{title}</h4>
                  <p className="text-muted-foreground text-[15px] leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
