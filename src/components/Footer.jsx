import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const socials = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/CyberBodda" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/abdelrahman-elmasry-888576393/" },
];

export const Footer = () => {
  return (
    <footer className="relative border-t border-border">
      <div className="section-container py-7 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
        <p className="text-sm text-muted-foreground order-last md:order-first">
          © {new Date().getFullYear()} Abdelrahman Elmasry
        </p>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 text-sm">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="inline-flex items-center justify-center min-h-11 min-w-11 text-muted-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="size-11 grid place-items-center rounded-[10px] text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 size-11 grid place-items-center rounded-full bg-primary/15 hover:bg-primary/25 text-primary transition-colors"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};
