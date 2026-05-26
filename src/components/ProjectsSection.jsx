import { ArrowRight, ExternalLink, } from "lucide-react"
import { FaGithub } from "react-icons/fa";


const projects = [
    {
        id: 1,
        title: "Trandy's Lounge",
        description: "A restaurant landing page and booking using HTML/CSS/JS",
        image: "/projects/project1.jpg",
        tags: ["HTML", "CSS", "JavaScript"],
        demoURL: "#",
        githubURL: "#",

    },
    {
        id: 2,
        title: "Trandy's Lounge",
        description: "A restaurant landing page and booking using HTML/CSS/JS",
        image: "/projects/project2.jpg",
        tags: ["React", "Node.js", "JavaScript"],
        demoURL: "#",
        githubURL: "#",

    },
    {
        id: 3,
        title: "Trandy's Lounge",
        description: "A restaurant landing page and booking using HTML/CSS/JS",
        image: "/projects/project3.jpg",
        tags: ["HTML", "CSS", "JavaScript"],
        demoURL: "#",
        githubURL: "#",

    }
]


export const ProjectSection = () => {
    return <section id="projects" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:4xl font-bold mb-4 text-center">
                {""}
                Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                A collection of web projects that reflect my passion for building clean,
                functional, and user-centric digital experiences.
                Each project highlights my commitment to modern architecture, performance,
                and accessible design.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {projects.map((project, key) => (
    <div key={key} className="group bg-card rounded-lg overflow-hidden border border-border transition-all duration-300 hover:shadow-lg">
        <div className="h-48 overflow-hidden">
            <img 
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            />
        </div>
        
        <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-3">
                {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                        {tag}
                    </span>
                ))}
            </div>

            <h3 className="text-xl font-semibold mb-1">
                {project.title}
            </h3>
            
            <p className="text-muted-foreground text-sm mb-4">
                {project.description}
            </p>

            <div className="flex justify-between items-center mt-auto">
                <div className="flex gap-3">
                    <a href={project.githubURL} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors">
                    <FaGithub size={20}/>

                    </a>
                    <a href={project.demoURL} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition-colors">
                        <ExternalLink size={20} />
                    </a>
                </div>
            </div>
        </div>
    </div>
))}
            </div>
            <div className="text-center mt-12">
                <a 
                className="cosmic-button w-fit flex items-center mx-auto gap-2" 
                target="_blank"
                href="https://github.com/CyberBodda">
                    Check My Github <ArrowRight size={16} />
                </a>
            </div>
        </div>
    </section>
}