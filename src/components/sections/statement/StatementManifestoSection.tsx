"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const STATEMENT_TEXT =
  "We believe a local business deserves a website that works as hard as it does. Every page we build is designed to turn searches into bookings, calls and repeat customers.";

type WordSpanProps = {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

function WordSpan({ word, index, total, progress }: WordSpanProps) {
  const start = index / total;
  const end = (index + 1) / total;
  const color = useTransform(progress, [start, end], ["#6f6f6f", "#f4f4f4"]);

  return (
    <motion.span style={{ color }} className="inline-block mr-[0.25em] transition-colors">
      {word}
    </motion.span>
  );
}

export default function StatementManifestoSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = STATEMENT_TEXT.split(" ");

  return (
    <section
      ref={containerRef}
      id="statement"
      className="py-24 lg:py-36 bg-[#000000] text-[#f4f4f4] border-b border-white/20 relative overflow-hidden"
    >
      <div className="w-[min(100%-2*var(--gutter),var(--max-w))] mx-auto text-center max-w-4xl">
        
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[#f4f4f4] text-xs font-mono font-medium uppercase tracking-wider mb-10"
        >
          <span>● STATEMENT</span>
        </motion.div>

        {/* Centered Manifesto in Inter Tight ~48px with Word Fill */}
        <h2 className="font-['Inter_Tight',sans-serif] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.18] tracking-tight mb-10 text-center max-w-[54ch] mx-auto">
          {words.map((word, i) => (
            <WordSpan
              key={i}
              word={word}
              index={i}
              total={words.length}
              progress={scrollYProgress}
            />
          ))}
        </h2>

        {/* Sub-line */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#6f6f6f] font-mono leading-relaxed max-w-2xl mx-auto"
        >
          Conversion-first websites for Dubai &amp; the UAE. Built for businesses that want to be chosen.
        </motion.p>

      </div>
    </section>
  );
}
