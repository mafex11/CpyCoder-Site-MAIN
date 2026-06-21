"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-2xl"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-2.5 rounded-full border border-black/8 bg-white/80 backdrop-blur-md shadow-sm">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-[10px] font-bold text-white">
            C
          </div>
          <span className="font-semibold text-sm text-black group-hover:text-black/70 transition-colors">
            CpyCoder
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-5 text-[13px] text-black/50">
          <a href="#features" className="hover:text-black transition-colors">Features</a>
          <a href="#demo" className="hover:text-black transition-colors">Demo</a>
          <a href="#how-it-works" className="hover:text-black transition-colors">How it works</a>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="https://github.com/mafex11/cpycoder2"
            target="_blank"
            className="p-1.5 rounded-full text-black/40 hover:text-black hover:bg-black/5 transition-all"
          >
            <Github className="w-4 h-4" />
          </Link>
          <Link
            href="https://marketplace.visualstudio.com/items/?itemName=Mafex.cpycoder"
            target="_blank"
            className="px-4 py-1.5 rounded-full bg-black text-white text-xs font-medium hover:bg-black/80 transition-all"
          >
            Install
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
