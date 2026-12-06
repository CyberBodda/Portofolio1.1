import { Mail, MapPin, PhoneCall, Send } from "lucide-react"
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa"
import { cn } from "../lib/utils"
import { useToast } from "../hooks/use-toast"
import { useInView } from "../hooks/use-in-view"
import { useState } from "react"

const contactInfo = [
    { icon: Mail, label: "Email", value: "abdelrahmanelmasry096@gmail.com", href: "mailto:abdelrahmanelmasry096@gmail.com" },
    { icon: PhoneCall, label: "Phone", value: "+20 10 3162 3223", href: "tel:+201031623223" },
    { icon: MapPin, label: "Location", value: "Cairo, Egypt" },
];

const socials = [
    { icon: FaGithub, label: "GitHub", href: "https://github.com/CyberBodda" },
    { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/abdelrahman-elmasry-888576393/" },
    { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/_aelmasry_/" },
    { icon: FaFacebook, label: "Facebook", href: "https://www.facebook.com/abdelrahman.sameh.5811/" },
];

// Fades and slides its children up the first time they scroll into view.
const Reveal = ({ children, delay = 0, className }) => {
    const [ref, inView] = useInView({ threshold: 0.15 });

    return (
        <div
            ref={ref}
            style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
            className={cn(
                "transition-all duration-700 ease-out",
                "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
                className
            )}
        >
            {children}
        </div>
    );
};

export const ContactSection = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsSubmitting(true);

        try {
            const response = await fetch("https://formspree.io/f/xyeydlad", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    ...formData,
                    // Formspree uses _subject as the subject line of the email you receive
                    _subject: formData.subject ? `Portfolio: ${formData.subject}` : "New portfolio message",
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            toast({
                title: "Message Sent",
                description: "Thank you for your message. I'll get back to you soon!"
            });
            setFormData({ name: "", email: "", subject: "", message: "" });
        } catch (error) {
            console.error("Contact form error:", error);
            toast({
                title: "Something went wrong",
                description: "Please try again or email me directly.",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    }
    return (
        <section className="py-24 px-4 relative bg-secondary/30" id="contact">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Get In <span className="text-primary">Touch</span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Ready to bring your vision to life?
                    Whether you have a project in mind or just want to explore how
                    we can elevate your digital presence, I’d love to hear from you.
                    Let’s collaborate to build something functional, intuitive, and truly impactful.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <Reveal className="space-y-10 md:pt-8">
                        <h3 className="text-2xl font-semibold">Contact Information</h3>

                        <ul className="space-y-6">
                            {contactInfo.map(({ icon: Icon, label, value, href }) => (
                                <li key={label} className="flex items-center gap-4">
                                    <div className="p-3 rounded-full bg-primary/10 shrink-0">
                                        <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-medium">{label}</h4>
                                        {href ? (
                                            <a
                                                href={href}
                                                className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors break-all"
                                            >
                                                {value}
                                            </a>
                                        ) : (
                                            <p className="text-muted-foreground">{value}</p>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div>
                            <h4 className="font-medium mb-4">Connect With Me</h4>
                            <div className="flex gap-3">
                                {socials.map(({ icon: Icon, label, href }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="h-11 w-11 inline-flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                                    >
                                        <Icon size={20} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={150} className="gradient-border bg-card p-6 sm:p-8 rounded-lg">
                        <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    placeholder="Your name" />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    placeholder="youremail@email.com" />
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    required
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    placeholder="What's this about?" />
                            </div>

                            <div>
                                <label htmlFor="message"
                                    className="block text-sm font-medium mb-2">
                                    Your Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none"
                                    placeholder="Hello, I'd like to talk about..." />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={cn(
                                    "cosmic-button w-full flex items-center justify-center gap-2",
                                    isSubmitting && "opacity-70 cursor-not-allowed"
                                )}>
                                {isSubmitting ? "Sending..." : "Send Message"}
                                <Send size={16} />
                            </button>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}