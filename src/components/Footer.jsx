import { ArrowUp, CopyrightIcon } from "lucide-react"



export const Footer = () => {
    return (
        <footer className="py-5 px-4 relative text-center border-t border-border mt-6 container flex pt-4 justify-between ">
            <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <CopyrightIcon className="h-4 w-4 text-sm text-muted-foreground" /> 
                {new Date().getFullYear()} Abdelrahman Elmasry. All rights reserved.
            </p>
            <a href="#hero" className=" rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors">
                <ArrowUp size={35} />
            </a>
        </footer>
    )
}