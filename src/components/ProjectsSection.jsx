import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

const projects = [
  {
    id: 1,
    title: "Habit Tracker",
    description:
      "A weekly habit tracker that doubles as a to-do list. Tick off habits day by day and flip between weeks.",
    highlights: [
      "Typed end to end with TypeScript",
      "Shared state with React Context",
      "Progress saved in localStorage",
    ],
    image: { src: "/projects/project1.webp", width: 1200, height: 602 },
    tags: ["React", "TypeScript", "date-fns"],
    demoURL: "https://habit-tracker-gilt-one.vercel.app/",
    githubURL: "https://github.com/CyberBodda/habit-tracker",
  },
  {
    id: 2,
    title: "Memory Card Game",
    description:
      "A card-matching game with a live score and move counter. Cards are shuffled and briefly revealed at the start of every round.",
    highlights: [
      "Game logic isolated in a custom hook",
      "Fisher–Yates shuffle for fair rounds",
      "Score and move tracking",
    ],
    image: { src: "/projects/project2.webp", width: 1200, height: 555 },
    tags: ["React", "JavaScript", "Vite"],
    demoURL: "https://memory-card-phi-lilac.vercel.app/",
    githubURL: "https://github.com/CyberBodda/Memory-Card-Game",
  },
  {
    id: 3,
    title: "Crypto Tracker",
    description:
      "Live cryptocurrency prices from the CoinGecko API, with a details page and chart for every coin.",
    highlights: [
      "Search, sort, and grid or list views",
      "Per-coin routes with React Router",
      "Price charts built with Recharts",
    ],
    image: { src: "/projects/project3.webp", width: 1070, height: 705 },
    tags: ["React", "React Router", "Recharts", "REST API"],
    demoURL: "https://crypto-project-chi-gold.vercel.app/",
    githubURL: "https://github.com/CyberBodda/Crypto-tracker",
  },
];

// Each card watches itself, so cards that are off-screen
// (e.g. stacked on mobile) animate when *they* scroll into view.
const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <article
      ref={ref}
      style={{ transitionDelay: inView ? `${(index % 3) * 120}ms` : "0ms" }}
      className={cn(
        "group flex flex-col h-full bg-card rounded-lg overflow-hidden border border-border",
        "transition-all duration-700 ease-out hover:shadow-lg",
        "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      )}
    >
      <a
        href={project.demoURL || project.githubURL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-video overflow-hidden bg-secondary"
      >
        <img
          src={project.image.src}
          width={project.image.width}
          height={project.image.height}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </a>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

        <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

        <ul className="space-y-1.5 mb-5 text-sm">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-2 mb-6" aria-label="Built with">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="px-2.5 py-1 text-xs font-medium border border-border rounded-full bg-secondary text-secondary-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* mt-auto pushes the links to the bottom so all cards line up */}
        <div className="flex gap-3 mt-auto">
          {project.demoURL && (
            <a
              href={project.demoURL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <ExternalLink size={16} /> Live demo
              <span className="sr-only">of {project.title}</span>
            </a>
          )}
          {project.githubURL && (
            <a
              href={project.githubURL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-border hover:border-primary hover:text-primary transition-colors"
            >
              <FaGithub size={16} /> Code
              <span className="sr-only">for {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A few things I’ve built recently. Each one is live, and the source
          code is on GitHub.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <a
            className="cosmic-button inline-flex items-center gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/CyberBodda"
          >
            More on GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
