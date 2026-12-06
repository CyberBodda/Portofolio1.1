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

const emptyForm = { name: "", email: "", subject: "", message: "" };

const fields = [
    { name: "name", label: "Your Name", type: "text", placeholder: "Your name" },
    { name: "email", label: "Your Email", type: "email", placeholder: "you@example.com" },
    { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
    { name: "message", label: "Your Message", placeholder: "Hello, I'd like to talk about...", multiline: true },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an error message, or undefined when the value is fine
const validateField = (name, value) => {
    const trimmed = value.trim();
    switch (name) {
        case "name":
            return trimmed ? undefined : "Please tell me your name.";
        case "email":
            if (!trimmed) return "Please enter your email so I can reply.";
            return EMAIL_PATTERN.test(trimmed) ? undefined : "That email doesn't look right.";
        case "subject":
            return trimmed ? undefined : "Please add a subject.";
        case "message":
            if (!trimmed) return "Please write a message.";
            return trimmed.length >= 10 ? undefined : "Please write at least 10 characters.";
        default:
            return undefined;
    }
};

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
    const [formData, setFormData] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    // Filled in only by bots, which fill every field they find. Formspree drops
    // submissions where it isn't empty.
    const [gotcha, setGotcha] = useState("")

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear a field's error as soon as it becomes valid
        if (errors[name] && !validateField(name, value)) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        // Don't nag about a field the visitor has only tabbed through
        if (!value) return;
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const nextErrors = Object.fromEntries(
            fields.map(({ name }) => [name, validateField(name, formData[name])])
        );
        setErrors(nextErrors);
        const firstInvalid = fields.find(({ name }) => nextErrors[name]);
        if (firstInvalid) {
            document.getElementById(firstInvalid.name)?.focus();
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("https://formspree.io/f/xyeydlad", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    ...formData,
                    _gotcha: gotcha,
                    // Formspree uses _subject as the subject line of the email you receive
                    _subject: `Portfolio: ${formData.subject}`,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            toast({
                title: "Message sent",
                description: "Thanks for reaching out. I'll get back to you soon!"
            });
            setFormData(emptyForm);
            setErrors({});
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
                    Have a project in mind, a role to fill, or just want to say hi?
                    Send me a message and I’ll get back to you soon.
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

                    <Reveal delay={150} className="relative gradient-border bg-card p-6 sm:p-8 rounded-lg">
                        <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

                        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                            {fields.map(({ name, label, type, placeholder, multiline }) => {
                                const error = errors[name];
                                const Field = multiline ? "textarea" : "input";
                                return (
                                    <div key={name}>
                                        <label htmlFor={name} className="block text-sm font-medium mb-2">{label}</label>
                                        <Field
                                            id={name}
                                            name={name}
                                            type={multiline ? undefined : type}
                                            rows={multiline ? 5 : undefined}
                                            required
                                            value={formData[name]}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder={placeholder}
                                            aria-invalid={Boolean(error)}
                                            aria-describedby={error ? `${name}-error` : undefined}
                                            className={cn(
                                                "w-full px-4 py-3 rounded-md border bg-background focus:outline-hidden focus:ring-2",
                                                multiline && "resize-none",
                                                error
                                                    ? "border-red-500 focus:ring-red-500/60"
                                                    : "border-input focus:ring-primary"
                                            )}
                                        />
                                        {error && (
                                            <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                                                {error}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}

                            {/* Honeypot: hidden from people and screen readers, bots fill it in */}
                            <div className="absolute -left-[9999px]" aria-hidden="true">
                                <label htmlFor="_gotcha">Leave this field empty</label>
                                <input
                                    id="_gotcha"
                                    name="_gotcha"
                                    type="text"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={gotcha}
                                    onChange={(e) => setGotcha(e.target.value)}
                                />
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