import { Briefcase, Code, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

const techStack = ["React", "TypeScript", "Tailwind CSS", "Next.js"];

const highlights = [
  {
    icon: Code,
    title: "Web Development",
    text: "Responsive, accessible React apps with clean, maintainable code.",
  },
  {
    icon: Palette,
    title: "UX/UI Design",
    text: "Simple, intuitive interfaces designed around how people actually use them.",
  },
  {
    icon: Briefcase,
    title: "Project Management",
    text: "Clear planning and communication, so projects ship on time and stay easy to grow.",
  },
];

export const AboutSection = () => {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          About <span className="text-primary">Me</span>
        </h2>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div
            className={cn(
              "space-y-6 text-center md:text-left transition-all duration-700 ease-out",
              "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            )}
          >
            <h3 className="text-2xl font-semibold">Who am I?</h3>

            <p className="text-muted-foreground">
              I’m a front-end developer based in Cairo, Egypt. I build
              responsive, accessible interfaces with React, TypeScript and
              Tailwind CSS.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="text-muted-foreground">
              Before code, I worked in law, education and customer service.
              That taught me to untangle complex problems, stay organized, and
              always keep the person on the other side of the screen in mind.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <a href="#contact" className="cosmic-button text-center">
                Get In Touch!
              </a>
              <a
                href="/Abdelrahman-Elmasry-CV.pdf"
                download
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-center"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {highlights.map(({ icon: Icon, title, text }, index) => (
              <div
                key={title}
                style={{ transitionDelay: inView ? `${200 + index * 150}ms` : "0ms" }}
                className={cn(
                  "gradient-border p-6 card-hover transition-all duration-700 ease-out",
                  "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                )}
              >
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10 shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-lg">{title}</h4>
                    <p className="text-muted-foreground">{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};