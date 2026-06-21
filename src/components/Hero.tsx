"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Copy } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black/8 bg-black/[0.02] text-sm text-black/60 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-black/40" />
          <span>v2.0 — Now with smart compression</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6"
        >
          <span className="text-black">Feed your AI</span>
          <br />
          <span className="text-black/30">the context it needs</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg text-black/45 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Copy your repo files — compressed, structured, AI-optimized — to clipboard
          in one click. Works with ChatGPT, Claude, Gemini, and any chat interface.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16"
        >
          <Link
            href="https://marketplace.visualstudio.com/items/?itemName=Mafex.cpycoder"
            target="_blank"
            className="group flex items-center gap-2 px-7 py-3 rounded-full bg-black text-white font-medium hover:bg-black/85 transition-all hover:scale-[1.02]"
          >
            Install Extension
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="https://github.com/mafex11/cpycoder2"
            target="_blank"
            className="flex items-center gap-2 px-7 py-3 rounded-full border border-black/10 text-black/70 font-medium hover:bg-black/[0.03] hover:text-black transition-all hover:scale-[1.02]"
          >
            View on GitHub
          </Link>
        </motion.div>

        {/* Code preview card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="rounded-2xl border border-black/8 bg-black/[0.02] p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
              </div>
              <span className="text-xs text-black/30 font-mono">context.xml</span>
              <div className="ml-auto flex items-center gap-1.5 text-black/30 text-xs">
                <Copy className="w-3 h-3" />
                <span>Copied</span>
              </div>
            </div>
            <pre className="text-left text-sm font-mono leading-relaxed overflow-x-auto">
              <code className="text-black/60">
                <span className="text-black/80">{'<project_structure>'}</span>{'\n'}
                <span className="text-black/40">{'  src/'}</span>{'\n'}
                <span className="text-black/40">{'    components/'}</span>{'\n'}
                <span className="text-black/40">{'    utils/'}</span>{'\n'}
                <span className="text-black/40">{'    app.tsx'}</span>{'\n'}
                <span className="text-black/80">{'</project_structure>'}</span>{'\n\n'}
                <span className="text-black/80">{'<file path="src/app.tsx">'}</span>{'\n'}
                <span className="text-black/50">{'import { render } from '}</span><span className="text-black/70">{`'react-dom'`}</span>{'\n'}
                <span className="text-black/50">{'import App from '}</span><span className="text-black/70">{`'./components/App'`}</span>{'\n'}
                <span className="text-black/40">{'render(<App />, root)'}</span>{'\n'}
                <span className="text-black/80">{'</file>'}</span>
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
