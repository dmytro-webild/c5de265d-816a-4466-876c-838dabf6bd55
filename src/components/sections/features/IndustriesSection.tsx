"use client";

import { motion, useReducedMotion } from "motion/react";
import { Utensils, Stethoscope, Wrench, Scissors, ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TiltCard from "@/components/ui/TiltCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type IndustryItem = {
  icon: typeof Utensils;
  title: string;
  badge: string;
  action: string;
  description: string;
};

const defaultIndustries: IndustryItem[] = [
  {
    icon: Stethoscope,
    title: "Clinics & Medical",
    badge: "Healthcare",
    action: "Browse services & treatment lists, instant appointment booking or direct WhatsApp desk.",
    description: "Browse clear medical treatment lists, specialist doctor profiles, and direct appointment booking or instant WhatsApp consultation."
  },
  {
    icon: Utensils,
    title: "Restaurants & Cafés",
    badge: "Food & Beverage",
    action: "Menu, table booking, WhatsApp orders.",
    description: "Interactive visual digital menus, instant table reservations, and zero-friction direct WhatsApp food ordering links."
  },
  {
    icon: Scissors,
    title: "Salons & Aesthetics",
    badge: "Beauty",
    action: "Treatment catalog, instant quote, portfolio.",
    description: "Explore beauty treatment catalogs, transparent service packages, and request custom quotes with direct booking."
  },
  {
    icon: Wrench,
    title: "Plumbers & Repair",
    badge: "Home Services",
    action: "Covered neighbourhoods, repair rates, rapid quote requests or emergency callouts.",
    description: "Check covered neighborhoods across Dubai & UAE, view transparent repair rates, and submit emergency callout requests."
  }
];

type IndustriesSectionProps = {
  label?: string;
  title?: string;
  description?: string;
  industries?: IndustryItem[];
  ariaLabel?: string;
  className?: string;
};

export default function IndustriesSection({
  title = "What should your customers be able to do?",
  description = "Every local business requires a custom, zero-friction customer journey built for instant action.",
  industries = defaultIndustries,
  ariaLabel,
  className
}: IndustriesSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "1.75rem", scale: 0.95 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay }
  });

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-[#000000] py-20 lg:py-28 text-[#f4f4f4] border-b border-white/20", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <motion.div
            {...rise(0.04)}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[#f4f4f4] text-xs font-mono font-medium uppercase tracking-wider mb-4"
          >
            <span>● INDUSTRIES</span>
          </motion.div>

          <motion.h2
            {...rise(0.08)}
            className="font-archivo text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#f4f4f4]"
          >
            {title}
          </motion.h2>
          {description && (
            <motion.p
              {...rise(0.16)}
              className="mt-4 text-base sm:text-lg text-[#6f6f6f] leading-relaxed max-w-2xl mx-auto font-mono"
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* 3D-Tilt Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <motion.div key={idx} {...rise(0.1 + idx * 0.06)}>
                <TiltCard maxTilt={8} className="h-full rounded-2xl">
                  <div className="relative flex flex-col justify-between rounded-2xl bg-[#1c1c1c] border border-white/18 p-6 lg:p-7 h-full hover:border-white/40 transition-colors">
                    
                    <div>
                      {/* Top Bar: Dark Icon Tile & Hairline Tag */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-[#262626] border border-white/20 flex items-center justify-center text-white">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#f4f4f4] bg-white/10 px-2.5 py-1 rounded-full border border-white/20">
                          {ind.badge}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-archivo text-xl font-bold uppercase tracking-tight text-[#f4f4f4] mb-3">
                        {ind.title}
                      </h3>
                      <p className="text-xs font-mono text-[#6f6f6f] leading-relaxed mb-6">
                        {ind.description}
                      </p>
                    </div>

                    {/* Footer Link */}
                    <div className="pt-4 border-t border-white/15">
                      <a
                        href="#contact-arch-window"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#f4f4f4] hover:text-white font-bold group"
                      >
                        <span>Optimized journey</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>

                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
