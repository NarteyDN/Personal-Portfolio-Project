import {ArrowUpRight} from "lucide-react";

const projects = [
    {
        title: "Project One",
        description: "A brief description of Project One.",
        image: "public/pro1.jfif",
        tags: ["React", "Node.js", "MongoDB"],
        link: "#",
        github:"#",
     },

     {
        title: "Project Two",
        description: "A brief description of Project Two.",
        image: "public/pro2.jfif",
        tags: ["Vue.js", "Express", "PostgreSQL"],
        link: "#",
        github: "#"
     },

     {
        title: "Project Three",
        description: "A brief description of Project Three.",
        image: "public/pro3.jfif",
        tags: ["Angular", " NestJS", "MySQL"],
        link: "#",
        github: "#"

     }
];

export const Projects = () => {
    return   <section id="projects" className="py-32 relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-1/4 right-0 w096 h-96 bg-primary/5 rounde-full blur-3xl"/>
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-hihglight/5 rounded-full blur-3xl"/>
        <div className="container mx-auto px-6 relative z-10">
            {/* section header*/}
            <div className="text-center mb-16 mx-auto max-w-3xl ">
                <span className="text-secondary-forreground text-sm font-medium tracking-wider uppercase animate-fade-in">
                    Featured Work
                    </span>
                <h2 className="text-4xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                    Projects that
                    <span className="font-serif italic font-normal text-white"> make an impact.</span>
                </h2>
                <p className="text-muted-foreground animate-fade-in animation-delay-200">
                    Here are some of the projects I've worked on recently. Each project showcases my skills in React and my ability to create efficient, scalable solutions. 
                </p>
            </div>
            {/*Projects Grid*/}
            <div className="grid md:grid-cols-2 gap-8">
                {projects.map ((projects, index) => (
                    <div
                    key={index} 
                    className="group glass rounded-2xl overflow-hidden md:row-span-1"
                    style={{animationDelay: '${(index +1) * 100}ms' }}
                    >
                    <div className="relative overflow-hidden aspect-video">
                        <img 
                        src={projects.image} 
                        alt={projects.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 "
                        />
                        <div className="absolute inset-0 
                        bg-gradient-to-t from-card via-card/50 
                        to-transparent opacity-60"
                        />
                          {/*overlay Links */}
                          <div>
                            <a>
                               
                            </a>
                          </div>


                          {/*Project Details*/ }
                         /*<div className="p-6 space-y-4">
                            <div className="flex item-start justify-between">
                            <h3 className= "text-xl font-semibold group-hover:text-primary transition-colors">{projects.title}</h3>
                            <ArrowUpRight className="w-5 h-5 
                            text-muted-foreground group-hover:text-primary
                            group-hover:translate-x-1
                            group-hover:translate-y-1 transition-all duration-300"/>
                            </div>
                            <p>{projects.description}</p>
                            <div>
                                <p>{projects.tags.map((tag, tagindex) =>(
                                    <span key={tagindex} className="bg-primary/20 text-primary-foreground px-3 py-1 rounded-full text-sm mr-2">
                                        {tag}
                                    </span>))}</p>
                            </div> */
                          </div>
                    </div>
                    </div>
                ))}
            </div>
             </div>
    </section>
    ;
};