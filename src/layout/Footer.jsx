


const footerLinks = [
  { label: "About", href: "#About" },
  { label: "Projects", href: "#Projects" },
  { label: "Experience", href: "#Experience" },
  { label: "Contact", href: "#Contact" },
];


export const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    return (
        <footer className="py-12 border-t border-border">
            {/*footer content*/}
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-3 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand Section */}
                    <div>
                        <h3 className="text-xl font-bold mb-2">Portfolio</h3>
                        <p className="text-muted-foreground">Crafting beautiful and functional web experiences.</p>
                    </div>

                    {/* Links Section */}
                    <div>
                        <h4 className="font-semibold mb-4">Navigation</h4>
                        <ul className="space-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social/Contact Section */}
                    <div>
                        <h4 className="font-semibold mb-4">Connect</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="https://github.com" className="text-muted-foreground hover:text-foreground transition-colors">
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a href="https://linkedin.com" className="text-muted-foreground hover:text-foreground transition-colors">
                                    LinkedIn
                                </a>
                            </li>
                            <li>
                                <a href="mailto:contact@example.com" className="text-muted-foreground hover:text-foreground transition-colors">
                                    Email
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-border pt-8">
                    <div className="flex justify-between items-center">
                        <p className="text-muted-foreground text-sm">
                            &copy; {currentYear} All rights reserved.
                        </p>
                        <p className="text-muted-foreground text-sm">
                            Designed & Built with React & Tailwind CSS
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}


