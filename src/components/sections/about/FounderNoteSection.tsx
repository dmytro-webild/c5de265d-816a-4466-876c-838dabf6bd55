"use client";

import { motion } from "motion/react";
import { UtensilsCrossed } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

export default function FounderNoteSection() {
  return (
    <section id="founder-note" className="py-20 lg:py-28 bg-[#000000] text-[#f4f4f4] border-b border-white/20">
      <div className="w-[min(100%-2*var(--gutter),var(--max-w))] mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltCard maxTilt={6} className="rounded-2xl">
            <div className="relative rounded-2xl border border-white/18 bg-[#1c1c1c] p-8 lg:p-12 shadow-xl">
              <div className="flex flex-col md:flex-row items-start gap-6 lg:gap-8">
                <div className="p-4 rounded-xl bg-white text-black shrink-0">
                  <UtensilsCrossed className="w-6 h-6" />
                </div>

                <div className="space-y-4 flex-1">
                  <h3 className="font-archivo text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#f4f4f4]">
                    A Note from the Founder
                  </h3>

                  <blockquote className="text-base sm:text-lg text-[#6f6f6f] hover:text-[#f4f4f4] transition-colors duration-500 leading-relaxed border-l-2 border-white/40 pl-4 my-2">
                    “Having worked in hospitality, I learned firsthand that guests want three simple things before visiting: clear opening hours, a fast mobile menu, and an effortless way to reserve or get in touch. That hospitality-first mindset shapes every website MECLIN builds—eliminating friction so your online visitors turn into paying guests from day one.”
                  </blockquote>

                  <div className="pt-4 flex items-center justify-between text-xs font-mono text-[#6f6f6f] border-t border-white/15">
                    <span>MECLIN Web Design • Dubai &amp; UAE</span>
                    <span className="font-semibold text-[#f4f4f4]">Hospitality-Driven Conversion</span>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
