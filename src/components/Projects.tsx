import React from "react";
import { projects } from "@/data/portfolioData";
import { ProjectCard } from "./ProjectCard";
import { FolderGit2, ShieldCheck } from "lucide-react";

export function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-28 relative scroll-mt-20 border-t border-zinc-900"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-violet-400 mb-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Selected Works</span>
            </div>
            <h2
              id="projects-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100"
            >
              Client &amp; Full-Stack Systems
            </h2>
            <p className="mt-2 text-base text-zinc-400 max-w-2xl">
              Production-grade platforms and systems engineered with modern web
              frameworks, focusing on real-world workflow efficiency, responsive
              design, and maintainable software architecture.
            </p>
          </div>

          <div className="text-xs text-zinc-500 font-mono">
            <span>4 Key Systems Featured</span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={index === 0}
            />
          ))}
        </div>

        {/* Client & Production Security Notice */}
        <div className="mt-10 p-4 rounded-xl bg-zinc-950/80 border border-zinc-850/80 flex items-start sm:items-center gap-3 text-xs text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong className="text-zinc-300 font-medium">Production Integrity:</strong>{" "}
            All enterprise and client applications link directly to authorized,
            live production domains. Proprietary backend repositories, client data,
            and confidential credentials are protected in accordance with professional engineering ethics.
          </p>
        </div>
      </div>
    </section>
  );
}
