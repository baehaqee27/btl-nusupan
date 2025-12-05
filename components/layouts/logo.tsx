"use client";

import { Zap } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 font-bold text-xl ${className}`}>
      <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-blue-500/20">
        <Zap className="w-5 h-5 fill-current" />
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-background animate-pulse" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-foreground tracking-tight">BTL</span>
        <span className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase">
          Nusupan
        </span>
      </div>
    </div>
  );
}
