import { Briefcase, Code, User } from "lucide-react"

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            {""}
            <div className="container mx-auto max-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold align-center mb-12">
                    About <span className="text-primary"> Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">

                        <h3 className="text-2xl font-semibold">Who am I? </h3>

                        <p className="text-muted-foreground">
                            I’m Abdelrahman Elmasry, a front-end developer based in Cairo, Egypt.
                            I specialize in building responsive,
                            accessible interfaces using React, Tailwind CSS, and the modern JavaScript ecosystem.
                        </p>

                        <div className="flex flex-wrap justify-center gap-3 mt-4 opacity-0 animate-fade-in-delay-4">
                            {["React", "TypeScript", "Tailwind CSS", "Next.js"].map((tech) => (
                                <span key={tech} className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <p className="text-muted-foreground">
                            With a diverse background spanning law, education, and customer service,
                            I bring a unique perspective to development—combining sharp problem-solving,
                            meticulous organization, and a deep focus on user-centric communication to every
                            project I build.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                {""}
                                Get In Touch!
                            </a>
                            <a href="#contact" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                                {""}
                                Download CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-col-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Code className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font -semibold text-lg">Web Development</h4>
                                    <p className="text-muted-foreground"> 
                                        Focused on clean design, seamless performance,
                                        and user-centric functionality.                                    
                                        </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <User className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font -semibold text-lg">UX, UI Design</h4>
                                    <p className="text-muted-foreground">
                                        Crafting intuitive digital experiences through minimalist UI design 
                                        and user-first UX strategy.                                   
                                        </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Briefcase className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font -semibold text-lg">Web Development</h4>
                                    <p className="text-muted-foreground">
                                        Structured development. I combine precise project management with clean UI/UX to ensure every project is delivered efficiently and built to scale.                                   
                                        </p>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>.
        </section>
    )
}