"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Shield, FileCode, Layers, Gauge, Terminal } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Smart Compression",
    description: "Strips comments, collapses whitespace, removes noise. Your context stays readable while using fewer tokens.",
  },
  {
    icon: FileCode,
    title: "AI-Optimized Format",
    description: "XML, Markdown, or plain text output. Structured so LLMs can parse and reference specific files.",
  },
  {
    icon: Shield,
    title: "Respects .gitignore",
    description: "Never accidentally share node_modules, env files, or build artifacts. Your secrets stay safe.",
  },
  {
    icon: Gauge,
    title: "Token Estimation",
    description: "See exactly how many tokens you're about to paste. Never overflow your context window again.",
  },
  {
    icon: Layers,
    title: "Project Tree",
    description: "Automatically prepends a directory structure summary. AI gets spatial awareness of your codebase.",
  },
  {
    icon: Terminal,
    title: "Multiple Export Options",
    description: "Clipboard for quick pastes, file export for large contexts. Right-click any file to add it.",
  },
];

export function Features() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="relative px-4 py-24 sm:py-32">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3">
            Everything you need to
            <br />
            <span className="text-black/30">share context fast</span>
          </h2>
          <p className="text-black/40 text-base max-w-md mx-auto">
            Built by a developer who was tired of manually copying files into ChatGPT.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-2xl border border-black/6 bg-black/[0.015] p-6 hover:bg-black/[0.03] hover:border-black/10 transition-all duration-200"
            >
              <div className="w-9 h-9 rounded-xl bg-black/[0.05] flex items-center justify-center mb-4">
                <feature.icon className="w-4.5 h-4.5 text-black/60" />
              </div>
              <h3 className="text-base font-semibold text-black mb-1.5">{feature.title}</h3>
              <p className="text-sm text-black/40 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
