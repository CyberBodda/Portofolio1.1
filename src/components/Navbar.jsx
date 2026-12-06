import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // While the menu is open: lock page scroll and let Escape close it
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    const onKeyDown = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  // Highlight the link of the section that is currently in the middle of the screen
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // If the window grows to desktop width, close the mobile menu
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setIsMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed w-full z-50 transition-all duration-300",
          isMenuOpen
            ? "py-4 bg-transparent"
            : isScrolled
            ? "py-3 bg-background/80 backdrop-blur-md shadow-sm"
            : "py-4"
        )}
      >
        <div className="container flex items-center justify-between">
          <a
            href="#hero"
            onClick={closeMenu}
            aria-label="Abdelrahman Elmasry, back to top"
            className="font-display text-xl font-bold flex items-center gap-2"
          >
            <span className="h-9 w-9 rounded-full bg-primary text-primary-foreground grid place-items-center text-sm tracking-tight">
              AE
            </span>
            <span className="text-foreground">
              Abdelrahman<span className="text-primary">.</span>
            </span>
          </a>

          {/* desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative py-1 transition-colors duration-300 hover:text-primary",
                    "after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:rounded-full after:bg-primary",
                    "after:origin-left after:transition-transform after:duration-300",
                    isActive
                      ? "text-primary after:scale-x-100"
                      : "text-foreground/80 after:scale-x-0"
                  )}
                >
                  {item.name}
                </a>
              );
            })}
            <ThemeToggle className="-ml-2" />
          </div>

          {/* mobile controls: theme toggle + hamburger */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="p-2 text-foreground"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* mobile menu, outside the <nav> so the nav's blur can't break its fixed positioning */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 md:hidden flex flex-col bg-background/95 backdrop-blur-xl",
          "transition-[opacity,visibility] duration-300",
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
      >
        <div className="flex-1 flex flex-col justify-center px-8 pt-24 text-left">
          <ul>
            {navItems.map((item, i) => (
              <li
                key={item.name}
                style={{ transitionDelay: isMenuOpen ? `${100 + i * 60}ms` : "0ms" }}
                className={cn(
                  "transition-all duration-500 ease-out",
                  isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                <a
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={activeId === item.href.slice(1) ? "location" : undefined}
                  className={cn(
                    "flex items-baseline gap-4 py-4 border-b border-border text-3xl font-semibold hover:text-primary transition-colors duration-300",
                    activeId === item.href.slice(1) ? "text-primary" : "text-foreground/90"
                  )}
                >
                  <span className="text-sm font-mono text-primary/70 tabular-nums">
                    0{i + 1}
                  </span>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{ transitionDelay: isMenuOpen ? "450ms" : "0ms" }}
          className={cn(
            "px-8 pb-10 flex items-center justify-between gap-4 text-left transition-all duration-500 ease-out",
            isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <span className="text-sm text-muted-foreground">Cairo, Egypt</span>
          <a
            href="#contact"
            onClick={closeMenu}
            className="cosmic-button inline-flex items-center gap-2"
          >
            Let’s talk <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </>
  );
};