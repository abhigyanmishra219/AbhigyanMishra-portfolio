"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileDown,
  Mail,
  CheckCircle2,
  Terminal,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { personalInfo } from "@/data/portfolioData";
import { StatusBadge } from "./StatusBadge";
import { CopyButton } from "./CopyButton";
import { cn } from "@/lib/utils";

export function Hero() {
  const [resumeDownloaded, setResumeDownloaded] = useState(false);

  const handleResumeDownload = () => {
    setResumeDownloaded(true);
    setTimeout(() => setResumeDownloaded(false), 4000);
  };

  return (
    <section
      id="about"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background radial violet glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(139,92,246,0.15),rgba(9,9,11,0))] opacity-90"
        aria-hidden="true"
      />

      {/* Subtle grid pattern background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status indicator */}
            <div className="mb-5 inline-flex items-center gap-2">
              <StatusBadge text={personalInfo.status} />
              <span className="text-xs text-zinc-500 hidden sm:inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-violet-400" />
                Sole Engineer Experience
              </span>
            </div>

            {/* Name */}
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-100"
            >
              Hi, I&apos;m{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-200 to-violet-300">
                {personalInfo.name}
              </span>
            </h1>

            {/* Title / Subheading */}
            <p className="mt-3 text-xl sm:text-2xl font-medium text-zinc-300 tracking-tight flex items-center flex-wrap gap-2">
              <span>Software Engineer</span>
              <span className="text-zinc-600 font-light">·</span>
              <span className="text-violet-400 font-medium">
                Full-Stack Developer
              </span>
            </p>

            {/* Summary */}
            <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="#projects"
                className={cn(
                  "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200",
                  "bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-950/50",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
                  "hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:translate-y-[-1px]"
                )}
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={personalInfo.resumePath}
                download="Abhigyan_Mishra_Resume.pdf"
                onClick={handleResumeDownload}
                className={cn(
                  "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  "bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 hover:border-zinc-700",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
                  "hover:translate-y-[-1px]"
                )}
                aria-label="Download Abhigyan Mishra's Resume PDF"
              >
                <FileDown className="w-4 h-4 text-violet-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Resume downloaded toast notification */}
            {resumeDownloaded && (
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Resume PDF download started (Abhigyan_Mishra_Resume.pdf)</span>
              </div>
            )}

            {/* Social & Contact Strip */}
            <div className="mt-8 pt-6 border-t border-zinc-900 w-full flex flex-wrap items-center gap-4 text-sm text-zinc-400">
              <span className="text-xs uppercase tracking-wider text-zinc-500 font-medium">
                Connect:
              </span>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded p-1"
                aria-label="Abhigyan Mishra's GitHub Profile"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded p-1"
                aria-label="Abhigyan Mishra's LinkedIn Profile"
              >
                <LinkedInIcon className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>

              <div className="hidden sm:inline-flex items-center gap-2 text-zinc-400">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded p-1"
                  aria-label="Send email to Abhigyan Mishra"
                >
                  <Mail className="w-4 h-4 text-violet-400" />
                  <span>{personalInfo.email}</span>
                </a>
                <CopyButton
                  textToCopy={personalInfo.email}
                  label="Copy"
                  ariaLabel="Copy email address"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Code/Architecture Card */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl bg-zinc-900/70 border border-zinc-800/80 shadow-2xl backdrop-blur-md overflow-hidden group hover:border-zinc-700/80 transition-all duration-300">
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-950/80 border-b border-zinc-800/70">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs text-zinc-400 font-mono ml-2 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-violet-400" />
                    developer-profile.ts
                  </span>
                </div>
                <span className="text-[11px] text-zinc-400 font-mono">
                  TypeScript
                </span>
              </div>

              {/* Code Snippet Body */}
              <div className="p-5 font-mono text-xs sm:text-sm text-zinc-300 leading-relaxed overflow-x-auto">
                <p className="text-zinc-500">{"// Core Candidate Snapshot"}</p>
                <p>
                  <span className="text-violet-400">const</span>{" "}
                  <span className="text-emerald-400">candidate</span> = &#123;
                </p>
                <div className="pl-4 space-y-1 my-1">
                  <p>
                    <span className="text-zinc-400">name:</span>{" "}
                    <span className="text-amber-300">
                      &quot;{personalInfo.name}&quot;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-zinc-400">role:</span>{" "}
                    <span className="text-amber-300">
                      &quot;Software Engineer&quot;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-zinc-400">coreStack:</span> [
                    <span className="text-violet-300">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-violet-300">&quot;TypeScript&quot;</span>,{" "}
                    <span className="text-violet-300">&quot;React&quot;</span>,{" "}
                    <span className="text-violet-300">&quot;Tailwind CSS&quot;</span>
                    ],
                  </p>
                  <p>
                    <span className="text-zinc-400">soleEngineerClientApps:</span>{" "}
                    <span className="text-violet-400 font-semibold">2</span>,{" "}
                    <span className="text-zinc-500">{"// CRM & ERP"}</span>
                  </p>
                  <p>
                    <span className="text-zinc-400">education:</span>{" "}
                    <span className="text-amber-300">
                      &quot;B.Tech CSE (2023–2027)&quot;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-zinc-400">focus:</span>{" "}
                    <span className="text-zinc-300">[</span>
                  </p>
                  <p className="pl-4 text-emerald-300/90">
                    &quot;Pixel-Perfect UI Architecture&quot;,
                  </p>
                  <p className="pl-4 text-emerald-300/90">
                    &quot;Responsive Performance (Core Web Vitals)&quot;,
                  </p>
                  <p className="pl-4 text-emerald-300/90">
                    &quot;Reliable API &amp; State Management&quot;
                  </p>
                  <p className="text-zinc-300">],</p>
                  <p>
                    <span className="text-zinc-400">availability:</span>{" "}
                    <span className="text-emerald-400 font-medium">
                      &quot;Immediate / High Impact&quot;
                    </span>
                  </p>
                </div>
                <p>&#125;;</p>
              </div>

              {/* Bottom Quick-Action Bar */}
              <div className="px-5 py-3 bg-zinc-950/70 border-t border-zinc-850 flex items-center justify-between text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Roorkee Institute of Technology
                </span>
                <Link
                  href="#contact"
                  className="text-violet-400 hover:text-violet-300 flex items-center gap-1 font-medium transition-colors"
                >
                  Get in touch
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
