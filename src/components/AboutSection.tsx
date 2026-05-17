"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Sun, Globe, Leaf } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    {
      icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
      title: "Commercial Scale",
      description: "Consistent production of 80-120 trees daily with focus on quality."
    },
    {
      icon: <Sun className="w-6 h-6 text-accent" />,
      title: "Climate Resilient",
      description: "Proven endurance in extreme heat (40°C+) and harsh field conditions."
    },
    {
      icon: <Globe className="w-6 h-6 text-secondary" />,
      title: "H-2A Ready",
      description: "Fully prepared for international relocation and seasonal contracts."
    },
    {
      icon: <Leaf className="w-6 h-6 text-primary-light" />,
      title: "Multi-Crop Expert",
      description: "Specialized in olives, citrus, stone fruits, and vineyard systems."
    }
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Subtle background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Field Expertise Meets <span className="text-primary">Commercial Productivity</span>
            </h2>
            <div className="w-20 h-1.5 bg-accent mb-8" />
            
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              I am Ahmed AboElmagd, a dedicated Fruit Tree Pruning Specialist with over 7 years of hands-on experience in commercial orchards across Egypt. My expertise lies not in theoretical agriculture, but in practical, high-efficiency field work.
            </p>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              I understand the critical balance between tree vigor, sunlight optimization, and fruit production. Whether it's structural pruning for a young high-density citrus block, or rejuvenating mature olive groves, I deliver precise cuts at a commercial pace. I am built for the physical demands of agriculture and thrive in team-based, goal-oriented environments.
            </p>
            
            <div className="flex items-center gap-4 text-primary font-medium">
              <span className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                7+ Years Field Experience
              </span>
              <span className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                Safety First
              </span>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-white dark:bg-zinc-900/50 p-6 rounded-2xl border border-primary/10 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="bg-background w-12 h-12 rounded-xl flex items-center justify-center mb-4 border border-primary/5">
                  {item.icon}
                </div>
                <h3 className="font-heading text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
