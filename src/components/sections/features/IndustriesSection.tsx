"use client";

import { motion, useReducedMotion } from "motion/react";
import { Utensils, Coffee, Stethoscope, Wrench, Scissors, Dumbbell, Store, ArrowUpRight } from "lucide-react";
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
    icon: Utensils,
    title: "Restaurants",
    badge: "Hospitality",
    action: "Browse menu & book a table",
    description: "Browse the visual digital menu, reserve a dining table in seconds, or open a direct online ordering link without downloading heavy PDFs."
  },
  {
    icon: Coffee,
    title: "Coffee Shops & Cafés",
    badge: "Café & Bakery",
    action: "See drinks, hours & branches",
    description: "See specialty drink menus, check live opening hours, and open one-tap Google Maps directions to the nearest branch."
  },
  {
    icon: Stethoscope,
    title: "Clinics & Medical",
    badge: "Healthcare",
    action: "Browse services & book appointments",
    description: "Browse medical services and clear treatment lists, then reach the clinic's instant appointment booking system or direct WhatsApp desk."
  },
  {
    icon: Wrench,
    title: "Plumbers & Repair",
    badge: "Home Services",
    action: "Check service area & request quote",
    description: "Check covered neighborhoods in Dubai and the UAE, view common repair rates, and submit rapid quote requests or emergency callouts."
  },
  {
    icon: Scissors,
    title: "Salons & Spas",
    badge: "Beauty & Wellness",
    action: "Compare treatments & prices",
    description: "Compare treatment packages, view haircut and spa service pricing upfront, and tap directly into online reservation platforms."
  },
  {
    icon: Dumbbell,
    title: "Gyms & Fitness",
    badge: "Sports & Fitness",
    action: "View class schedules & claim trial",
    description: "View daily group class timetables, explore trainer profiles, and claim a free day pass or trial session with a single tap."
  },
  {
    icon: Store,
    title: "Other Local Businesses",
    badge: "Services & Retail",
    action: "Understand offer & contact fast",
    description: "Understand your core offer within 5 seconds of landing, find your exact location, and connect directly via phone call or WhatsApp."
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
  description = "Every local business type requires a frictionless customer journey. We build targeted features so your visitors take immediate action.",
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
          <motion.h2
            {...rise(0.08)}
            className="font-archivo text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#f4f4f4]"
          >
            {title}
          </motion.h2>
          {description && (
            <motion.p
              {...rise(0.16)}
              className="mt-4 text-base sm:text-lg text-[#6f6f6f] leading-relaxed max-w-2xl mx-auto"
            >
              {description}
            </motion.p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((item, index) => {
            const Icon = item.icon;
            // Alternating card styles for editorial look: 1c1c1c, 262626, and one light card d6d6d6
            const isLightCard = index === 2 || index === 5;
            const cardBgClass = isLightCard
              ? "bg-[#d6d6d6] text-[#111111] border-black/20"
              : index % 2 === 0
              ? "bg-[#1c1c1c] text-[#f4f4f4] border-white/18"
              : "bg-[#262626] text-[#f4f4f4] border-white/20";

            return (
              <motion.div
                key={index}
                {...rise(0.1 + index * 0.05)}
                className={cn(index === industries.length - 1 && "md:col-span-2 lg:col-span-3")}
              >
                <TiltCard maxTilt={8} className="h-full rounded-2xl">
                  <div
                    className={cn(
                      "group relative flex flex-col justify-between rounded-2xl p-6 md:p-8 transition-all duration-300 border h-full",
                      cardBgClass
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className={cn(
                          "flex size-12 items-center justify-center rounded-xl",
                          isLightCard ? "bg-[#111111] text-[#f4f4f4]" : "bg-[#f4f4f4] text-[#111111]"
                        )}>
                          <Icon className="size-6 stroke-[1.75]" />
                        </div>
                        <span className={cn(
                          "rounded-full px-3 py-1 text-xs font-mono uppercase border",
                          isLightCard ? "bg-black/10 border-black/20 text-[#111111]" : "bg-white/10 border-white/20 text-[#f4f4f4]"
                        )}>
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="font-archivo text-xl font-bold uppercase tracking-tight mb-2">
                        {item.title}
                      </h3>
                      
                      <div className={cn(
                        "inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-md mb-4 border",
                        isLightCard ? "bg-black/10 text-[#111111] border-black/20" : "bg-white/10 text-white border-white/20"
                      )}>
                        <span>{item.action}</span>
                      </div>

                      <p className={cn("text-xs sm:text-sm font-mono leading-relaxed", isLightCard ? "text-[#333333]" : "text-[#6f6f6f]")}>
                        {item.description}
                      </p>
                    </div>

                    <div className={cn(
                      "mt-6 pt-4 border-t flex items-center justify-between text-xs font-mono transition-colors",
                      isLightCard ? "border-black/15 text-[#333333]" : "border-white/15 text-[#6f6f6f] group-hover:text-white"
                    )}>
                      <span>Optimized journey</span>
                      <ArrowUpRight className="size-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
