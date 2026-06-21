"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { LiquidGlass } from "react-liquid-glass-svg";

const steps = [
  {
    number: "01",
    title: "Open the CpyCoder panel",
    description: "Click the CpyCoder icon in your VS Code activity bar. Your project files appear — gitignored files are automatically hidden.",
  },
  {
    number: "02",
    title: "Pick your files",
    description: "Click files or folders to select them. Or right-click in the explorer to add files. Use 'Select Open Editors' to grab all your tabs.",
  },
  {
    number: "03",
    title: "Choose format & copy",
    description: "Hit Cmd+Shift+C or click Copy. Pick XML, Markdown, or plain text. The output is compressed and formatted — ready to paste.",
  },
  {
    number: "04",
    title: "Paste into any AI",
    description: "Paste directly into ChatGPT, Claude, Gemini, or any chat interface. The AI gets structured context with a project tree.",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" ref={ref} className="relative px-4 py-24 sm:py-32">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            How it works
          </h2>
          <p className="text-white/40 text-lg">
            Four steps, ten seconds.
          </p>
        </motion.div>

        <div className="space-y-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <LiquidGlass
                glassBorder
                backdropBlur={3}
                tintColor="rgba(255,255,255,0.02)"
                displacementScale={40}
                className="rounded-xl p-6 flex gap-6 items-start group hover:scale-[1.01] transition-transform duration-300"
              >
                <span className="text-3xl font-bold bg-gradient-to-b from-violet-400 to-purple-600 bg-clip-text text-transparent shrink-0 font-mono">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{step.description}</p>
                </div>
              </LiquidGlass>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
