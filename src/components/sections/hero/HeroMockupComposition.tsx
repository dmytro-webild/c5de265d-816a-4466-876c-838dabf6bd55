"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import Hero3dScene from "./Hero3dScene";
import { openCalModal } from "@/utils/cal";

export type HeroMockupCompositionProps = {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  microcopy?: string;
};

export default function HeroMockupComposition({
  eyebrow = "WEBSITE DESIGN FOR DUBAI & THE UAE",
  headline = "MAKE IT EASY TO CHOOSE YOU.",
  subheadline = "MECLIN builds websites for restaurants, cafés and local businesses. Give customers one place to see what you offer, find you and book or message you.",
  primaryCtaText = "Book a Free Call ↗",
  secondaryCtaText = "Explore the Demos →",
  secondaryCtaHref = "#interactive-portfolio",
  microcopy = "Free 15-minute call · No obligation",
}: HeroMockupCompositionProps) {
  return (
    <section className="relative overflow-hidden pt-28 pb-12 lg:pt-32 lg:pb-16 bg-[#dadada] text-[#111111] border-b border-black/15">
      <div className="w-[min(100%-2*var(--gutter),var(--max-w))] mx-auto">
        
        {/* Top Eyebrow Badge & Right Availability Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/5 border border-black/20 text-[#111111] text-[11px] font-mono font-bold uppercase tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-black" />
            <span>{eyebrow}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/60 backdrop-blur-sm border border-black/15 text-[#111111] text-xs font-mono font-medium"
          >
            <span>We're available</span>
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>for you</span>
          </motion.div>
        </div>

        {/* Display Title in Archivo with ('26) Marker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <h1 className="font-archivo text-4xl sm:text-6xl lg:text-[88px] font-black tracking-tighter text-[#111111] leading-[0.92] uppercase max-w-5xl">
            {headline} <span className="inline-block text-xl sm:text-3xl lg:text-4xl font-mono font-normal text-[#444444] align-top select-none">(’26)</span>
          </h1>
        </motion.div>

        {/* Hero Grid: About Block & 3D Centerpiece */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          
          {/* Left: About Block & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xs font-mono font-bold text-[#111111] uppercase tracking-widest mb-3 flex items-center gap-1.5"
            >
              <span className="text-black">●</span>
              <span>(ABOUT)</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-sm sm:text-base text-[#222222] leading-relaxed mb-6 font-normal max-w-lg"
            >
              {subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-5"
            >
              <button
                type="button"
                onClick={() => openCalModal()}
                data-cal-link="mouad-el-ismaili-dvkxhh/secret"
                data-cal-namespace="secret"
                className="bg-[#111111] hover:bg-black text-[#f4f4f4] py-3 px-6 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all text-center shadow-md border border-black/20 cursor-pointer"
              >
                {primaryCtaText}
              </button>

              <a
                href={secondaryCtaHref}
                className="bg-transparent hover:bg-black/10 text-[#111111] border border-black/30 py-3 px-6 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all text-center"
              >
                {secondaryCtaText}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex items-center gap-2 text-xs font-mono text-[#444444]"
            >
              <div className="w-4 h-4 rounded-full bg-black/10 flex items-center justify-center text-black shrink-0">
                <Check className="w-3 h-3" />
              </div>
              <span>{microcopy}</span>
            </motion.div>
          </div>

          {/* Right: 3D Centerpiece & Brand Plate */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <Hero3dScene />

              {/* Floating Dark Glass Brand Plate in Front */}
              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/20 text-[#f4f4f4] px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-3 select-none pointer-events-none">
                <div className="w-6 h-6 rounded bg-white text-black font-archivo font-black text-xs flex items-center justify-center">M</div>
                <div>
                  <div className="font-archivo font-extrabold text-sm tracking-wider uppercase leading-none">MECLIN</div>
                  <div className="text-[9px] font-mono text-[#888888] uppercase tracking-widest">DUBAI STUDIO</div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Bottom Stats Frame Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mb-12">
          {/* Dark Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#111111] text-[#f4f4f4] p-5 rounded-2xl border border-black/20 shadow-lg flex flex-col justify-between"
          >
            <div className="text-2xl font-archivo font-bold uppercase mb-1">15-min</div>
            <div className="text-xs font-mono text-[#888888]">Free intro call · Scope review</div>
          </motion.div>

          {/* Light Card with Animated Progress Line */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="bg-white text-[#111111] p-5 rounded-2xl border border-black/15 shadow-sm flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="text-2xl font-archivo font-bold uppercase mb-1">7-day</div>
              <div className="text-xs font-mono text-[#555555]">Typical first-draft delivery</div>
            </div>

            {/* Tiny Progress Line that draws in */}
            <div className="w-full bg-black/10 h-1 rounded-full mt-4 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, delay: 0.6, ease: "easeInOut" }}
                className="bg-[#111111] h-full rounded-full"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Ticker Rail */}
        <div className="border-t border-b border-black/20 py-3 flex items-center justify-between font-archivo font-bold text-xs uppercase tracking-widest text-[#111111]">
          <div>EST DUBAI</div>
          <a href="#statement" className="flex items-center gap-2 hover:opacity-75 transition-opacity">
            <span>SCROLL DOWN</span>
            <div className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center text-[10px]">
              ↓
            </div>
          </a>
          <div>LIVE IN DETAILS</div>
        </div>

      </div>
    </section>
  );
}
