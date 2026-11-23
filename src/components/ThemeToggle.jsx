import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";

// variant="floating": fixed top-right button for desktop (hidden below md)
// variant="inline":   normal button you can place inside the navbar / mobile menu
export const ThemeToggle = ({ variant = "floating", className }) => {
    const { isDark, toggle } = useTheme();

    return (
        <button
            onClick={toggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={cn(
                "p-2 rounded-full transition-colors duration-300 focus:outline-hidden",
                variant === "floating" && "fixed max-md:hidden top-2 right-2 z-[60]", 
                variant === "inline" && "hover:bg-primary/10",
                className
            )}
        >
            {isDark ? (
                <Sun className="h-6 w-6 text-yellow-300" />
            ) : (
                <Moon className="h-6 w-6 text-blue-900" />
            )}
        </button>
    );
};