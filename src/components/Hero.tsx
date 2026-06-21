"use client";

import { motion } from "framer-motion";
import { LiquidGlass } from "react-liquid-glass-svg";
import Link from "next/link";
import { ArrowRight, Sparkles, Copy } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-white/70 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span>v2.0 — Now with smart compression</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6"
        >
          <span className="text-white">Feed your AI</span>
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            the context it needs
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Copy your repo files — compressed, structured, AI-optimized — to clipboard
          in one click. Works with ChatGPT, Claude, Gemini, and any chat interface.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="https://marketplace.visualstudio.com/items/?itemName=Mafex.cpycoder"
            target="_blank"
            className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium hover:from-violet-500 hover:to-purple-500 transition-all shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.02]"
          >
            Install Extension
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="https://github.com/mafex11/cpycoder2"
            target="_blank"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/10 bg-white/5 text-white/80 font-medium hover:bg-white/10 hover:text-white transition-all hover:scale-[1.02]"
          >
            View on GitHub
          </Link>
        </motion.div>

        {/* Glass demo card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="relative max-w-3xl mx-auto"
        >
          <LiquidGlass
            glassBorder
            backdropBlur={6}
            tintColor="rgba(255,255,255,0.06)"
            displacementScale={80}
            className="rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-xs text-white/30 font-mono">context.xml</span>
              <div className="ml-auto flex items-center gap-1.5 text-white/40 text-xs">
                <Copy className="w-3 h-3" />
                <span>Copied!</span>
              </div>
            </div>
            <pre className="text-left text-sm font-mono leading-relaxed overflow-x-auto">
              <code className="text-white/70">
                <span className="text-purple-400">{'<project_structure>'}</span>{'\n'}
                <span className="text-white/40">{'  src/'}</span>{'\n'}
                <span className="text-white/40">{'    components/'}</span>{'\n'}
                <span className="text-white/40">{'    utils/'}</span>{'\n'}
                <span className="text-white/40">{'    app.tsx'}</span>{'\n'}
                <span className="text-purple-400">{'</project_structure>'}</span>{'\n\n'}
                <span className="text-purple-400">{'<file path="src/app.tsx">'}</span>{'\n'}
                <span className="text-blue-400">{'import'}</span>{' { render } '}<span className="text-blue-400">from</span>{' '}<span className="text-green-400">{`'react-dom'`}</span>{'\n'}
                <span className="text-blue-400">{'import'}</span>{' App '}<span className="text-blue-400">from</span>{' '}<span className="text-green-400">{`'./components/App'`}</span>{'\n'}
                <span className="text-white/50">{'render(<App />, root)'}</span>{'\n'}
                <span className="text-purple-400">{'</file>'}</span>
              </code>
            </pre>
          </LiquidGlass>

          {/* Glow effect behind the card */}
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-r from-violet-600/20 via-purple-600/10 to-indigo-600/20 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
