"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

import { ScreenshotCarousel } from "./ScreenshotCarousel";

interface BentoCardProps {
  title: string;
  description: string;
  tags?: string[];
  link?: string;
  icon?: string;
  screenshots?: string[];
  className?: string;
  featured?: boolean;
}

export function BentoCard({
  title,
  description,
  tags,
  link,
  icon,
  screenshots,
  className,
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className={cn(
        "glass group relative overflow-hidden rounded-3xl transition-all duration-300 flex flex-col h-full",
        className
      )}
    >
      {screenshots && screenshots.length > 0 && (
        <div className="relative w-full overflow-hidden border-b border-white/10 bg-black/40 h-[480px]">
          <ScreenshotCarousel screenshots={screenshots} />
          <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent pointer-events-none" />
          
          {icon && (
            <div className="absolute bottom-4 left-6 h-12 w-12 overflow-hidden rounded-xl border border-white/20 shadow-2xl z-20">
              <img src={icon} alt={`${title} icon`} className="h-full w-full object-cover" />
            </div>
          )}
        </div>
      )}
      
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="mb-1.5 text-lg font-bold tracking-tight text-white">
            {title}
          </h3>
          <p className="text-muted-foreground text-xs leading-relaxed text-gray-400 line-clamp-3 sm:text-sm">
            {description}
          </p>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-gray-300 border border-white/10 sm:text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
          
          {link && link !== "#" && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/10 p-1.5 transition-colors hover:bg-white/20 sm:p-2"
            >
              <ExternalLink className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
            </a>
          )}
        </div>
      </div>
      
      {/* Subtle glow effect on hover */}
      <div className="absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-linear-to-br from-indigo-500/10 via-transparent to-teal-500/10 pointer-events-none" />
    </motion.div>
  );
}
