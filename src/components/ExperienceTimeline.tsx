"use client";

import { motion } from "framer-motion";
import { Briefcase, Tractor, Scissors } from "lucide-react";

export default function ExperienceTimeline() {
  const experiences = [
    {
      year: "2021 - Present",
      title: "Lead Pruning Specialist",
      company: "El-Wadi Commercial Orchards, Egypt",
      description: "Managing a team of 10 workers in large-scale citrus and olive groves. Responsible for determining pruning strategies based on tree age and variety. Consistently hitting production targets of 100+ trees per day.",
      icon: <Briefcase className="w-5 h-5 text-white" />,
      color: "bg-primary"
    },
    {
      year: "2018 - 2021",
      title: "Orchard Worker & Vineyard Hand",
      company: "Delta Agri-Farms",
      description: "Specialized in grapevine pruning (cane and spur) and stone fruit canopy management. Operated under extreme summer heat conditions, maintaining high efficiency and safety standards.",
      icon: <Scissors className="w-5 h-5 text-white" />,
      color: "bg-accent"
    },
    {
      year: "2016 - 2018",
      title: "Agricultural Assistant",
      company: "Various Egyptian Commercial Farms",
      description: "Gained foundational experience in harvesting, planting, and basic tree maintenance. Developed physical endurance and learned proper hand tool handling and ladder safety.",
      icon: <Tractor className="w-5 h-5 text-white" />,
      color: "bg-secondary"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-black/5 dark:bg-white/5 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Professional <span className="text-primary">Timeline</span>
          </h2>
          <div className="w-20 h-1.5 bg-accent mx-auto mb-6" />
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A proven track record of reliability and skill in commercial agricultural environments.
          </p>
        </motion.div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-primary/20 transform md:-translate-x-1/2 rounded-full" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 w-12 h-12 rounded-full border-4 border-background transform -translate-x-1/2 mt-1 md:mt-0 flex items-center justify-center z-10 shadow-lg" style={{ backgroundColor: 'var(--primary)' }}>
                  {exp.icon}
                </div>

                {/* Content */}
                <div className="ml-20 md:ml-0 md:w-1/2 px-4 md:px-12 w-full">
                  <div className={`bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-primary/5 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full mb-3">
                      {exp.year}
                    </span>
                    <h3 className="font-heading text-2xl font-bold mb-1 text-foreground">{exp.title}</h3>
                    <h4 className="text-lg font-medium text-foreground/70 mb-4">{exp.company}</h4>
                    <p className="text-foreground/80 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
