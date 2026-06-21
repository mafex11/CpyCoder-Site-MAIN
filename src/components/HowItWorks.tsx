"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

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
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" ref={ref} className="relative px-4 py-24 sm:py-32">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3">
            How it works
          </h2>
          <p className="text-black/40 text-base">
            Four steps, ten seconds.
          </p>
        </motion.div>

        <div className="space-y-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-black/6 bg-black/[0.015] p-5 flex gap-5 items-start hover:bg-black/[0.03] transition-colors duration-200"
            >
              <span className="text-2xl font-bold text-black/15 shrink-0 font-mono tabular-nums">
                {step.number}
              </span>
              <div>
                <h3 className="text-base font-semibold text-black mb-1">{step.title}</h3>
                <p className="text-sm text-black/40 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
