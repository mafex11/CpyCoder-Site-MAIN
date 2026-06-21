"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { LiquidGlass } from "react-liquid-glass-svg";
import { Check, File, Folder, ChevronRight } from "lucide-react";

const fileTree = [
  { type: "folder", name: "src", indent: 0, selected: true },
  { type: "file", name: "app.tsx", indent: 1, selected: true },
  { type: "file", name: "index.ts", indent: 1, selected: true },
  { type: "folder", name: "components", indent: 1, selected: false },
  { type: "file", name: "Header.tsx", indent: 2, selected: true },
  { type: "file", name: "Hero.tsx", indent: 2, selected: true },
  { type: "file", name: "Footer.tsx", indent: 2, selected: false },
  { type: "folder", name: "utils", indent: 1, selected: false },
  { type: "file", name: "api.ts", indent: 2, selected: true },
  { type: "file", name: "helpers.ts", indent: 2, selected: false },
];

export function Demo() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="demo" ref={ref} className="relative px-4 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Select. Click. Paste.
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Pick your files from the sidebar, hit copy, and paste into any AI chat.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* File picker side */}
          <LiquidGlass
            glassBorder
            backdropBlur={5}
            tintColor="rgba(255,255,255,0.04)"
            displacementScale={50}
            className="rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
              <div className="w-5 h-5 rounded bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <span className="text-[9px] font-bold text-white">C</span>
              </div>
              <span className="text-sm font-medium text-white/70">CpyCoder — Files</span>
              <span className="ml-auto text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded">5 selected</span>
            </div>

            <div className="space-y-0.5">
              {fileTree.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer transition-all ${
                    hoveredIndex === i ? "bg-white/5" : ""
                  }`}
                  style={{ paddingLeft: `${item.indent * 16 + 8}px` }}
                >
                  {item.type === "folder" ? (
                    <Folder className="w-3.5 h-3.5 text-violet-400/70" />
                  ) : (
                    <File className="w-3.5 h-3.5 text-white/30" />
                  )}
                  <span className={`text-sm ${item.selected ? "text-white/80" : "text-white/40"}`}>
                    {item.name}
                  </span>
                  {item.selected && (
                    <Check className="w-3.5 h-3.5 text-violet-400 ml-auto" />
                  )}
                </motion.div>
              ))}
            </div>
          </LiquidGlass>

          {/* Output side */}
          <LiquidGlass
            glassBorder
            backdropBlur={5}
            tintColor="rgba(255,255,255,0.04)"
            displacementScale={50}
            className="rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
              <span className="text-sm font-medium text-white/70">Output Preview</span>
              <span className="ml-auto text-xs text-emerald-400/80 bg-emerald-400/10 px-2 py-0.5 rounded flex items-center gap-1">
                <Check className="w-3 h-3" />
                ~2.4k tokens
              </span>
            </div>

            <pre className="text-xs font-mono leading-relaxed text-white/50 overflow-hidden">
{`<project_structure>
  src/
    app.tsx
    index.ts
    components/
      Header.tsx
      Hero.tsx
    utils/
      api.ts
</project_structure>

<file path="src/app.tsx">
import { Header } from './components/Header'
import { Hero } from './components/Hero'

export default function App() {
  return (
    <>
      <Header />
      <Hero />
    </>
  )
}
</file>

<file path="src/components/Header.tsx">
export function Header() {
  return <nav>...</nav>
}
</file>`}
            </pre>
          </LiquidGlass>
        </motion.div>

        {/* Arrow indicator */}
        <div className="hidden md:flex justify-center mt-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="flex items-center gap-3 text-white/30 text-sm"
          >
            <span>Select files</span>
            <ChevronRight className="w-4 h-4" />
            <span>Compressed & formatted</span>
            <ChevronRight className="w-4 h-4" />
            <span>Paste into AI</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
