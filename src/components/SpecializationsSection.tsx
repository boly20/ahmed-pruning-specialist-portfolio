"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function SpecializationsSection() {
  const specializations = [
    {
      title: "Olive Pruning",
      description: "Expert shaping to balance sunlight and vegetative growth, maximizing fruit yield in both high-density and traditional olive groves.",
      image: "/images/olive_pruning.png"
    },
    {
      title: "Citrus Canopy Management",
      description: "Precision interior clearing and deadwood removal to improve airflow and reduce pest pressure in commercial citrus blocks.",
      image: "/images/citrus_canopy.png"
    },
    {
      title: "Grapevine Pruning",
      description: "Fast and precise cane and spur pruning. Skilled in training systems like VSP (Vertical Shoot Positioned) for premium vineyard operations.",
      image: "/images/grapevine_pruning.png"
    },
    {
      title: "Stone Fruit Optimization",
      description: "Dormant and summer pruning strategies for peach, apricot, and plum trees to promote strong fruiting wood and prevent branch breakage.",
      image: "/images/stone_fruit_pruning.png"
    }
  ];

  return (
    <section id="specializations" className="py-24 bg-black/5 dark:bg-white/5 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Crop <span className="text-primary">Specializations</span>
          </h2>
          <div className="w-20 h-1.5 bg-accent mx-auto mb-6" />
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Targeted pruning strategies for different fruit types, optimized for commercial-scale production and tree health.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specializations.map((spec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={spec.image}
                  alt={spec.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-heading text-2xl font-bold mb-2">{spec.title}</h3>
                <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-3">
                  {spec.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
