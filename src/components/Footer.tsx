"use client";

import Link from "next/link";
import { Github, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-black/5 px-4 py-10">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center text-[8px] font-bold text-white">
            C
          </div>
          <span className="text-sm text-black/35">
            CpyCoder — built by{" "}
            <Link href="https://github.com/mafex11" target="_blank" className="text-black/50 hover:text-black transition-colors">
              mafex
            </Link>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link href="https://github.com/mafex11" target="_blank" className="text-black/25 hover:text-black/60 transition-colors">
            <Github className="w-4 h-4" />
          </Link>
          <Link href="https://twitter.com/mafexuwu" target="_blank" className="text-black/25 hover:text-black/60 transition-colors">
            <Twitter className="w-4 h-4" />
          </Link>
          <Link href="mailto:sudhanshuk1140@gmail.com" className="text-black/25 hover:text-black/60 transition-colors">
            <Mail className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
