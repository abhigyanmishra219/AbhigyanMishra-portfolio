import React from "react";
import { education } from "@/data/portfolioData";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-28 relative scroll-mt-20 border-t border-zinc-900"
      aria-labelledby="education-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-violet-400 mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2
            id="education-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100"
          >
            Education &amp; Foundations
          </h2>
          <p className="mt-2 text-base text-zinc-400 max-w-2xl">
            Formal undergraduate training in computer science, software engineering principles,
            and algorithmic problem solving.
          </p>
        </div>

        {/* Education Card */}
        <div className="space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-6 sm:p-8 hover:bg-zinc-900/80 hover:border-zinc-700/80 transition-all shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 border-b border-zinc-800/70">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-zinc-100">
                    {item.degree}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="text-base font-medium text-violet-400">
                      {item.institution}
                    </span>
                    <span className="text-zinc-600 hidden sm:inline">•</span>
                    <span className="text-xs text-zinc-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                      Roorkee, Uttarakhand, India
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 bg-zinc-950/80 px-3.5 py-1.5 rounded-lg border border-zinc-800/80 w-fit">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{item.period}</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                <div className="md:col-span-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Curriculum &amp; Core Disciplines
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-850">
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-200 mb-2">
                    <Award className="w-4 h-4 text-violet-400" />
                    <span>Degree Progress</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-normal">
                    Expected Graduation in 2027. Active focus on production-grade
                    frontend development and software craftsmanship.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
