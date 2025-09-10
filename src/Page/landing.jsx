import Skills from "../components/skills"
import Projects from "../components/projects";
import Intro from "../components/intro";

import About from "../components/about";
import Contact from "../components/contact";

const Landing = () => {
    return (
        <div className="min-h-screen bg-black text-white">
           
            <Intro />
            <About />
            <Skills />
            <Projects/>
            <Contact/>
            
            

        </div>
    );
}
export default Landing;