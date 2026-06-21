"use client";

import { motion } from "framer-motion";
import { LiquidGlass } from "react-liquid-glass-svg";
import Link from "next/link";
import { Github } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-2xl"
    >
      <LiquidGlass
        glassBorder
        backdropBlur={8}
        tintColor="rgba(255,255,255,0.05)"
        displacementScale={40}
        className="rounded-2xl px-5 py-2.5"
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white">
              C
            </div>
            <span className="font-semibold text-sm text-white/90 group-hover:text-white transition-colors">
              CpyCoder
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-5 text-[13px] text-white/50">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#demo" className="hover:text-white transition-colors">Demo</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="https://github.com/mafex11/cpycoder2"
              target="_blank"
              className="p-1.5 rounded-md text-white/50 hover:text-white hover:bg-white/5 transition-all"
            >
              <Github className="w-4 h-4" />
            </Link>
            <Link
              href="https://marketplace.visualstudio.com/items/?itemName=Mafex.cpycoder"
              target="_blank"
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-medium hover:from-violet-500 hover:to-purple-500 transition-all shadow-lg shadow-purple-500/20"
            >
              Install
            </Link>
          </div>
        </div>
      </LiquidGlass>
    </motion.nav>
  );
}
