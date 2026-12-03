"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Check, Sparkles, Clock, Calendar } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TiltCard from "@/components/ui/TiltCard";
import { openCalModal } from "@/utils/cal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

function CountUpStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 1500;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div className="flex flex-col items-center text-center p-4">
      <span ref={ref} className="font-archivo text-3xl sm:text-4xl font-extrabold tracking-tight text-[#f4f4f4]">
        {Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)}
        {suffix}
      </span>
      <span className="text-xs font-mono text-[#6f6f6f] uppercase tracking-wider mt-1">{label}</span>
    </div>
  );
}

export type PackageTier = {
  name: string;
  badge?: string;
  price: string;
  currency: string;
  period: string;
  description: string;
  delivery: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaHref: string;
};

const defaultTiers: PackageTier[] = [
  {
    name: "Starter Web Presence",
    price: "2,500",
    currency: "AED",
    period: "Fixed scope quote",
    description: "Ideal for local cafes, repair shops, and single-location service businesses needing a crisp online presence fast.",
    delivery: "1 to 2 Weeks",
    popular: false,
    features: [
      "Custom single-page responsive website",
      "Digital menu or service pricing list",
      "Direct WhatsApp & one-tap call buttons",
      "Google Maps location setup & link",
      "Basic local search setup (SEO)",
      "Mobile speed & touch optimization",
      "Full client handover guide"
    ],
    ctaText: "Book Free Review Call",
    ctaHref: "#contact-arch-window"
  },
  {
    name: "Growth Business Suite",
    badge: "Most Popular",
    price: "4,500",
    currency: "AED",
    period: "Fixed scope quote",
    description: "Our complete business build for restaurants, salons, and clinics looking for maximum local customer conversion.",
    delivery: "2 to 3 Weeks",
    popular: true,
    features: [
      "Full multi-page custom web design",
      "Interactive menu / treatment catalog",
      "Table reservation or appointment booking link",
      "Google Maps & reviews integration",
      "WhatsApp chat & direct phone conversion",
      "Basic search setup & social link alignment",
      "Complete editing handover session",
      "1 month post-launch support included"
    ],
    ctaText: "Book Free Review Call",
    ctaHref: "#contact-arch-window"
  },
  {
    name: "Custom Studio Build",
    price: "7,500+",
    currency: "AED",
    period: "Tailored scope quote",
    description: "For multi-location brands, high-volume dining venues, and businesses requiring dual language (English & Arabic) setup.",
    delivery: "3 to 4 Weeks",
    popular: false,
    features: [
      "Multi-location support & branch selector",
      "English–Arabic dual language layout",
      "Advanced booking or online ordering connections",
      "Custom photo & brand asset formatting",
      "Ongoing updates & priority maintenance plan",
      "Dedicated WhatsApp account setup",
      "Priority launch & team handover"
    ],
    ctaText: "Book Free Review Call",
    ctaHref: "#contact-arch-window"
  }
];

type PackagesSectionProps = {
  label?: string;
  title?: string;
  description?: string;
  scopeDisclaimer?: string;
  tiers?: PackageTier[];
  ariaLabel?: string;
  className?: string;
};

export default function PackagesSection({
  title = "Simple packages, no surprises.",
  description = "Get a confirmed scope quote in AED with fixed deliverables before work begins.",
  scopeDisclaimer = "MECLIN confirms the exact scope, deliverable list, and fixed timeline in writing before starting any project.",
  tiers = defaultTiers,
  ariaLabel,
  className
}: PackagesSectionProps) {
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
      id="packages"
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-[#000000] py-20 lg:py-28 text-[#f4f4f4] border-b border-white/20", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        
        {/* Main Bordered Trust Panel */}
        <div className="rounded-[14px] border border-white/28 bg-[#0a0a0a] p-6 sm:p-10 lg:p-12 shadow-2xl">
          
          {/* Header */}
          <div className="mb-14 text-center max-w-3xl mx-auto">
            <motion.div
              {...rise(0.04)}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[#f4f4f4] text-xs font-mono font-medium uppercase tracking-wider mb-4"
            >
              <span>● PRICING</span>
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

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-14">
            {tiers.map((tier, index) => {
              const isFeatured = tier.popular;

              return (
                <motion.div
                  key={index}
                  {...rise(0.1 + index * 0.08)}
                >
                  <TiltCard maxTilt={8} className="h-full rounded-2xl">
                    <div
                      className={cn(
                        "relative flex flex-col justify-between rounded-2xl p-6 md:p-8 transition-all duration-300 border h-full",
                        isFeatured
                          ? "bg-[#d6d6d6] text-[#111111] border-black/20 shadow-2xl scale-[1.02]"
                          : index === 0
                          ? "bg-[#1c1c1c] text-[#f4f4f4] border-white/18"
                          : "bg-[#262626] text-[#f4f4f4] border-white/20"
                      )}
                    >
                      {isFeatured && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-[#111111] text-[#f4f4f4] px-4 py-1 text-xs font-mono font-bold uppercase tracking-wider shadow-md">
                          <Sparkles className="size-3.5 text-white" />
                          <span>{tier.badge ?? "Most Popular"}</span>
                        </div>
                      )}

                      <div>
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <h3 className="font-archivo text-xl font-bold uppercase tracking-tight">
                            {tier.name}
                          </h3>
                        </div>

                        <p className={cn("text-xs font-mono leading-relaxed mb-6", isFeatured ? "text-[#333333]" : "text-[#6f6f6f]")}>
                          {tier.description}
                        </p>

                        {/* Price Display */}
                        <div className={cn("mb-6 pb-6 border-b", isFeatured ? "border-black/15" : "border-white/15")}>
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl sm:text-4xl font-extrabold font-archivo tracking-tight">{tier.price}</span>
                            <span className="text-xs font-mono font-bold uppercase">{tier.currency}</span>
                          </div>
                          <div className={cn("flex items-center gap-3 mt-2 text-xs font-mono", isFeatured ? "text-[#333333]" : "text-[#6f6f6f]")}>
                            <span>{tier.period}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="size-3" />
                              {tier.delivery}
                            </span>
                          </div>
                        </div>

                        {/* Feature List */}
                        <ul className="space-y-3 mb-8 text-xs font-mono">
                          {tier.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2.5">
                              <Check className={cn("size-4 shrink-0 mt-0.5", isFeatured ? "text-[#111111]" : "text-white")} />
                              <span className="leading-snug">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Button */}
                      <div>
                        <button
                          type="button"
                          onClick={() => openCalModal()}
                          data-cal-link="mouad-el-ismaili-dvkxhh/secret"
                          data-cal-namespace="secret"
                          className={cn(
                            "w-full text-center justify-center py-3.5 text-xs font-mono uppercase tracking-wider transition-all rounded-full font-bold flex items-center gap-2 cursor-pointer",
                            isFeatured
                              ? "bg-[#111111] text-white hover:bg-[#333333]"
                              : "bg-white text-black hover:bg-[#dadada]"
                          )}
                        >
                          {tier.ctaText}
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>

          {/* Stat Strip with Count-Up Animations */}
          <motion.div
            {...rise(0.25)}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-[#1c1c1c] border border-white/18 mb-8"
          >
            <CountUpStat value={100} suffix="%" label="Mobile Optimization" />
            <CountUpStat value={7} suffix=" Days" label="First Draft Target" />
            <CountUpStat value={2.8} suffix="x" label="Avg Conversion Lift" />
            <CountUpStat value={15} suffix=" Min" label="Free Strategy Call" />
          </motion.div>

          {/* Scope Confirmation Disclaimer */}
          <motion.div
            {...rise(0.3)}
            className="rounded-xl bg-[#262626] border border-white/15 p-4 text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#6f6f6f]">
              <Calendar className="size-4 text-white" />
              <span className="text-[#f4f4f4]">{scopeDisclaimer}</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
