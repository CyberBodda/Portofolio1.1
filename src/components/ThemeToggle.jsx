import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";

export const ThemeToggle = ({ className }) => {
    const { isDark, toggle } = useTheme();

    return (
        <button
            onClick={toggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={cn(
                "size-11 grid place-items-center rounded-[10px] border border-border",
                "transition-colors duration-300 hover:bg-primary/10 hover:border-primary/40",
                "focus-visible:outline-2 focus-visible:outline-primary",
                className
            )}
        >
            {isDark ? (
                <Sun className="h-5 w-5 text-yellow-300" />
            ) : (
                <Moon className="h-5 w-5 text-primary" />
            )}
        </button>
    );
};