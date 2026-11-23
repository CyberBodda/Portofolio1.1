import { ArrowDown } from "lucide-react";

// Hidden until the fade-in animation reveals it.
// Visitors who prefer reduced motion just see the text, no animation.
const fade = "opacity-0 motion-reduce:opacity-100 motion-reduce:animate-none";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          {/* inline-block lets the translateY in the fade-in animation actually apply to the spans */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className={`${fade} inline-block animate-fade-in`}>Hello,</span>{" "}
            <span className={`${fade} inline-block text-primary animate-fade-in-delay-1`}>
              I'm
            </span>{" "}
            <span className={`${fade} inline-block text-gradient pb-1 animate-fade-in-delay-2`}>
              Abdelrahman Elmasry
            </span>
          </h1>

          <p
            className={`${fade} text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-delay-3`}
          >
            I bridge the gap between complex technical requirements and
            intuitive user experiences. Passionate about building performant,
            scalable, and visually compelling web applications, I don't just
            write code—I build solutions that help your business stand out in a
            digital-first world.
          </p>

          <div className={`${fade} pt-4 animate-fade-in-delay-4`}>
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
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
