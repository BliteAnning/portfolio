import Badge from '@mui/material/Badge';
import { motion, AnimatePresence } from 'framer-motion';
const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        "React.js", "React Native", "TypeScript", "JavaScript",
        "Tailwind CSS", "HTML5", "CSS3"
      ]
    },
    {
      title: "Backend Development",
      skills: [
        "Node.js", "Express.js", "Django",
        "PostgreSQL", "MongoDB", "REST APIs"
      ]
    },
    {
      title: "Programming languages",
      skills: [
        "JavaScript", "Java", "Python"
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        "Git", "Docker", "Firebase", "Vercel", "Netlify",
        "Figma", "Confluence","Postman",
        "Jira", "Bitbucket", "Slack", "Firebase", "Supabase"
      ]
    },
    {
      title: "Other skills",
      skills: [
        "prompt engineering", "Generative AI", "Machine Learning", "DSA with Java"

      ]
    }
  ];

  return (
    <section id="skills" className="py-20 text white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false, amount: 0.2 }}
        className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Technical <span className="bg-gradient-primary bg-clip-text text-purple-500 ">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks that I use to
            build exceptional digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
            initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: false, amount: 0.2 }}
            key={categoryIndex} className="space-y-4">
              <h3 className="text-2xl font-bold text-center md:text-left">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    color="primary"
                    className="hover:bg-amber-500 bg-gray-700 rounded-xl hover:text-primary-foreground transition-colors cursor-default text-sm py-1 px-3"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;