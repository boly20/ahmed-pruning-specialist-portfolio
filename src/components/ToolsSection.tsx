"use client";

import { motion } from "framer-motion";
import { Scissors, Hammer, Scaling, Wrench } from "lucide-react";

export default function ToolsSection() {
  const tools = [
    {
      name: "High-Grade Hand Pruners",
      description: "Essential for precision cuts on fruiting wood. Maintained daily for sharp, clean cuts that heal quickly and prevent disease.",
      icon: <Scissors className="w-8 h-8 text-primary" />
    },
    {
      name: "Commercial Loppers",
      description: "Used for thicker branches and structural shaping. Enables fast canopy opening without fatigue over long shifts.",
      icon: <Wrench className="w-8 h-8 text-primary" />
    },
    {
      name: "Orchard Ladders",
      description: "Expertly navigated tripod ladders for stable access to high canopies, prioritizing safety and efficiency in uneven terrain.",
      icon: <Scaling className="w-8 h-8 text-primary" />
    },
    {
      name: "Pruning Saws",
      description: "For major structural corrections and rejuvenation pruning in older, overgrown orchards (especially olive and citrus).",
      icon: <Hammer className="w-8 h-8 text-primary" />
    }
  ];

  return (
    <section id="tools" className="py-24 bg-background relative border-t border-primary/10">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Professional <span className="text-primary">Equipment</span>
          </h2>
          <div className="w-20 h-1.5 bg-accent mx-auto mb-6" />
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            High-quality tools are an extension of the worker. Proper maintenance and selection are key to commercial speed and tree health.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-black/5 dark:bg-white/5 p-8 rounded-2xl hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors border border-transparent hover:border-primary/20"
            >
              <div className="bg-white dark:bg-zinc-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                {tool.icon}
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">{tool.name}</h3>
              <p className="text-foreground/70 leading-relaxed text-sm">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
