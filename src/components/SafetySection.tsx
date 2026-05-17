"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HardHat, TriangleAlert } from "lucide-react";

export default function SafetySection() {
  const principles = [
    {
      title: "Ladder Protocol",
      desc: "Strict adherence to 3-point contact rules on tripod orchard ladders. Secure placement on uneven soil and hillsides.",
      icon: <TriangleAlert className="w-6 h-6 text-primary" />
    },
    {
      title: "Tool Handling",
      desc: "Safe carrying sheaths, clear communication before dropping branches, and proper distancing between workers in tight rows.",
      icon: <HardHat className="w-6 h-6 text-primary" />
    },
    {
      title: "Quality Control",
      desc: "Balancing speed with precision to ensure cuts are flush, preventing disease entry points and long-term tree damage.",
      icon: <ShieldCheck className="w-6 h-6 text-primary" />
    }
  ];

  return (
    <section id="safety" className="py-24 bg-background relative border-t border-primary/10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            {principles.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex items-start gap-6 bg-black/5 dark:bg-white/5 p-6 rounded-2xl"
              >
                <div className="bg-white dark:bg-zinc-800 p-3 rounded-xl shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-foreground/70 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-right"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Safety & <span className="text-primary">Precision</span>
            </h2>
            <div className="w-20 h-1.5 bg-accent ml-auto mb-8" />
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              In commercial farming, an injury is a liability that costs time and money. I prioritize rigorous safety standards without compromising on the daily piece-rate or quota.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              My approach ensures that every worker on the team is aware of their surroundings, preventing accidents during dense canopy clearing or high-ladder operations.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
