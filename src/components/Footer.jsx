import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { name: "About", href: "#about" },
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
    <footer className="relative border-t border-border mt-6">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground order-last md:order-first">
          © {new Date().getFullYear()} Abdelrahman Elmasry
        </p>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors"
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
              className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};
