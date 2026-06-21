"use client";

import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Demo } from "@/components/Demo";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { MeshBackground } from "@/components/MeshBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <MeshBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Features />
        <Demo />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
