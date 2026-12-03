"use client";

import { motion } from "motion/react";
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
            <div className="relative rounded-2xl border border-white/20 bg-[#1c1c1c] p-8 lg:p-12 shadow-2xl">
              
              {/* Header Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#f4f4f4] text-xs font-mono font-medium uppercase tracking-wider mb-8">
                <span>● FOUNDER NOTE</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Grayscale Portrait Placeholder */}
                <div className="md:col-span-4 flex flex-col items-center text-center">
                  <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-2 border-white/30 overflow-hidden bg-black mb-4 relative shadow-lg">
                    <img
                      src="https://img.b2bpic.net/free-photo/handsome-model-african-young-man-working-laptop-computer-outside-terrace-european-city-coffee-shop_496169-1892.jpg"
                      alt="MECLIN Founder Portrait"
                      className="w-full h-full object-cover filter grayscale contrast-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  <h4 className="font-archivo text-lg font-bold uppercase tracking-tight text-[#f4f4f4]">
                    Tariq Al Mansoor
                  </h4>
                  <p className="text-xs font-mono text-[#6f6f6f]">
                    Founder &amp; Creative Director
                  </p>
                </div>

                {/* Personal Note & Signature */}
                <div className="md:col-span-8 space-y-5">
                  <h3 className="font-archivo text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#f4f4f4] leading-snug">
                    Building for businesses that want to be chosen.
                  </h3>

                  <blockquote className="text-sm sm:text-base text-[#6f6f6f] leading-relaxed border-l-2 border-white/30 pl-4 font-mono">
                    “Having worked in hospitality across Dubai and the UAE, I learned firsthand that guests want three simple things before visiting: clear opening hours, a fast mobile menu, and an effortless way to reserve or get in touch. Every website MECLIN builds carries that hospitality mindset—eliminating digital friction so casual online searchers turn into loyal, paying customers from day one.”
                  </blockquote>

                  {/* Personal Signature */}
                  <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                    <div className="font-serif italic text-xl text-[#f4f4f4] tracking-wider font-semibold select-none">
                      Tariq Al Mansoor
                    </div>
                    <span className="text-[11px] font-mono uppercase text-[#6f6f6f] bg-[#262626] px-2.5 py-1 rounded border border-white/15">
                      Dubai, UAE
                    </span>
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
