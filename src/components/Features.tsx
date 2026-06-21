"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { LiquidGlass } from "react-liquid-glass-svg";
import { Zap, Shield, FileCode, Layers, Gauge, Terminal } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Smart Compression",
    description: "Strips comments, collapses whitespace, removes noise. Your context stays readable while using fewer tokens.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: FileCode,
    title: "AI-Optimized Format",
    description: "XML, Markdown, or plain text output. Structured so LLMs can parse and reference specific files in responses.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Respects .gitignore",
    description: "Never accidentally share node_modules, env files, or build artifacts. Your secrets stay safe.",
    gradient: "from-emerald-500 to-green-500",
  },
  {
    icon: Gauge,
    title: "Token Estimation",
    description: "See exactly how many tokens you're about to paste. Never overflow your context window again.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Layers,
    title: "Project Tree",
    description: "Automatically prepends a directory structure summary. AI gets spatial awareness of your codebase.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Terminal,
    title: "Multiple Export Options",
    description: "Clipboard for quick pastes, file export for large contexts. Right-click any file to add it instantly.",
    gradient: "from-indigo-500 to-blue-500",
  },
];

export function Features() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" ref={ref} className="relative px-4 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Everything you need to
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              share context fast
            </span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Built by a developer who was tired of manually copying files into ChatGPT.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <LiquidGlass
                glassBorder
                backdropBlur={4}
                tintColor="rgba(255,255,255,0.03)"
                displacementScale={60}
                className="h-full rounded-2xl p-6 group hover:scale-[1.02] transition-transform duration-300"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{feature.description}</p>
              </LiquidGlass>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
