"use client";

import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { personalInfo } from "@/data/portfolioData";
import { CopyButton } from "./CopyButton";
import { cn } from "@/lib/utils";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative scroll-mt-20 border-t border-zinc-900"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-violet-400 mb-3 px-3 py-1 rounded-full bg-violet-950/40 border border-violet-800/40">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Outreach</span>
          </div>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-100"
          >
            Get In Touch
          </h2>
          <p className="mt-3 text-base text-zinc-400 leading-relaxed">
            Currently open to Software Engineer, Full-Stack Developer, and
            Frontend Developer roles. Reach out directly via email, phone, or LinkedIn.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {/* Email Card */}
          <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-6 hover:border-violet-500/50 hover:bg-zinc-900/80 transition-all duration-300 shadow-sm flex flex-col justify-between group">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-violet-950/60 border border-violet-800/60 text-violet-400 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-medium text-zinc-400 block mb-0.5">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-base font-semibold text-zinc-100 hover:text-violet-400 transition-colors break-all"
                  >
                    {personalInfo.email}
                  </a>
                  <p className="text-xs text-zinc-500 mt-1">
                    Send an email anytime for opportunities or inquiries
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-850/80 flex items-center justify-between gap-3">
              <a
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                  "Software Engineering Opportunity"
                )}`}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all",
                  "bg-violet-600 hover:bg-violet-500 text-white shadow-sm shadow-violet-950/50",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                )}
              >
                <span>Compose Mail</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <CopyButton
                textToCopy={personalInfo.email}
                label="Copy Email"
                ariaLabel="Copy email address to clipboard"
              />
            </div>
          </div>

          {/* Phone Card */}
          <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-6 hover:border-emerald-500/50 hover:bg-zinc-900/80 transition-all duration-300 shadow-sm flex flex-col justify-between group">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-medium text-zinc-400 block mb-0.5">
                    Phone &amp; WhatsApp
                  </span>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="text-base font-semibold text-zinc-100 hover:text-emerald-400 transition-colors"
                  >
                    {personalInfo.phoneDisplay}
                  </a>
                  <p className="text-xs text-zinc-500 mt-1">
                    Available for calls and instant messages
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-850/80 flex items-center justify-between gap-3">
              <a
                href={`tel:${personalInfo.phone}`}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all",
                  "bg-zinc-800 hover:bg-emerald-600 text-zinc-200 hover:text-white border border-zinc-700 hover:border-emerald-500",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                )}
              >
                <span>Call Directly</span>
                <Phone className="w-3.5 h-3.5" />
              </a>

              <CopyButton
                textToCopy={personalInfo.phone}
                label="Copy Number"
                ariaLabel="Copy phone number to clipboard"
              />
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-6 hover:border-blue-500/50 hover:bg-zinc-900/80 transition-all duration-300 shadow-sm flex flex-col justify-between group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-blue-950/50 border border-blue-800/50 text-blue-400 group-hover:scale-105 transition-transform">
                <LinkedInIcon className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 group-hover:translate-x-0.5 transition-transform">
                <span>View Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>

            <div>
              <span className="text-xs font-medium text-zinc-400 block mb-1">
                Professional Network
              </span>
              <h3 className="text-base font-semibold text-zinc-100 group-hover:text-blue-300 transition-colors">
                Connect on LinkedIn
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                linkedin.com/in/abhigyanmishra06
              </p>
            </div>
          </a>

          {/* GitHub Card */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-6 hover:border-violet-500/50 hover:bg-zinc-900/80 transition-all duration-300 shadow-sm flex flex-col justify-between group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-200 group-hover:scale-105 transition-transform">
                <GitHubIcon className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-violet-400 group-hover:translate-x-0.5 transition-transform">
                <span>View Repositories</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>

            <div>
              <span className="text-xs font-medium text-zinc-400 block mb-1">
                Open Source &amp; Code
              </span>
              <h3 className="text-base font-semibold text-zinc-100 group-hover:text-violet-300 transition-colors">
                Explore on GitHub
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                github.com/abhigyanmishra219
              </p>
            </div>
          </a>
        </div>

        {/* Bottom Banner Status Card */}
        <div className="rounded-2xl bg-zinc-950/80 border border-zinc-850 p-5 text-xs text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-violet-400" />
            <span>Based in India • IST (UTC+5:30)</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-zinc-300 font-medium">
              Quick Response Time • Active for Roles
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1 text-zinc-500">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Software Engineer · Full-Stack</span>
          </div>
        </div>
      </div>
    </section>
  );
}
