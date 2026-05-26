import { Mail, MapPin, Phone, PhoneCall, Send } from "lucide-react"
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa"
import { cn } from "../lib/utils"
import { useToast } from "../hooks/use-toast"
import { useState } from "react"



export const ContactSection = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault();

        setIsSubmitting(true)

        setTimeout(() => {
            toast({
                title: "Message Sent",
                description: "Thank you for your message. I'll get back to you soon!"
            })
        setIsSubmitting(false);
9
        }, 1500)
    }
    return (
        <section className="py-24 px-4 relative bg-secondary/30" id="contact">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Get In <span className="text-primary"> Touch</span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Ready to bring your vision to life? 
                    Whether you have a project in mind or just want to explore how 
                    we can elevate your digital presence, I’d love to hear from you. 
                    Let’s collaborate to build something functional, intuitive, and truly impactful.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items ">
                    <div className="space-y-8 mt-6">
                        <h3 className="text-2xl font-semi-bold mb-6 pl-16">Contact Information</h3>

                        <div className="space-y-6 justify-center">
                            <div className="flex items-start gap-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Mail className="h-6 w-6 text-primary" /> {""}
                                </div>
                                <div className="flex flex-col space-y-1 m-auto ">
                                    <h4 className="font-medium">Email</h4>
                                    <a href="mailto:abdelrahmanelmasry096@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                        abdelrahmanelmasry096@gmail.com
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <PhoneCall className="h-6 w-6 text-primary" /> {""}
                                </div>
                                <div className="flex flex-col space-y-1 m-auto ">
                                    <h4 className="font-medium">Phone</h4>
                                    <a href="tel:+2001031623223" className="text-muted-foreground hover:text-primary transition-colors">
                                        +20 010 316 23223
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <MapPin className="h-6 w-6 text-primary" /> {""}
                                </div>
                                <div className="flex flex-col space-y-1 m-auto ">
                                    <h4 className="font-medium">Location</h4>
                                    <a className="text-muted-foreground hover:text-primary transition-colors">
                                        Cairo, Egypt
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="pl-16">
                            <h4 className="font-medium mb-4"> Connect With Me!</h4>
                            <div className="flex gap-x-4 justify-center">
                                <a href="#" target="_blank">
                                    <FaLinkedin />
                                </a>
                                <a href="#" target="_blank">
                                    <FaInstagram />
                                </a>
                                <a href="#" target="_blank">
                                    <FaFacebook />
                                </a>                                                                                          
                            </div>
                        </div>
                    </div>

                    <div className="bg-card p-8 rounded-lg shadow-xs" onSubmit={handleSubmit}>
                        <h3 className="text-2xl font-semibold mb-6"> Send a Message</h3>

                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2"> Your Name</label>
                                <input
                                type="text"
                                id="name" 
                                name="name" 
                                required 
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                placeholder="Abdelrahman Elmasry.." />
                            </div>
                            
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2"> Your Email</label>
                                <input
                                type="email"
                                id="email" 
                                name="email" 
                                required 
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                placeholder="youremail@email.com" />
                            </div>
                            
                            <div>
                                <label htmlFor="message" 
                                className="block text-sm font-medium mb-2">
                                     Your Message</label>
                                <textarea
                                id="message" 
                                name="message" 
                                required 
                                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none"
                                placeholder="Hello, I'd like to talk about..." />
                            </div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={cn(
                                    "cosmic-button w-fill flex items-center justify-center m-auto gap-2",

                            )}> 
                                {isSubmitting ? "Sending..." : "Send Message"}
                                <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}