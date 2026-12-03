"use client";

import { motion } from "motion/react";
import { ArrowRight, PhoneCall, CheckCircle2, Sparkles } from "lucide-react";
import Hero3dScene from "./Hero3dScene";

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
  eyebrow = "Website design for Dubai & the UAE",
  headline = "Make it easy for customers to choose you.",
  subheadline = "MECLIN builds websites for restaurants, cafés and local businesses. Give customers one place to see what you offer, find you and book or message you.",
  primaryCtaText = "Book a Free Call",
  primaryCtaHref = "#contact-arch-window",
  secondaryCtaText = "Explore the Demos",
  secondaryCtaHref = "#interactive-portfolio",
  microcopy = "Free 15-minute call · No obligation",
}: HeroMockupCompositionProps) {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 bg-[#dadada] text-[#111111] border-b border-black/15">
      <div className="w-[min(100%-2*var(--gutter),var(--max-w))] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Display Typography & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/10 border border-black/20 text-[#111111] text-xs font-mono font-medium uppercase tracking-wider mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
              <span>{eyebrow}</span>
            </motion.div>

            {/* Giant Display Headline in Archivo */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-archivo text-[42px] sm:text-6xl lg:text-[76px] font-bold tracking-[-0.04em] text-[#111111] leading-[0.96] mb-6 max-w-2xl uppercase"
            >
              {headline}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#333333] leading-relaxed mb-8 max-w-xl font-normal"
            >
              {subheadline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-4"
            >
              <a
                href={primaryCtaHref}
                className="btn-primary"
              >
                <span>{primaryCtaText}</span>
                <PhoneCall className="w-4 h-4" />
              </a>

              <a
                href={secondaryCtaHref}
                className="btn-outline-dark"
              >
                <span>{secondaryCtaText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Microcopy */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-2 text-xs font-mono text-[#444444]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#111111] flex-shrink-0" />
              <span>{microcopy}</span>
            </motion.div>
          </div>

          {/* Right Column: WebGL 3D Hero Stage */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <Hero3dScene />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
