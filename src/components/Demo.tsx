"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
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
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="demo" ref={ref} className="relative px-4 py-24 sm:py-32">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3">
            Select. Click. Paste.
          </h2>
          <p className="text-black/40 text-base max-w-md mx-auto">
            Pick your files from the sidebar, hit copy, and paste into any AI chat.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid md:grid-cols-2 gap-5"
        >
          {/* File picker */}
          <div className="rounded-2xl border border-black/6 bg-black/[0.015] p-5">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-black/5">
              <div className="w-5 h-5 rounded-md bg-black flex items-center justify-center">
                <span className="text-[9px] font-bold text-white">C</span>
              </div>
              <span className="text-sm font-medium text-black/60">CpyCoder — Files</span>
              <span className="ml-auto text-xs text-black/30 bg-black/[0.04] px-2 py-0.5 rounded-full">5 selected</span>
            </div>

            <div className="space-y-0.5">
              {fileTree.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-black/[0.03] transition-colors"
                  style={{ paddingLeft: `${item.indent * 16 + 8}px` }}
                >
                  {item.type === "folder" ? (
                    <Folder className="w-3.5 h-3.5 text-black/30" />
                  ) : (
                    <File className="w-3.5 h-3.5 text-black/20" />
                  )}
                  <span className={`text-sm ${item.selected ? "text-black/70" : "text-black/35"}`}>
                    {item.name}
                  </span>
                  {item.selected && (
                    <Check className="w-3.5 h-3.5 text-black/50 ml-auto" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Output */}
          <div className="rounded-2xl border border-black/6 bg-black/[0.015] p-5">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-black/5">
              <span className="text-sm font-medium text-black/60">Output Preview</span>
              <span className="ml-auto text-xs text-black/40 bg-black/[0.04] px-2 py-0.5 rounded-full flex items-center gap-1">
                <Check className="w-3 h-3" />
                ~2.4k tokens
              </span>
            </div>

            <pre className="text-xs font-mono leading-relaxed text-black/45 overflow-hidden">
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
          </div>
        </motion.div>

        {/* Flow indicator */}
        <div className="hidden md:flex justify-center mt-8">
          <div className="flex items-center gap-3 text-black/25 text-sm">
            <span>Select files</span>
            <ChevronRight className="w-4 h-4" />
            <span>Compressed & formatted</span>
            <ChevronRight className="w-4 h-4" />
            <span>Paste into AI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
