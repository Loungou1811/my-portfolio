"use client";

import { projects } from "@/lib/data";
import { BentoCard } from "./BentoCard";

export function Projects() {
  const featuredProject = projects.find((p) => p.isFeatured);
  const otherProjects = projects.filter((p) => !p.isFeatured);

  return (
    <section id="projects" className="py-24 px-4 bg-background">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected <span className="text-indigo-glow">Projects</span>
          </h2>
          <p className="mt-4 text-gray-400">
            A showcase of my work in Flutter, Mission-Critical Aviation Apps, and AI.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <BentoCard
              key={project.title}
              title={project.title}
              description={project.description}
              tags={project.tags}
              link={project.link}
              icon={project.icon}
              screenshots={project.screenshots}
              className="h-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
