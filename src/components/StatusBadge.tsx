import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  className?: string;
  text?: string;
}

export function StatusBadge({
  className,
  text = "Available for Opportunities",
}: StatusBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium",
        "bg-zinc-900/90 border border-zinc-800 text-zinc-300 shadow-sm backdrop-blur-sm",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>
      <span>{text}</span>
    </div>
  );
}
