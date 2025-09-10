
import { Code, Smartphone, Globe, Zap, LucideDatabase} from "lucide-react";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Typewriter } from "react-simple-typewriter"

const About = () => {
    const typingRef = useRef(null);
    const isInView = useInView(typingRef, { once: true });
    const skillRef = useRef(null);
    const skillsInView = useInView(skillRef, { once: false }); // animate every time in view

    const skillData = [
        { title: "Mobile Development", percent: 80 },
        { title: "Frontend with React", percent: 95 },
        { title: "Database Development and management", percent: 85 },
        { title: "Full Stack with M.E.R.N", percent: 90 },
        { title: "Backend Development with Django", percent: 60 },
    ];
    const features = [


        {
            icon: <LucideDatabase className="w-8 h-8 text-purple-600" />,
            title: "Database Development and Management",
            description: "Developing and managing databases with PostgreSQL, MongoDB cloud, Firebase, and Microsoft SQL Server"
        },
        {
            icon: <Code className="w-8 h-8 text-purple-600" />,
            title: "Full-Stack Web Solutions",
            description: "End-to-end development from frontend to backend and database design"
        },
        {
            icon: <Zap className="w-8 h-8 text-purple-600" />,
            title: "Performance Optimization",
            description: "Optimized applications that load fast and provide smooth user experiences"
        },
        {
            icon: <Smartphone className="w-8 h-8 text-purple-600" />,
            title: "Embedded Systems Development",
            description: "Building real world embedded system with Arduino Uno and IDE"
        },
    ];

    return (
        <section id="about" className="py-20 text-white bg-black">
            <div className="container mx-auto px-4">
                <div ref={typingRef} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        About <span className="  text-amber-400">Me</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        {isInView ? (
                            <Typewriter
                                words={[
                                    "I'm a passionate developer with over 2 years of experience creating innovative mobile and web applications. I love turning complex problems into simple,beautiful, and intuitive solutions.",
                                ]}
                                loop={0}
                                cursor
                                cursorStyle="|"
                                typeSpeed={30}
                                deleteSpeed={50}
                                delaySpeed={3000}
                            />
                        ) : (
                            <span style={{ opacity: 0 }}>
                                I'm a passionate developer with over 2 years of experience creating innovative
                                mobile and web applications. I love turning complex problems into simple,
                                beautiful, and intuitive solutions.
                            </span>
                        )}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-purple-400 p-3 rounded-lg text-black hover:shadow-elegant transition-all hover:ease-in-out duration-500 hover:-translate-y-2">
                            <div className="p-6 text-center">
                                <div className="mb-4 flex justify-center group-hover:animate-float">
                                    {feature.icon}
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                                <p className="text-muted-foreground text-sm">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">My <span className="text-purple-600">Journey</span></h3>
                            <p className="text-muted-foreground mb-4">
                                Started as a curious developer driven by the power of code to solve real-world challenges. 
                                Today, I specialize as a full-stack developer,
                                crafting robust and scalable applications that seamlessly integrate powerful backend logic with intuitive, responsive frontends.
                            </p>
                            <p className="text-muted-foreground">
                                I’m passionate about clean architecture, user-centered design, and writing maintainable code across the stack. 
                                Whether it's a dynamic mobile app, a high-performance web platform, or a complex database system,
                                 I'm committed to delivering end-to-end solutions that exceed expectations and drive real impact.
                            </p>
                        </div>

                        <div ref={skillRef} className="space-y-6">
                            {skillData.map((skill, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-medium">{skill.title}</span>
                                        <span className="text-primary font-bold">{skill.percent}%</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                                        <motion.div
                                            className="bg-amber-400 h-2 rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: skillsInView ? `${skill.percent}%` : 0 }}
                                            transition={{ duration: 1, delay: index * 0.2 }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

