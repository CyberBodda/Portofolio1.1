import { cn } from "@/lib/utils";

// The "Ae" element tile: the logo drawn like a box on the periodic table.
//
//   size     width and height in px
//   variant  "gradient" (default): gradient border around a card-coloured tile
//            "outline":  single-colour border and text
//            "solid":    gradient fill with white text (social avatar, favicon)
//
// What shows depends on the size:
//   >= 96px  atomic number 7, the three "electron shell" dots, Ae, Elmasry, Full-Stack
//   >= 48px  atomic number 7 and Ae
//   <  48px  Ae, plus a tiny 7 in the corner for the gradient variant (navbar)
//
// Colours come from the .logo-* rules in index.css, which switch for light mode.
const clamp = (min, value, max) => Math.min(Math.max(value, min), max);

export const Logo = ({ size = 36, variant = "gradient", className }) => {
  const isLarge = size >= 96;
  const isSmall = size < 48;

  const radius = clamp(8, size * 0.14, 24);
  const border = size >= 150 ? 2 : 1.5;
  const symbolSize = size * 0.46;
  const numberSize = isSmall ? Math.max(6, size * 0.2) : Math.max(13, size * 0.11);
  const padY = size * 0.08;
  const padX = size * 0.093;

  const label = isLarge
    ? "Ae logo: element tile reading 7, Ae, Elmasry, Full-Stack"
    : "Ae logo";

  return (
    <span
      role="img"
      aria-label={label}
      className={cn("logo inline-block shrink-0 box-border", `logo-${variant}`, className)}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        padding: variant === "solid" ? 0 : border,
      }}
    >
      <span
        aria-hidden="true"
        className="logo-tile relative flex flex-col w-full h-full box-border font-display"
        style={{
          borderRadius: variant === "solid" ? radius : radius - border,
          padding: isSmall ? 0 : `${padY}px ${padX}px`,
        }}
      >
        {/* Top row: atomic number, and on large tiles the electron-shell dots */}
        {isSmall ? (
          variant === "gradient" && (
            <span
              className="logo-number absolute font-semibold leading-none"
              style={{ top: size * 0.06, left: size * 0.11, fontSize: numberSize }}
            >
              7
            </span>
          )
        ) : (
          <span className="flex items-start justify-between">
            <span className="logo-number font-semibold leading-none" style={{ fontSize: numberSize }}>
              7
            </span>
            {isLarge && (
              <span className="flex flex-col items-end" style={{ gap: size * 0.014, paddingTop: size * 0.014 }}>
                {["logo-dot-1", "logo-dot-2", "logo-dot-3"].map((dot) => (
                  <span
                    key={dot}
                    className={cn("rounded-full", dot)}
                    style={{ width: Math.max(4, size * 0.025), height: Math.max(4, size * 0.025) }}
                  />
                ))}
              </span>
            )}
          </span>
        )}

        <span className="flex-1 grid place-items-center">
          <span
            className={cn("logo-symbol font-bold leading-none", !isSmall && "logo-symbol-gradient")}
            style={{ fontSize: symbolSize, letterSpacing: "-0.04em" }}
          >
            Ae
          </span>
        </span>

        {isLarge && (
          <span className="flex flex-col items-center font-sans" style={{ gap: 2 }}>
            <span className="logo-name font-semibold" style={{ fontSize: size * 0.06, letterSpacing: "0.02em" }}>
              Elmasry
            </span>
            <span className="logo-caption" style={{ fontSize: size * 0.046, letterSpacing: "0.08em" }}>
              Full-Stack
            </span>
          </span>
        )}
      </span>
    </span>
  );
};
