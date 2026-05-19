import echecker from "../assets/echecker.png";
import pdx from "../assets/pdx.png";
import cc from "../assets/cc.png";
import fpsa from "../assets/fpsa.png";
import { motion } from "framer-motion";
import fpss from "../assets/fpss.png";
import fin from "../assets/fin.png";
import reliable from "../assets/reliable.png"


const Projects = () => {

    const projects = [
        /*{
            title: "Blite Foods and delivery",
            description: "Order varieties of foods from different restaurants with the BliteFood online",
            img: estate,
            liveUrl: "https://blite-foods.vercel.app/",
            category: "Web",
            githubUrl: "https://github.com/BliteAnning/blitefoods-backend"

        },*/
        {
            title: "Phidaux Foundation",
            description: "A non-profit organization dedicated to improving the lives of children in need.",
            img: pdx,
            liveUrl: "https://phidauxfoundation.onrender.com/",
            category: "Web",
            githubUrl: "https://github.com/BliteAnning/phidauxfdtServer"
        },
        {
            title: "CareerCraft",
            description: "A platform that connects students with career mentors and resources.",
            img: cc,
            liveUrl: "https://careercraft-tuwm.onrender.com",
            category: "Web",
            githubUrl: "https://github.com/BliteAnning/CareerCraft_Server"
        },
        /*{
            title: "SkillsHub",
            description: "A platform for learning and sharing skills with a community of learners.",
            img: img4,
            liveUrl: "https://skillshub.vercel.app/",
            category: "Web",
            githubUrl: "https://github.com/BliteAnning/skillshub_25"
        }*/
        {
            title: "E-Checker",
            description: "Buy and receive your WASSCE and BECE checkers via SMS and email instantly",
            img: echecker,
            liveUrl: "https://echecker.net/",
            category: "Web",
            githubUrl: "/code"
        },
        {
            title: "XFPS - Admin",
            description: "A web application to handle school fees payments in middle and primary schools.",
            img: fpsa,
            liveUrl: "https://fps-admin-i1v9.onrender.com",
            category: "Web and Mobile App",
            githubUrl: "https://github.com/kameyaw14/fps_admin"
        },
        {
            title: "XFPS - Student access fee portal",
            description: "A web application to handle school fees payments in middle and primary schools.",
            img: fpss,
            liveUrl: "https://fps-student.onrender.com",
            category: "Web and Mobile App",
            githubUrl: "https://github.com/kameyaw14/fps_student"
        },
        {
            title: "Blite PocketPilot",
            description: "Track your income and expenses with PocketPilot.",
            img: fin,
            liveUrl: "https://pocketpilot-siny.onrender.com",
            category: "Web and Mobile App",
            githubUrl: "/code"
        },
         {
            title: "Reliable deals",
            description: "Buy your data bundles/checkers. You can register as agent, sell to your customers & earn money via your own store",
            img: reliable,
            liveUrl: "https://www.reliabledealsgh.com/",
            category: "Web App",
            githubUrl: "/code"
        }
    ]


    return (
        <section id="projects" className="py-16 bg-black">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl  font-bold mb-8 text-purple-600 text-center">PROJECTS</h2>

                <p className="text-muted-foreground text-center mb-12">
                    Here are some of the projects I've worked on, showcasing my skills in web development.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Example Project Card */}
                    {projects.map((project, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: false, amount: 0.2 }}
                            key={index}
                            className=" rounded-lg hover:shadow-xl transition-shadow duration-300">
                            <img src={project.img} alt={project.title} className="w-full h-64 rounded-lg object-cover" />
                            <div className="py-4 px-6 rounded-lg bg-sky-950">
                                <h3 className="text-xl text-white font-semibold mb-2">{project.title}</h3>
                                <p className="text-gray-400 mb-4">{project.description}</p>
                                <div className="flex justify-between">
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Live Demo</a>
                                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="bg-purple-700 hover:bg-purple-300 transition-all ease-in-out duration-500 px-3 hover:cursor-pointer py-1 rounded-lg">Code</a>
                                </div>

                            </div>

                        </motion.div>
                    ))}

                    {/* Repeat for more projects */}
                </div>
            </div>
        </section>
    );
}
export default Projects;