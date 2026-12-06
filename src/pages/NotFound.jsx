import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { StarBackground } from "@/components/StarBackground";
import { ThemeToggle } from "@/components/ThemeToggle";

export const NotFound = () => {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden">
            <StarBackground />
            <ThemeToggle className="absolute top-4 right-4" />

            <main className="relative z-10 space-y-6">
                <p className="text-sm font-mono text-primary tracking-widest uppercase">Error 404</p>
                <h1 className="text-7xl md:text-9xl font-bold text-gradient leading-none pb-2">404</h1>
                <h2 className="text-2xl md:text-3xl font-semibold">This page drifted off into space</h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <div className="pt-2">
                    <Link to="/" className="cosmic-button inline-flex items-center gap-2">
                        <ArrowLeft size={16} /> Back home
                    </Link>
                </div>
            </main>
        </div>
    );
};
