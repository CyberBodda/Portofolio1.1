// The shared heading for every section: a numbered eyebrow, the title and
// an optional subtitle. `title` can hold JSX so part of it can be colored.
export const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <div className="flex flex-col items-center gap-2.5 text-center mb-12 md:mb-14">
    <span className="text-[13px] font-semibold tracking-[0.14em] uppercase text-primary">
      {eyebrow}
    </span>
    <h2 className="font-display text-4xl md:text-[44px] font-bold leading-tight tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-muted-foreground text-[17px] max-w-xl">{subtitle}</p>
    )}
  </div>
);
