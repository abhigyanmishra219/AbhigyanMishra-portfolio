import React from "react";
import { ExternalLink, ShieldCheck, Layers } from "lucide-react";
import { Project } from "@/data/portfolioData";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300",
        "bg-zinc-900/60 hover:bg-zinc-900/90 border border-zinc-800/80 hover:border-zinc-700/80",
        "shadow-lg hover:shadow-xl hover:shadow-violet-950/20 backdrop-blur-sm",
        "focus-within:ring-2 focus-within:ring-violet-500/60",
        featured && "md:col-span-2 border-zinc-800 bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-zinc-950/90"
      )}
    >
      <div>
        {/* Top Badges & Type */}
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-2">
            {project.isProduction ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-950/60 border border-emerald-800/60 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Production / Client</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-violet-950/60 border border-violet-800/60 text-violet-300">
                <Layers className="w-3.5 h-3.5" />
                <span>Full-Stack Application</span>
              </span>
            )}
            <span className="text-xs text-zinc-400 font-mono">
              {project.clientType || project.category}
            </span>
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live deployment of ${project.title}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-violet-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded p-1"
            >
              <span className="hidden sm:inline">Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100 group-hover:text-violet-200 transition-colors">
          {project.title}
        </h3>

        {/* Project Description */}
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Tech Stack & Action Footer */}
      <div className="mt-6 pt-5 border-t border-zinc-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Tech tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-950/80 border border-zinc-800/80 text-zinc-300 group-hover:border-zinc-700/80 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Live Demo or Status */}
        <div className="flex items-center gap-3">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all",
                "bg-zinc-800 hover:bg-violet-600 text-zinc-200 hover:text-white border border-zinc-700 hover:border-violet-500",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              )}
            >
              <span>Explore Live</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="text-xs text-zinc-400 italic">
              Full-Stack Architecture
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
