import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExperienceCard } from "@/components/ui/experience-card";

const experiences = [
  {
    "position": "Automation & Integration Engineer",
    "company": "Gamerun.ai",
    "period": "Jul 2026 – Present",
    "location": "",
    "description": "Professional work from the supplied résumé.",
    "responsibilities": [
      "Validate workflows and identify defects before release",
      "Apply automation and AI-assisted workflows to manual operations",
      "Turn operational metrics into useful reports"
    ],
    "technologies": [
      "UAT",
      "Automation",
      "Data validation"
    ],
    "side": "left",
    "borderColor": "border-primary"
  },
  {
    "position": "Associate Programmer",
    "company": "RMX JOSS",
    "period": "Jul 2024 – Jul 2026",
    "location": "",
    "description": "Professional work from the supplied résumé.",
    "responsibilities": [
      "Modernised a legacy GateMR application in Python",
      "Built carbon-emissions workflows using Python, Tkinter and MS SQL",
      "Connected Google Sheets to Power BI for weekly reporting",
      "Supported SAP Business One queries"
    ],
    "technologies": [
      "Python",
      "SQL",
      "Power BI",
      "SAP Business One"
    ],
    "side": "right",
    "borderColor": "border-secondary"
  }
];

const Experience = () => {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" ref={ref}>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            transition={{ duration: 0.5 }}
          >
            Work <span className="text-gradient-primary">Experience</span>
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
            My professional journey has equipped me with diverse skills and experiences in development and data analysis.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary ml-4 md:ml-0 md:-translate-x-1/2"></div>

          {experiences.map((experience, index) => (
            <ExperienceCard
              key={index}
              position={experience.position}
              company={experience.company}
              period={experience.period}
              location={experience.location}
              description={experience.description}
              responsibilities={experience.responsibilities}
              technologies={experience.technologies}
              side={experience.side as "left" | "right"}
              borderColor={experience.borderColor}
              delay={0.2 * index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
