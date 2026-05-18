"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Cpu, Plane } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center py-24 text-center px-4 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 h-[400px] w-[400px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="z-10"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-teal-glow">
          <Cpu className="h-3.5 w-3.5" />
          <span>Available for New Projects</span>
        </div>
        
        <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
          Engineering <span className="text-indigo-glow text-glow-indigo">Intelligence</span>.
          <br />
          Navigating the <span className="text-teal-glow text-glow-teal">Future</span>.
        </h1>
        
        <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-400 sm:text-xl leading-relaxed">
          Amine Loungou — Software Engineer specializing in Computer Vision, 
          Flutter, and Mission-Critical Aviation Apps.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-glow px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-shadow hover:bg-indigo-600"
          >
            View My Projects
            <ArrowRight className="h-4 w-4" />
          </motion.a>
          
          <motion.a
            href="mailto:aminloungou@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full glass px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
          >
            Get In Touch
          </motion.a>
        </div>
      </motion.div>

      {/* Floating Icons for tech vibe */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-[10%] hidden lg:block opacity-20"
      >
        <Plane className="h-12 w-12 text-indigo-glow" />
      </motion.div>
      
      <motion.div
        animate={{ 
          y: [0, 15, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 right-[10%] hidden lg:block opacity-20"
      >
        <Code className="h-12 w-12 text-teal-glow" />
      </motion.div>
    </section>
  );
}
