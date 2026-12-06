import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { SectionHeading } from "@/components/SectionHeading";

// The full-stack project, shown as one wide card above the others.
// A Night-mode screenshot is also saved at /projects/schleemit-night.webp.
const featured = {
  title: "Schleemit",
  badge: "Featured · Full-stack",
  description:
    "A Reddit-style community site built from scratch: communities, posts, threaded comments, voting, search and user accounts, with two switchable looks over an animated sky.",
  highlights: [
    "Own REST API with Express, Zod and PostgreSQL via Prisma",
    "Votes stay correct even when people vote at the same time",
    "Tested with Vitest, Supertest and axe-core; CI on every push",
  ],
  image: { src: "/projects/schleemit.webp", width: 1280, height: 800 },
  tags: ["React 19", "TypeScript", "TanStack Query", "Express", "PostgreSQL"],
  demoURL: "https://schleemit-2-1.vercel.app/",
  githubURL: "https://github.com/CyberBodda/Schleemit-2.1",
};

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
    image: { src: "/projects/project1.webp", width: 1200, height: 675 },
    tint: "from-[#E6E0FF] dark:from-[#17123A]",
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
    image: { src: "/projects/project2.webp", width: 1200, height: 675 },
    tint: "from-[#D9F2EC] dark:from-[#0F2A26]",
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
    image: { src: "/projects/project3.webp", width: 1200, height: 675 },
    tint: "from-[#F6E6D8] dark:from-[#2A1B10]",
    tags: ["React", "React Router", "Recharts", "REST API"],
    demoURL: "https://crypto-project-chi-gold.vercel.app/",
    githubURL: "https://github.com/CyberBodda/Crypto-tracker",
  },
];

const revealClasses = (inView) =>
  cn(
    "transition duration-700 ease-out",
    "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
  );

const cardClasses =
  "group rounded-2xl border bg-card overflow-hidden hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_48px_-24px_hsl(var(--primary)/0.55)]";

// Three dots across the top, like a browser window
const BrowserBar = () => (
  <div className="flex gap-1.5 px-2.5 py-2 border-b border-white/5" aria-hidden="true">
    <span className="size-[7px] rounded-full bg-slate-600" />
    <span className="size-[7px] rounded-full bg-slate-600" />
    <span className="size-[7px] rounded-full bg-slate-600" />
  </div>
);

const Screenshot = ({ image, className }) => (
  <img
    src={image.src}
    width={image.width}
    height={image.height}
    alt=""
    loading="lazy"
    decoding="async"
    className={cn(
      "size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]",
      className
    )}
  />
);

const Highlights = ({ items }) => (
  <ul className="space-y-1.5 text-sm">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2">
        <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Tags = ({ tags }) => (
  <ul className="flex flex-wrap gap-1.5 min-h-7" aria-label="Built with">
    {tags.map((tag) => (
      <li
        key={tag}
        className="px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground text-xs font-medium leading-6"
      >
        {tag}
      </li>
    ))}
  </ul>
);

// mt-auto pushes the buttons to the bottom so they line up across cards
const ProjectLinks = ({ project }) => (
  <div className="grid grid-cols-2 gap-2.5 mt-auto pt-1.5">
    <a
      href={project.demoURL}
      target="_blank"
      rel="noopener noreferrer"
      className="h-11 inline-flex items-center justify-center gap-2 rounded-[10px] bg-primary-strong text-white text-sm font-semibold hover:bg-primary-strong/90 transition-colors"
    >
      <ExternalLink size={16} aria-hidden="true" /> Live demo
      <span className="sr-only">of {project.title}</span>
    </a>
    {project.githubURL ? (
      <a
        href={project.githubURL}
        target="_blank"
        rel="noopener noreferrer"
        className="h-11 inline-flex items-center justify-center gap-2 rounded-[10px] border border-border text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
      >
        <FaGithub size={16} aria-hidden="true" /> Code
        <span className="sr-only">for {project.title}</span>
      </a>
    ) : (
      <span className="h-11 inline-flex items-center justify-center rounded-[10px] border border-dashed border-amber-500 text-amber-600 dark:text-amber-400 text-xs font-semibold">
        [TODO: repo URL]
      </span>
    )}
  </div>
);

const FeaturedCard = ({ project }) => {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <article
      ref={ref}
      className={cn(
        cardClasses,
        "md:grid md:grid-cols-[7fr_5fr] border-primary/30 mb-8",
        revealClasses(inView)
      )}
    >
      <div className="pt-6 pl-6 bg-linear-to-br from-[#E6E0FF] dark:from-[#1B1447] to-card to-70%">
        <div className="h-full min-h-[220px] md:min-h-[300px] rounded-tl-[10px] border border-r-0 border-b-0 border-black/10 dark:border-white/10 bg-[#0A0E19] overflow-hidden flex flex-col">
          <BrowserBar />
          <div className="flex-1 overflow-hidden aspect-[16/10] md:aspect-auto">
            {/* Anchored top-left so the app's logo and header stay in view */}
            <Screenshot image={project.image} className="object-left-top" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3.5 p-6 md:p-8">
        <span className="self-start px-2.5 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold">
          {project.badge}
        </span>
        <h3 className="text-[28px] font-semibold leading-tight">{project.title}</h3>
        <p className="text-muted-foreground text-[15px] leading-relaxed">{project.description}</p>
        <Highlights items={project.highlights} />
        <Tags tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
};

// Each card watches itself, so cards that are off-screen
// (e.g. stacked on mobile) animate when *they* scroll into view.
const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <article
      ref={ref}
      style={{ transitionDelay: inView ? `${(index % 3) * 120}ms` : "0ms" }}
      className={cn(cardClasses, "flex flex-col h-full border-border", revealClasses(inView))}
    >
      <div className={cn("px-4 pt-4 bg-linear-to-b to-card", project.tint)}>
        <div className="rounded-t-[10px] border border-b-0 border-black/10 dark:border-white/10 bg-[#0A0E19] overflow-hidden">
          <BrowserBar />
          <div className="aspect-[16/9] overflow-hidden">
            <Screenshot image={project.image} />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-3.5 p-6">
        <h3 className="text-[21px] font-semibold">{project.title}</h3>
        <p className="text-muted-foreground text-[15px] leading-relaxed">{project.description}</p>
        <Highlights items={project.highlights} />
        <Tags tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
};

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 md:py-28 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="04 · Work"
          title={<>Featured <span className="text-primary">Projects</span></>}
          subtitle="From a full-stack community site to smaller focused apps. Everything is live, and the code is on GitHub."
        />

        <FeaturedCard project={featured} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <a
            className="outline-button"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/CyberBodda"
          >
            More on GitHub <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
