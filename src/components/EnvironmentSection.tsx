"use client";

import { motion } from "framer-motion";
import { ThermometerSun, Clock, Users, Timer } from "lucide-react";

export default function EnvironmentSection() {
  const factors = [
    {
      title: "Extreme Heat Endurance",
      desc: "Proven ability to maintain high productivity in 40°C+ (104°F+) conditions typical of Middle Eastern summers.",
      icon: <ThermometerSun className="w-6 h-6 text-accent" />
    },
    {
      title: "Long Operational Hours",
      desc: "Accustomed to 10-12 hour field shifts during peak pruning seasons to meet commercial deadlines.",
      icon: <Clock className="w-6 h-6 text-primary" />
    },
    {
      title: "Team Synchronization",
      desc: "Experience working seamlessly within large crews, coordinating ladder movements and debris clearing.",
      icon: <Users className="w-6 h-6 text-secondary" />
    },
    {
      title: "Fast-Paced Targets",
      desc: "Thrives in environments driven by daily quotas and piece-rate expectations without sacrificing cut quality.",
      icon: <Timer className="w-6 h-6 text-primary-light" />
    }
  ];

  return (
    <section id="environment" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Built for <br /><span className="text-accent">Harsh Conditions</span>
            </h2>
            <div className="w-20 h-1.5 bg-accent mb-8" />
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Commercial agriculture isn't just about knowing how to prune; it's about being able to execute that knowledge consistently under physical duress. I bring resilience and stamina to every field operation.
            </p>
            <a href="#contact" className="inline-block px-8 py-3 bg-accent text-primary font-bold rounded-full hover:bg-white transition-colors">
              Hire For Your Next Season
            </a>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {factors.map((factor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-colors"
              >
                <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  {factor.icon}
                </div>
                <h3 className="font-heading text-xl font-bold mb-2">{factor.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{factor.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
