import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ProjectCard } from "@/components/ui/project-card";
import { Button } from "@/components/ui/button";

const projectsData = [
  {
    "title": "Paisa",
    "description": "Expense tracking with reviewable drafts, budgets and separate currency totals. Personal web product with an Android web-app wrapper. Assisted entries remain editable before saving.",
    "image": "previews/paisa.webp",
    "tags": [
      "Next.js",
      "TypeScript",
      "PostgreSQL"
    ],
    "liveUrl": "https://expense-tracker-dun-iota-50.vercel.app",
    "codeUrl": null,
    "gradient": "primary"
  },
  {
    "title": "Digital Drift",
    "description": "A publishing app with Google and email sign-in, persistent sessions and author-owned posts. An Express application with PostgreSQL-backed identity and ownership checks. The preview shows the redesigned sign-in page.",
    "image": "previews/drift-sign-in.webp",
    "tags": [
      "Node.js",
      "Express",
      "EJS",
      "PostgreSQL"
    ],
    "liveUrl": "https://digitaldrift-mu.vercel.app/auth/login",
    "codeUrl": "https://github.com/Antagonist01/DigitalDrift_V1.000.0",
    "gradient": "secondary"
  },
  {
    "title": "CO₂e Entry Interface",
    "description": "A web-interface prototype for Scope 1, 2 and 3 emissions inputs. An earlier HTML and CSS exploration of data-entry forms, not an account-backed emissions reporting service.",
    "image": "previews/co2-interface.webp",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "liveUrl": "https://antagonist01.github.io/Prototype-CO2e-Tracker/scope1.html",
    "codeUrl": "https://github.com/Antagonist01/Prototype-CO2e-Tracker",
    "gradient": "accent"
  },
  {
    "title": "Drum Kit",
    "description": "A small JavaScript experiment with playable drum sounds. A browser interaction exercise using illustrated keys and audio playback.",
    "image": "previews/drum-kit.webp",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "liveUrl": "https://antagonist01.github.io/DrumKit/",
    "codeUrl": "https://github.com/Antagonist01/DrumKit",
    "gradient": "primary"
  }
];

const Projects = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-primary rounded-full opacity-5 blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-secondary rounded-full opacity-5 blur-3xl"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16" ref={ref}>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            transition={{ duration: 0.5 }}
          >
            Featured <span className="text-gradient-primary">Projects</span>
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"
            initial={{ opacity: 0, width: 0 }}
            animate={controls}
            transition={{ duration: 0.5, delay: 0.2 }}
          ></motion.div>
          <motion.p
            className="mt-4 max-w-xl mx-auto text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Explore some of my recent work. These projects demonstrate my skills and approach to problem-solving.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              image={import.meta.env.BASE_URL+project.image}
              tags={project.tags}
              liveUrl={project.liveUrl}
              codeUrl={project.codeUrl}
              gradient={project.gradient as "primary" | "secondary" | "accent"}
              delay={0.1 * (index + 1)}
            />
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          transition={{ duration: 0.5, delay: 0.6 }}
          ref={ref}
        >
          <Button asChild className="px-8 py-6 bg-gradient-primary hover:shadow-lg transition-all"><a href="https://github.com/Antagonist01" target="_blank" rel="noopener noreferrer">View projects on GitHub</a></Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
