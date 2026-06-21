"use client";

import Link from "next/link";
import { Github, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 px-4 py-12">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-[8px] font-bold text-white">
            C
          </div>
          <span className="text-sm text-white/40">
            CpyCoder — built by{" "}
            <Link href="https://github.com/mafex11" target="_blank" className="text-white/60 hover:text-white transition-colors">
              mafex
            </Link>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link href="https://github.com/mafex11" target="_blank" className="text-white/30 hover:text-white/70 transition-colors">
            <Github className="w-4 h-4" />
          </Link>
          <Link href="https://twitter.com/mafexuwu" target="_blank" className="text-white/30 hover:text-white/70 transition-colors">
            <Twitter className="w-4 h-4" />
          </Link>
          <Link href="mailto:sudhanshuk1140@gmail.com" className="text-white/30 hover:text-white/70 transition-colors">
            <Mail className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
