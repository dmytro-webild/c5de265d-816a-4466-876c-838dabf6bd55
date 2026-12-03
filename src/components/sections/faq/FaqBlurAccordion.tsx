"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Faq = { title: string; description: string };

type FaqBlurAccordionProps = {
  title?: string;
  description?: string;
  items?: Faq[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Faq[] = [
  { title: "How long does a website take from start to launch?", description: "Single-page sites launch in 1 to 2 weeks. Full multi-page business builds take 2 to 3 weeks once text and assets are provided." },
  { title: "Do you handle domain setup and hosting?", description: "Yes. We connect your domain (e.g., .ae or .com) and guide you through the hosting account so you maintain 100% ownership." },
  { title: "Will my team be able to edit text and prices later?", description: "Absolutly. Every site includes a full editing handover guide and video walkthrough so you can update menus, prices, and phone numbers anytime." },
  { title: "What do you need from us to begin?", description: "Your business details, high-res logo, photos of your venue/products, and your menu or service price list." },
  { title: "Is there any ongoing monthly fee?", description: "No mandatory monthly fees. Once paid, the website is 100% yours. Optional maintenance & support plans are available if desired." }
];

const FaqBlurAccordion = ({
  title = "Frequently asked questions",
  description = "Everything clients ask before we begin. Still have questions? Book a 15-minute call.",
  items = defaultItems,
  ariaLabel,
  className,
}: FaqBlurAccordionProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const [open, setOpen] = useState<number[]>([0]);
  const toggle = (index: number) => setOpen((list) => (list.includes(index) ? list.filter((i) => i !== index) : [...list, index]));
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "1.5rem" },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section id="faq" aria-label={ariaLabel ?? title} className={cn("relative bg-[#000000] py-20 lg:py-28 text-[#f4f4f4] border-b border-white/20", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-12 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <h2
            aria-label={title}
            className="font-archivo text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#f4f4f4]"
          >
            {title}
          </h2>
          {description && (
            <motion.p {...rise(0.15)} className="text-xs sm:text-sm font-mono text-[#6f6f6f] leading-relaxed">
              {description}
            </motion.p>
          )}
        </div>
        <ul className="border-t border-white/18 lg:col-span-7 lg:col-start-6">
          {items.map((item, index) => {
            const isOpen = open.includes(index);
            return (
              <motion.li key={index} {...rise(Math.min(index, 8) * 0.05)} className="border-b border-white/18">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggle(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left group"
                  >
                    <p className="font-archivo text-lg sm:text-xl font-semibold uppercase tracking-tight text-[#f4f4f4] group-hover:text-white transition-colors">
                      {item.title}
                    </p>
                    <div className={cn("p-2 rounded-full border border-white/20 text-white transition-transform duration-300", isOpen && "rotate-180 bg-white text-black")}>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-3.5 w-3.5"
                      >
                        <path d="M3 6l5 5 5-5" />
                      </svg>
                    </div>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={reduce ? false : { height: 0 }}
                      animate={{ height: "auto" }}
                      exit={reduce ? undefined : { height: 0 }}
                      transition={{ duration: kit.base * 0.6, ease: kit.easeInOut }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={reduce ? false : { opacity: 0, y: "0.5rem" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0 }}
                        transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 }}
                        className="pb-6 pr-8 text-xs sm:text-sm font-mono leading-relaxed text-[#6f6f6f]"
                      >
                        {item.description}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqBlurAccordion;
