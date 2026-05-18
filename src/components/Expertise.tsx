"use client";

import { expertise } from "@/lib/data";
import { Brain, Code, Smartphone, Plane } from "lucide-react";
import { motion } from "framer-motion";

const iconMap = {
  Brain: Brain,
  Smartphone: Smartphone,
  Code: Code,
  Plane: Plane,
};

export function Expertise() {
  return (
    <section id="expertise" className="py-24 px-4 bg-background">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Specialized <span className="text-teal-glow">Expertise</span>
          </h2>
          <p className="mt-4 text-gray-400">
            Blending deep technical knowledge with industry-specific requirements.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-8 transition-all hover:bg-white/5"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-indigo-500/10 p-4 text-indigo-glow">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mb-4 text-xl font-bold text-white">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
