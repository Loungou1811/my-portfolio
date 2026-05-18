"use client";

import { contact } from "@/lib/data";
import { Globe, Briefcase, Mail } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <footer className="border-t border-white/5 bg-background py-12 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Amine Loungou</h3>
            <p className="text-sm text-gray-400">
              Building intelligent solutions for the aviation and tech industries.
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <motion.a
              href={`mailto:${contact.email}`}
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-indigo-glow transition-colors"
              title="Email"
            >
              <Mail className="h-6 w-6" />
            </motion.a>
            <motion.a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-indigo-glow transition-colors"
              title="LinkedIn"
            >
              <Briefcase className="h-6 w-6" />
            </motion.a>
            <motion.a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-indigo-glow transition-colors"
              title="Facebook Page"
            >
              <Globe className="h-6 w-6" />
            </motion.a>
          </div>
        </div>
        
        <div className="mt-12 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Amine Loungou. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
