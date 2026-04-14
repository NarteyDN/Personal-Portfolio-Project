import {Code2, Lightbulb, Rocket, Users} from "lucide-react";

const highlights = [
    {
        icon: Code2,
        title: "Clean Code",
        description:
         "I write clean, maintainable code that follows best practices and design patterns." 
    },

     {
        icon: Rocket,
        title: "Performance",
        description:
         "I optimize applications for speed and efficiency, ensuring a smooth user experience."
    },

     {
        icon: Users,
        title: "Collaboration",
        description:
         "I work effectively with teams to deliver high-quality software solutions."
    },

     {
        icon: Lightbulb,
        title: "Innovation",
        description:
         "I stay up-to-date with the latest technologies and trends to bring fresh ideas and solutions."
    },
];


export const About = () => {
    return <section id="about" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 ">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/*Left Column*/}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
                    </div>
                

                <h2 className="text-5xl font-bold leading-tight animate-fade-in animtion-delay-100 text-secondary-foreground">
                    Building the future,
                    <span className="font-serif italic font-nomal text-white"> one component at a time.</span>
                </h2>
                <div className="space-y-6 text-muted-foreground animate-fade-in animation-delay-200">
                    <p className="text-lg text-muted-foreground">
                        I'm a passionate software developer with a focus on creating efficient, scalable solutions. With a strong foundation in computer science and hands-on experience in various technologies, I strive to deliver high-quality code that meets both user needs and technical requirements.
                    </p>
                    <p className="text-lg text-muted-foreground">
                        I specialize in React and have a deep understanding of its ecosystem, including state management, component architecture, and performance optimization. I enjoy tackling complex problems and finding elegant solutions that enhance user experience.
                    </p>
                    <p className="text-lg text-muted-foreground">
                        When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
                    </p>
                </div>
                {/* Mission Statement */}
                <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                    <p className="text-lg font-medium italic text-foreground">
                        My mission is to create software that not only functions flawlessly but also provides an exceptional user experience. I believe in the power of well-structured code and continuous learning to drive innovation and solve real-world problems.
                    </p>
                </div>
                </div>

                {/*Right Column Highlights */}
                <div className="grid sm:grid-cols2 gap-6">
                   {highlights.map((item, index) => (
                    <div
                    key={index}
                    className="glass p-6 rounded-2xl animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}>
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover-bg-primary/20">
                            <item.icon className="w-6 h-6 text-primary"/>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                   ))} 
                </div>
            </div>
        </div>
        </section>;
};