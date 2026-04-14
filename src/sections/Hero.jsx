import { useMemo } from 'react';
import { Button } from '@/components/Button';
import {ArrowRight} from "lucide-react";
import { AnimatedBorderButton } from '../components/AnimatedBorderButton';

const skills = [
    "React",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Express",
    "MongoDB",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "GitHub",
    "Bootstrap",
    "MySQL",
];

export const Hero = () => {
    const dots = useMemo(
        () =>
            Array.from({ length: 50 }, () => {
                const left = `${Math.random() * 100}%`;
                const top = `${Math.random() * 100}%`;
                const duration = `${15 + Math.random() * 20}s`;
                const delay = `${Math.random() * 5}s`;
                return { left, top, duration, delay };
            }),
        []
    );

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/*bg*/}
            <div className="absolute inset-0">
                <img
                    src="/bg photo 1.avif"
                    alt="Hero bg image"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background/20  via-background/80 to-background" />
            </div>

            {/* Green dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {dots.map((dot, index) => (
                    <div
                        key={index}
                        className="absolute w-2.5 h-2.5 rounded-full opacity-60"
                        style={{
                            backgroundColor: '#e2edec2f',
                            left: dot.left,
                            top: dot.top,
                            animation: `slow-drift ${dot.duration} ease-in-out infinite`,
                            animationDelay: dot.delay,
                        }}
                    />
                ))}
            </div>
            {/*Content*/}
            <div className="container mx-auto px-6  pt-32 pb-20 relative z-10 ">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* left Column - Text content */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                        <span className="w-2 h-2 bg-primary rounded-full animate-pulse"/>
                            Software engineer - React Specialist
                        </span>
                    </div>
                    {/*Headline*/}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                            Crafting <span className="text-primary glow-text">digital</span>
                            <br/>
                            experience with
                            <br/>
                            <span className="font-serif italic font-normal text-white">
                                precision.
                            </span>
                        </h1>
                        <p className="Text-lg text-muted-foreground max-w-ld animate-fade-in animation-delay-300">
                            Hi, I'm David Nartey - a software engineer specializing in React, 
                            dedicated to crafting seamless and engaging web experiences.
                            With a passion for clean code and innovative solutions,
                            I bring ideas to life through elegant and efficient React applications. 
                            Let's build something amazing together!
                        </p>
                    </div>
                    {/*CTA Buttons*/}
                     <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                         <Button size="lg">
                             Contact Me <ArrowRight className="w-5 h-5" />
                        </Button>
                        <AnimatedBorderButton />
                    </div>

                    {/*Social Links */} 
                </div>
                {/* Right Column - Profile Image */} 
                <div className="relative animate-fade-in animation-delay-300">
                    {/* Profile Image */}
                    <div className="relative max-w-md mx-auto">
                        <div 
                        className="absolute inset-0 
                        rounded-3xl bg-gradient-to-br
                        from-primary/30 via-transport
                        to-primary/10 blur-2xl animate-pulse"
                        />
                        <div className="relative glass rounded-3xl p-2 shadow-lg shadow-primary/25 glow-border">
                            <img src="/hero.jpg" 
                            alt="David Nartey" 
                            className="w-full aspect-[4/5] object-cover rounded-2xl"
                            /> 

                            {/* Floating Badge */}
                            <div className="absolute -bottom-4 -right-4 glass  text-primary-foreground rounded-full px-3 py-1 text-sm flex items-center gap-2 shadow-lg shadow-primary/25">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"/>
                                <span className="text-sm font-medium">
                                    Available for work
                                </span>
                            </div>
                            </div>
                            {/* Stats Badge */}
                            <div className="absolute -top-4 -left-4 glass rounded_xl px-4 py-3 animate-float animation-delay-500 rounded-full">
                                <div className="text-2xl font-bold text-primary">3+</div >
                                    <div className="text-xs text-muted-foreground">Years Exp</div>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
                {/* Skills Cloud */}
                <div className="mt-20 animate-fade-in animation-delay-300 flex flex-wrap gap-2 mt-8 justify-center">
                    <div className="w-full text-center">
                        <p className="text-sm text-muted-foreground mb-6 text-center">Technologies I work with</p>
                    </div>
                    {skills.map((skill, index) => (
                        <span 
                            key={index} 
                            className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground px-3 py-1 rounded-full text-sm transition-colors"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};