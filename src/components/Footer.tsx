"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { navLinks, personalInfo } from "@/data/portfolioData";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12 text-zinc-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-zinc-900">
          {/* Brand */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-xs text-zinc-200">
                AM
              </div>
              <span className="font-semibold text-zinc-200 text-sm">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs text-zinc-400 max-w-sm">
              Software Engineer &amp; Full-Stack Developer crafting high-performance,
              scalable, and user-friendly digital solutions.
            </p>
          </div>

          {/* Quick Nav */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-4 text-xs font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-zinc-200 transition-colors py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2 rounded-lg bg-zinc-900/80 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2 rounded-lg bg-zinc-900/80 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-blue-400 transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email"
              className="p-2 rounded-lg bg-zinc-900/80 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-violet-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="p-2 rounded-lg bg-zinc-900/80 border border-zinc-850 hover:border-violet-500/50 text-zinc-400 hover:text-white transition-colors ml-2"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Credits & Status */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>
            © 2026 {personalInfo.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span>Built with Next.js &amp; TypeScript</span>
            <span className="hidden sm:inline text-zinc-700">•</span>
            <span className="hidden sm:inline">Roorkee, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
