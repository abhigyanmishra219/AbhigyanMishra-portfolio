import React from "react";
import { experience } from "@/data/portfolioData";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 relative scroll-mt-20 border-t border-zinc-900"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-violet-400 mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2
            id="experience-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100"
          >
            Engineering Experience
          </h2>
          <p className="mt-2 text-base text-zinc-400 max-w-2xl">
            Practical engineering track record covering autonomous full-stack product
            delivery, sole-engineer client development, and structured software traineeship.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-zinc-800 space-y-12">
          {experience.map((item) => (
            <div key={item.id} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full bg-zinc-900 border-2 border-violet-500 group-hover:border-violet-400 group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(139,92,246,0.5)]" />

              {/* Experience Card */}
              <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-6 sm:p-7 hover:bg-zinc-900/80 hover:border-zinc-700/80 transition-all shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-800/70">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-xl font-semibold text-zinc-100">
                        {item.role}
                      </h3>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-950/70 border border-violet-800/60 text-violet-300">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-base font-medium text-violet-400/90 mt-1">
                      {item.company}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 bg-zinc-950/80 px-3 py-1.5 rounded-md border border-zinc-800/80 w-fit">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Points */}
                <ul className="mt-5 space-y-3">
                  {item.points.map((point, pIndex) => (
                    <li
                      key={pIndex}
                      className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
