import { AlertCircle, Mail, MapPin, Phone,Send, CheckCircle} from "lucide-react";
import {Button} from "@/components/Button";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const contactInfo =[

    {
        icon: Mail,
        label: "Email",
        value: "david@example.com",
        href: "mailto:david@example.com",
    },

     {
        icon: Phone,
        label: "Phone",
        value: "+233 585785998",
        href: "tel: +23358575998",
    },

     {
        icon: MapPin,
        label: "Location",
        value: "Greater Accra",
        href: "#",
    },
];


export const Contact = () => {
    const [formData, setForemData] = useState({
        name: "",
        email:"",
        message:""
    });

    const [isLoading, setIsLoading] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({
        type: null, // 'success' or 'error'
        message: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        setIsLoading(true);
        try {
            const seviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
            const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
            
            if (!seviceID || !templateID || !publicKey) {
                throw new Error(
                    "EmailJS configuration is missing. Please check your environment variables.");
            }

            await emailjs.send(seviceID, templateID, {
                name: formData.name,
                email: formData.email,
                message: formData.message,
            } , publicKey);

            setSubmitStatus({
                type: 'success',
                 message: 'Message sent successfully! I will get back to you soon.'});
            setForemData({name: "", email: "", message: ""});

        } catch (error) {
            console.error("Emailjs error:", error);
            setSubmitStatus({type: 'error',
                 message: error.text || 'Failed to send message. Please try again.'});
        } finally {
            setIsLoading(false);
        }
    };



    return <section id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-primary/5 ">
        <div className="absolute top-1/4 left-1/4 w-4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"/>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"/>
        </div>
        <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
         
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span
            className="text-secondary-foreground 
            text-sm
            font-medium tracking_wider uppercase 
            animate-fade-in"
            >
                Get in touch
                </span>
            <h2 className="text-4xl md:text-5xl font-bold
             mt-4 mb-6 animate-fade-in animation-delay-100
             text-secondary-foreground"
             >
                Let's build {""}
                <span 
                className="font-serif italic
                 font-nomal text-white"
                 > 
                      something great.
                </span>

            </h2>
            <p className="text-muted-foreground animate-fade-in animation-delay-200">
                Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
            </p>

        </div>
        {/* Contact form */}    
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="glass p-8 rounded-3xl border border-primary/20 shadow-lg shadow-primary/30 animate-fade-in animation-delay-300">
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name"
                         className="block text-sm font-medium mb-2"
                         >
                            Name
                            </label>
                        <input 
                        id="name" 
                        type="text"
                        required
                        placeholder="Your name..." 
                        value={formData.name}
                        onChange = {(e) =>
                            setForemData({...formData,name: e.target.value})
                        }
                        className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                    </div>

                    <div>
                        <label 
                        htmlFor="email"
                         className="block text-sm font-medium mb-2"
                         >
                            Email
                            </label>
                        <input id="email"
                         type="email" 
                         required
                         placeholder="Your@email.com..." 
                          value={formData.email}
                        onChange = {(e) =>
                            setForemData({...formData,email: e.target.value})
                        }
                         className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                    </div>

                    <div>
                        <label htmlFor="message"
                         className="block text-sm font-medium mb-2"
                         >
                            Message
                            </label>
                            <textarea 
                            rows={5}
                            required
                            placeholder="Your Message..." 
                             value={formData.message}
                            onChange = {(e) =>
                            setForemData({...formData,message: e.target.value})
                        }
                        className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"/>
                        
                    </div>
                    <Button type="submit" size="lg" 
                    className="w-full h-10 bg-primary/90 
                    hover:bg-primary rounded-full
                    disabled={isLoading}
                    ">
                       { isLoading ?(<>
                       Sending...</>)
                       : (
                        <>
                        Send message
                        <Send className="w-5 h-5"/> 
                        </>
                        )}
                    </Button>

                    {submitStatus.type && (
                    <div className={'flex items-center gsp-3 p-4 rounded-xl ${submitStatus.type === "success" ? "bg-green-500/10 text-green-800" : "bg-red-500/10 text-red-800"}'}
                    
                    >

                    {submitStatus.type === 'success' ? (
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    ) : (
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    )}
                    <p className="text-sm">{submitStatus.message}</p>
                    </div>
                )}
                </form>
            </div>

            <div className="space-y-8 animate-fade-in animation-delay-400">
                {contactInfo.map((info, index) => (
                    <a
                        key={index}
                        href={info.href}
                        className="flex items-start space-x-4 p-6 rounded-2xl border border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all"
                    >
                        <info.icon className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">{info.label}</p>
                            <p className="text-white font-medium">{info.value}</p>
                        </div>
                    </a>
                ))}
            </div>
        </div>
        </div>
    </section>;
};