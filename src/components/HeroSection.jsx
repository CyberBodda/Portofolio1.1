import { ArrowDown, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

// Hidden until the fade-in animation reveals it.
// Visitors who prefer reduced motion just see the text, no animation.
const fade = "opacity-0 motion-reduce:opacity-100 motion-reduce:animate-none";

const socials = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/CyberBodda" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/abdelrahman-elmasry-888576393/" },
];

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-28"
    >
      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-7">
          <p
            className={`${fade} animate-fade-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-medium bg-primary/10 text-primary border border-primary/20`}
          >
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Full-Stack Developer · Cairo, Egypt
          </p>

          {/* inline-block lets the translateY in the fade-in animation actually apply to the spans */}
          <h1 className="text-5xl sm:text-6xl md:text-[76px] font-bold leading-[1.02] tracking-[-0.03em]">
            <span className={`${fade} inline-block animate-fade-in`}>Hi, I'm</span>{" "}
            <span className={`${fade} inline-block text-gradient pb-1 animate-fade-in-delay-1`}>
              Abdelrahman Elmasry
            </span>
          </h1>

          <p
            className={`${fade} text-lg md:text-[19px] leading-relaxed text-muted-foreground max-w-[580px] mx-auto animate-fade-in-delay-2`}
          >
            I build clear, accessible web apps with React and TypeScript. Before
            code, I spent ten years helping people — on support lines, in
            classrooms and in two languages — and that’s still how I design.
          </p>

          <div
            className={`${fade} flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-delay-3`}
          >
            <a href="#projects" className="cosmic-button h-12">
              View My Work <ArrowRight size={16} />
            </a>
            <a href="#contact" className="outline-button h-12">
              Get In Touch
            </a>
          </div>

          <div className={`${fade} flex justify-center gap-2 animate-fade-in-delay-4`}>
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="size-11 grid place-items-center rounded-[10px] text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* The wrapper centers the indicator without a transform, so the bounce
          animation can't knock it off-center. Only the link itself is clickable. */}
      <div className="absolute bottom-8 inset-x-0 flex justify-center pointer-events-none">
        <a
          href="#about"
          aria-label="Scroll to the About section"
          className="pointer-events-auto flex flex-col items-center min-w-11 min-h-11 animate-bounce motion-reduce:animate-none"
        >
          <span className="text-sm text-muted-foreground mb-2">Scroll</span>
          <ArrowDown className="h-5 w-5 text-primary" />
        </a>
      </div>
    </section>
  );
};
