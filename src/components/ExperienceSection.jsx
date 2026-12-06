import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { SectionHeading } from "@/components/SectionHeading";

// Newest first. `certificate` (a URL) and `photos` (an array of { src, alt })
// are optional: when set, a "From my latest placement" block shows a
// certificate link and up to three thumbnails under the description.
// Only the most recent volunteering placement should get them.
const experience = [
  {
    when: "Now",
    where: "Egypt",
    role: "Full-Stack Developer",
    description:
      "Building React and TypeScript projects, most recently a full-stack community site with its own API, database, tests and CI.",
    lesson: "Where it all comes together",
  },
  {
    when: "2022 – 2025",
    where: "Worldpackers & similar",
    role: "Volunteer Teacher",
    description:
      "Taught as a volunteer through Worldpackers and similar work-exchange platforms, working with new learners in new places each time.",
    lesson: "→ Adapting fast to any audience",
    // Add the certificate and photos from the latest placement here (end of March)
    certificate: null,
    photos: [],
  },
  {
    when: "2017 – 2021",
    where: "Berlitz, Egypt",
    role: "English Instructor",
    description:
      "Taught individuals and corporate groups, planned lessons, tracked each learner’s progress and coordinated schedules with clients.",
    lesson: "→ Explaining hard things simply",
  },
  {
    when: "2016",
    where: "Freelance",
    role: "Arabic ⇄ English Translator",
    description:
      "Translated written material with care for accuracy and tone, and managed my own deadlines and clients.",
    lesson: "→ Precision with words and details",
  },
  {
    when: "2015 – 2016",
    where: "Vodafone UK",
    role: "Technical Support & Customer Service",
    description:
      "Solved technical problems for UK customers by phone, documented every case and worked with internal teams on escalations.",
    lesson: "→ Seeing where people get stuck",
  },
  {
    when: "Education",
    where: "English program",
    role: "Bachelor of Laws (LL.B.)",
    description: "Reading carefully, structuring an argument and untangling complex rules.",
    lesson: "→ Structured problem-solving",
  },
];

const LatestPlacement = ({ certificate, photos = [] }) => {
  const shown = photos.slice(0, 3);
  if (!certificate && shown.length === 0) return null;

  return (
    <div className="mt-2 flex flex-col gap-2.5">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        From my latest placement
      </span>
      {shown.length > 0 && (
        <ul className="flex gap-2.5">
          {shown.map((photo) => (
            <li key={photo.src} className="size-20 sm:size-24 rounded-lg overflow-hidden border border-border">
              <img src={photo.src} alt={photo.alt} loading="lazy" className="size-full object-cover" />
            </li>
          ))}
        </ul>
      )}
      {certificate && (
        <a
          href={certificate}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start inline-flex items-center gap-1.5 min-h-11 text-sm font-medium text-primary hover:underline"
        >
          View certificate <ExternalLink size={14} aria-hidden="true" />
        </a>
      )}
    </div>
  );
};

export const ExperienceSection = () => {
  const [ref, inView] = useInView({ threshold: 0.05 });

  return (
    <section id="experience" className="pt-12 pb-24 md:pb-28 relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="02 · Experience"
          title={<>The Road <span className="text-primary">Here</span></>}
          subtitle="Not a straight line, but every stop taught me something I use when I build."
        />

        <ol
          ref={ref}
          className={cn(
            "rounded-2xl border border-border bg-card divide-y divide-border overflow-hidden",
            "transition-all duration-700 ease-out",
            "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
        >
          {experience.map((item) => (
            <li
              key={item.role}
              className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-8 px-6 py-6 md:px-8 md:py-7"
            >
              <div className="flex flex-row md:flex-col items-baseline md:items-start gap-x-3 gap-y-1">
                <span className="font-display text-[15px] font-semibold text-primary">{item.when}</span>
                <span className="text-[13px] text-muted-foreground">{item.where}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[19px] font-semibold">{item.role}</h3>
                <p className="text-muted-foreground text-[15px] leading-relaxed">{item.description}</p>
                <span className="text-primary text-sm">{item.lesson}</span>
                <LatestPlacement certificate={item.certificate} photos={item.photos} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
