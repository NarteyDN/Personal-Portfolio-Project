import {useState} from "react";
import {Quote, ChevronLeft} from "lucide-react";


const testimonials = [ 
    {
        quote: "David is one of the most talented developers I've had the pleasure of working with. His attention to detail and dedication to delivering high-quality work is truly impressive.",
        name: "Jane Doe",
        role: "Senior Software Engineer at TechCorp",
        avatar: "/testimonials/jane.jpg"
     },
    
     {
        quote: "David's expertise in React and his ability to solve complex problems have been invaluable to our team. He consistently goes above and beyond to ensure our projects are successful.",
        name: "John Smith",
        role: "Product Manager at InnovateX",
        avatar: "/testimonials/john.jpg"
     },

     {
        quote: "Working with David has been a fantastic experience. His creativity and passion for coding shine through in every project he takes on. I highly recommend him for any software development role.",
        name: "Emily Johnson",
        role: "CTO at WebSolutions",
        avatar: "/testimonials/emily.jpg"
     }
]


export const Testimonials = () => {
    const [activeIdx, setActiveIdx] = useState(0);

    const next = () => {
        setActiveIdx((prev) => (prev + 1) % testimonials.length);
    }

    const previous = () => {
        setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
    
    


    return <section id="testimonials" className="py-32 relative overflow-hidden ">
        <div 
        className="absolute top-1/2 left-1/2 
        w-[800px] h-[800px] bg-primary/5 
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"/>
        <div className="container mx-auto 
           px-6 relative z-10">


         {/*Section Header*/}
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span
            className="text-secondary-foreground 
            text-sm
            font-medium tracking_wider uppercase 
            animate-fade-in"
            >
                What People Say
                </span>
            <h2 className="text-4xl md:text-5xl font-bold
             mt-4 mb-6 animate-fade-in animation-delay-100
             text-secondary-foreground"
             >
                Kind words from {""}
                <span 
                className="font-serif italic
                 font-nomal text-white"
                 > 
                      amazing people.
                </span>

            </h2>
        </div>

        {/*Testimonial Carousel*/}

        <div className="max-w-4xl mx-auto">
            <div className="relative">
                {/*Main testimonial*/}
                <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                        <Quote classname="w-6 h-6 text-primary-foreground"/>
                    </div>
                    <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                        {testimonials[activeIdx].quote}
                    </blockquote>

                    <div className="flex items-center gap-4">
                        <img 
                        src={testimonials[activeIdx].avatar}
                        alt={testimonials[activeIdx].name} 
                        className="w-14 h-14 rounded-full margin-top-4
                        object-cover ring-2 ring-primary/20"
                        />
                        <div>
                            <div className="font-semibold">{testimonials[activeIdx].name}</div>
                            <div className="text-sm text-muted-foreground">
                                {testimonials[activeIdx].role}
                            </div>
                        </div>
                    </div>

                </div>
                {/*Testimonials Navigation */}
                <div className="flex items-center justify-center gap-4 mt-8">
                    <button onClick={previous} className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all">
                        <ChevronLeft/>
                    </button>
                    <div className="flex gap-2">
                        {testimonials.map((_, index) => (
                           <button
                            key={index}
                            onClick={() => setActiveIdx(index)}
                            className={`w-3 h-2 rounded-full transition-all duration-300
                                 ${index === activeIdx ? "w-8 bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
                                />
                        ))}
                    </div>
                    <button onClick={next} className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all">
                        <ChevronLeft className="rotate-180"/>
                    </button>
                </div>

            </div>
            
            
        </div>
        </div>
    </section>;
};