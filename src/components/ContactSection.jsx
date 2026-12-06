import { Mail, MapPin, PhoneCall, Send } from "lucide-react"
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa"
import { cn } from "../lib/utils"
import { useToast } from "../hooks/use-toast"
import { useInView } from "../hooks/use-in-view"
import { useState } from "react"
import { SectionHeading } from "./SectionHeading"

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
    const renderField = ({ name, label, type, placeholder, multiline }) => {
        const error = errors[name];
        const Field = multiline ? "textarea" : "input";
        return (
            <div key={name}>
                <label htmlFor={name} className="block text-[13px] font-medium mb-1.5">{label}</label>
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
                        "w-full px-3.5 rounded-[10px] border bg-background text-[15px] placeholder:text-muted-foreground/80",
                        "focus:outline-hidden focus-visible:ring-2",
                        multiline ? "min-h-[130px] py-3 resize-y" : "h-[46px]",
                        error
                            ? "border-red-500 focus-visible:ring-red-500/60"
                            : "border-border focus-visible:ring-primary"
                    )}
                />
                {error && (
                    <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                        {error}
                    </p>
                )}
            </div>
        );
    };

    return (
        <section
            id="contact"
            className="py-24 md:py-28 relative bg-[linear-gradient(180deg,transparent_0,hsl(var(--secondary)/0.55)_220px)]"
        >
            <div className="section-container">
                <SectionHeading
                    eyebrow="05 · Contact"
                    title={<>Get In <span className="text-primary">Touch</span></>}
                    subtitle="Looking for a full-stack developer who can also talk to your users, in Arabic or English? Send me a message and I’ll get back to you soon."
                />

                <div className="grid grid-cols-1 md:grid-cols-[5fr_7fr] gap-8 items-start">
                    <Reveal className="flex flex-col gap-3.5">
                        <h3 className="text-[21px] font-semibold mb-1.5">Contact Information</h3>

                        <ul className="flex flex-col gap-3.5">
                            {contactInfo.map(({ icon: Icon, label, value, href }) => (
                                <li
                                    key={label}
                                    className={cn(
                                        "relative flex items-center gap-3.5 p-4 rounded-xl border border-border bg-card",
                                        href && "transition-colors hover:border-primary/40"
                                    )}
                                >
                                    <div className="size-11 shrink-0 grid place-items-center rounded-[10px] bg-primary/15 text-primary">
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0 flex flex-col">
                                        <h4 className="text-[13px] text-muted-foreground">{label}</h4>
                                        {href ? (
                                            <a
                                                href={href}
                                                className="text-[15px] hover:text-primary transition-colors [overflow-wrap:anywhere] after:absolute after:inset-0 after:rounded-xl"
                                            >
                                                {/* the ::after stretches the link over the whole card, a large touch target */}
                                                {value}
                                            </a>
                                        ) : (
                                            <p className="text-[15px]">{value}</p>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <h4 className="mt-3.5 text-[15px] font-semibold">Connect With Me</h4>
                        <div className="flex gap-2">
                            {socials.map(({ icon: Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="size-11 grid place-items-center rounded-[10px] border border-border text-primary hover:border-primary hover:bg-primary/10 transition-colors duration-300"
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal
                        delay={150}
                        className="relative rounded-2xl border border-border/90 bg-card/80 backdrop-blur p-6 sm:p-8 shadow-[0_30px_60px_-40px_hsl(var(--primary)/0.5)]"
                    >
                        <h3 className="text-[21px] font-semibold mb-5">Send a Message</h3>

                        <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit} noValidate>
                            {/* Name and Email side by side from sm up */}
                            <div className="grid sm:grid-cols-2 gap-3.5">
                                {fields.slice(0, 2).map(renderField)}
                            </div>
                            {fields.slice(2).map(renderField)}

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
                                    "w-full h-12 inline-flex items-center justify-center gap-2 rounded-[10px]",
                                    "bg-primary-strong text-white font-semibold text-[15px]",
                                    "hover:bg-primary-strong/90 transition-colors",
                                    isSubmitting && "opacity-70 cursor-not-allowed"
                                )}>
                                {isSubmitting ? "Sending..." : "Send Message"}
                                <Send size={16} aria-hidden="true" />
                            </button>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}