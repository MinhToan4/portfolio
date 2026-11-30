'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Terminal, ArrowDown } from 'lucide-react';
import TiltContainer from './TiltContainer';

const cubicTransition = { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const };

// Staggered Character Slide-up Reveal Component
function SplitText({ text, delayOffset = 0, className = "" }: { text: string; delayOffset?: number; className?: string }) {
  const letters = text.split("");
  return (
    <span className="inline-flex overflow-hidden py-1.5 -my-1.5">
      {letters.map((char, idx) => (
        <motion.span
          key={idx}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: delayOffset + idx * 0.03 }}
          className={`inline-block ${className}`}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-16 border-b-2 border-outline select-none bg-transparent transition-colors duration-200 overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}
    >
      {/* Dynamic Scanline overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.015] via-transparent to-transparent pointer-events-none" />

      {/* Main Grid Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto w-full px-6 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 my-auto py-12">

        {/* Left Column: Big Headline with slide-up cascade */}
        <div className="lg:col-span-8 flex flex-col justify-center lg:pr-12">
          <div className="space-y-6 lg:-mt-20">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-primary font-black bg-primary/10 px-3.5 py-2 border border-primary/25 w-fit inline-block">
                [ STAGE: ACADEMIC RIGOR & PRACTICE ]
              </span>
            </motion.div>

            <h1 className="font-heading text-[clamp(2.5rem,7.5vw,5.5rem)] sm:text-[clamp(3.5rem,9vw,6.5rem)] md:text-[clamp(4.5rem,11vw,7.5rem)] leading-[0.82] tracking-tighter text-on-surface font-black uppercase flex flex-col items-start">
              <SplitText text="SOFTWARE" delayOffset={0.05} />
              <SplitText text="DEVELOPER" delayOffset={0.3} className="text-primary" />
            </h1>
          </div>
        </div>

        {/* Right Column: Profile details / stats block with 3D tilt */}
        <div className="lg:col-span-4 flex flex-col justify-end lg:pl-12 lg:border-l-2 lg:border-outline gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...cubicTransition, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Bio Block with 3D Parallax Tilt */}
            <TiltContainer className="bg-surface-container">
              <div className="brutalist-border p-6 sm:p-8 brutalist-shadow h-full cursor-default relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/[0.03] rotate-45 translate-x-12 -translate-y-12 border-l border-b border-outline/10" />
                <div className="flex items-center gap-3 border-b-2 border-outline pb-3 mb-4">
                  <Terminal className="w-5 h-5 text-primary" strokeWidth={2} />
                  <span className="font-mono text-xs sm:text-sm font-black uppercase tracking-widest">MINDSYSTEM.log</span>
                </div>
                <p className="font-body text-sm sm:text-base md:text-lg text-on-surface leading-relaxed font-semibold">
                  {personal.description}
                </p>
              </div>
            </TiltContainer>

            {/* Quick Metrics Grid with individual 3D Parallax Tilt */}
            <div className="grid grid-cols-3 gap-4">
              <TiltContainer className="bg-background">
                <div className="brutalist-border p-4 text-center brutalist-shadow h-full flex flex-col justify-center cursor-default hover:bg-primary/[0.02] hover:border-primary transition-colors group">
                  <p className="font-heading text-2xl sm:text-3xl font-black text-primary group-hover:scale-105 transition-transform">3.81</p>
                  <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground mt-1">GPA</p>
                </div>
              </TiltContainer>

              <TiltContainer className="bg-background">
                <div className="brutalist-border p-4 text-center brutalist-shadow h-full flex flex-col justify-center cursor-default hover:bg-primary/[0.02] hover:border-primary transition-colors group">
                  <p className="font-heading text-2xl sm:text-3xl font-black text-primary group-hover:scale-105 transition-transform">3.4k+</p>
                  <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground mt-1">USERS</p>
                </div>
              </TiltContainer>

              <TiltContainer className="bg-background">
                <div className="brutalist-border p-4 text-center brutalist-shadow h-full flex flex-col justify-center cursor-default hover:bg-primary/[0.02] hover:border-primary transition-colors group">
                  <p className="font-heading text-2xl sm:text-3xl font-black text-primary group-hover:scale-105 transition-transform">7+</p>
                  <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground mt-1">SYSTEMS</p>
                </div>
              </TiltContainer>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Marquee Section */}
      <div className="w-full border-y-2 border-outline bg-surface-container py-3.5 overflow-hidden select-none my-6 relative z-10">
        <div className="marquee-container">
          <div className="animate-marquee font-mono text-xs sm:text-sm font-black uppercase tracking-widest flex items-center gap-8 whitespace-nowrap">
            <span>[ SYSTEM: OPERATIONAL ]</span>
            <span className="text-primary">■</span>
            <span>[ STACK: TS / PYTHON / NODE / JAVA / C# / THREE.JS / AWS ]</span>
            <span className="text-primary">■</span>
            <span>[ AWS FCAJ BUILDER · SERVER LAB 3D · CLOUD QUEST ]</span>
            <span className="text-primary">■</span>
            <span>[ HUAWEI ICT GLOBAL FIRST PRIZE ]</span>
            <span className="text-primary">■</span>
            <span>[ CUMULATIVE GPA: 3.81 / 4.00 ]</span>
            <span className="text-primary">■</span>
            <span>[ LOCATION: HANOI, VIETNAM ]</span>
            <span className="text-primary">■</span>

            {/* Repeat for seamless loop */}
            <span>[ SYSTEM: OPERATIONAL ]</span>
            <span className="text-primary">■</span>
            <span>[ STACK: TS / PYTHON / NODE / JAVA / C# / THREE.JS / AWS ]</span>
            <span className="text-primary">■</span>
            <span>[ AWS FCAJ BUILDER · SERVER LAB 3D · CLOUD QUEST ]</span>
            <span className="text-primary">■</span>
            <span>[ HUAWEI ICT GLOBAL FIRST PRIZE ]</span>
            <span className="text-primary">■</span>
            <span>[ CUMULATIVE GPA: 3.81 / 4.00 ]</span>
            <span className="text-primary">■</span>
            <span>[ LOCATION: HANOI, VIETNAM ]</span>
            <span className="text-primary">■</span>
          </div>
        </div>
      </div>

      {/* Footer of Hero */}
      <div className="relative z-10 max-w-screen-2xl mx-auto w-full px-6 sm:px-8 md:px-12 flex justify-between items-center mt-auto border-t border-outline/20 pt-6">
        <div className="flex gap-4">
          <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-muted-foreground">
            LOC // {personal.location.toUpperCase()}
          </span>
        </div>
        <button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="brutalist-border p-3 bg-background hover:bg-primary hover:text-white transition-colors cursor-pointer"
          aria-label="Scroll Down"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" strokeWidth={2} />
        </button>
      </div>

    </section>
  );
}
