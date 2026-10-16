import React from "react";
import { skillCategories } from "@/data/portfolioData";
import { Code2, Cpu, Database, Wrench } from "lucide-react";

export function Skills() {
  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Code2 className="w-4 h-4 text-violet-400" />;
      case 1:
        return <Cpu className="w-4 h-4 text-emerald-400" />;
      case 2:
        return <Database className="w-4 h-4 text-blue-400" />;
      case 3:
      default:
        return <Wrench className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <section
      id="skills"
      className="py-20 md:py-28 relative scroll-mt-20 border-t border-zinc-900"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-violet-400 mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>Core Competencies</span>
          </div>
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100"
          >
            Technical Skills
          </h2>
          <p className="mt-2 text-base text-zinc-400 max-w-2xl">
            A verified repertoire of modern programming languages, frontend libraries,
            server-side runtimes, and developer tooling utilized across production client systems.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-6 flex flex-col justify-between hover:bg-zinc-900/80 hover:border-zinc-700/80 transition-all shadow-sm group"
            >
              <div>
                <div className="flex items-center gap-2.5 pb-4 border-b border-zinc-800/70 mb-5">
                  <div className="p-2 rounded-lg bg-zinc-950/80 border border-zinc-800 group-hover:border-violet-500/40 transition-colors">
                    {getCategoryIcon(index)}
                  </div>
                  <h3 className="text-base font-semibold text-zinc-200">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-950/80 text-zinc-300 border border-zinc-850 hover:border-violet-500/50 hover:text-white transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-850/60 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                <span>Verified</span>
                <span>Production Tested</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
