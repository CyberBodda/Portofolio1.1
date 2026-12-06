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
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <p
            className={`${fade} animate-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20`}
          >
            Front-End Developer · Cairo, Egypt
          </p>

          {/* inline-block lets the translateY in the fade-in animation actually apply to the spans */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight">
            <span className={`${fade} inline-block animate-fade-in`}>Hi, I'm</span>{" "}
            <span className={`${fade} inline-block text-gradient pb-1 animate-fade-in-delay-1`}>
              Abdelrahman Elmasry
            </span>
          </h1>

          <p
            className={`${fade} text-lg md:text-xl text-muted-foreground max-w-xl mx-auto animate-fade-in-delay-2`}
          >
            I build fast, accessible web apps with React and TypeScript, turning
            complex requirements into interfaces people enjoy using.
          </p>

          <div
            className={`${fade} pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-3`}
          >
            <a href="#projects" className="cosmic-button inline-flex items-center gap-2">
              View My Work <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="px-6 py-2 rounded-full border border-primary text-primary font-medium hover:bg-primary/10 transition-colors duration-300"
            >
              Get In Touch
            </a>
          </div>

          <div className={`${fade} flex justify-center gap-3 animate-fade-in-delay-4`}>
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Icon size={22} />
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
          className="pointer-events-auto flex flex-col items-center animate-bounce motion-reduce:animate-none"
        >
          <span className="text-sm text-muted-foreground mb-2">Scroll</span>
          <ArrowDown className="h-5 w-5 text-primary" />
        </a>
      </div>
    </section>
  );
};
