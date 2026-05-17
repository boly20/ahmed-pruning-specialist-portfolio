"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-zinc-900 text-white relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Available for <span className="text-accent">H-2A Contracts</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6" />
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Ready to deploy for the upcoming pruning season. Experienced, documented, and fully prepared for international agricultural operations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 p-8 rounded-2xl border border-white/10"
          >
            <h3 className="font-heading text-2xl font-bold mb-6 text-primary-light">Direct Contact</h3>
            
            <div className="space-y-6">
              <a href="https://wa.me/201066793672" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-accent transition-colors">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-white/50 mb-1">WhatsApp / Phone</p>
                  <p className="font-medium">+20 106 679 3672</p>
                </div>
              </a>

              <a href="mailto:aaboelmagd310@gmail.com" className="flex items-center gap-4 hover:text-accent transition-colors">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-white/50 mb-1">Email</p>
                  <p className="font-medium">aaboelmagd310@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-white/50 mb-1">Location</p>
                  <p className="font-medium">Egypt (Available for Relocation)</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-primary/20 p-8 rounded-2xl border border-primary/30 flex flex-col justify-center"
          >
            <h3 className="font-heading text-2xl font-bold mb-6">Why Hire Me?</h3>
            <ul className="space-y-4">
              {[
                "7+ years of verifiable commercial experience",
                "Capable of 100+ trees/day output",
                "Expert in olive, citrus, and stone fruit",
                "Physically fit for 40°C+ heat and 12hr shifts",
                "Strict adherence to safety protocols",
                "Clean record, ready for visa processing"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
