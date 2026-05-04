import React from "react";
import { twMerge } from "tailwind-merge";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={twMerge(
        "relative overflow-hidden rounded-lg bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-8 transition-all hover:bg-white/10 hover:border-brand-cyan/30 group",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
