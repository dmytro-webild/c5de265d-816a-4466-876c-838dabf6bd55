"use client";

import { motion } from "motion/react";
import { Clock, MapPin, DollarSign, MessageSquare, Check } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

export type CustomerQuestionsSectionProps = {
  eyebrow?: string;
  heading?: string;
  description?: string;
};

export default function CustomerQuestionsSection({
  heading = "Give customers the answers they came for.",
  description = "When a local UAE customer searches for your business, they want instant answers. MECLIN turns quick lookups into booked calls and visits.",
}: CustomerQuestionsSectionProps) {
  const cards = [
    {
      id: "hours",
      question: "“Are you open?”",
      featureTitle: "Live Hours & Status",
      featureDesc: "Clear opening status and current operating hours displayed right on your hero section.",
      icon: Clock,
      cardBg: "bg-[#1c1c1c] text-[#f4f4f4] border-white/18",
      badgeStyle: "bg-white/10 text-[#f4f4f4] border border-white/20",
      isLight: false,
      highlights: [
        "Live Open/Closed status badge",
        "Weekly schedule breakdown",
        "Holiday & break hours"
      ]
    },
    {
      id: "location",
      question: "“Where are you located?”",
      featureTitle: "Google Maps Navigation",
      featureDesc: "One-tap map directions so diners and clients navigate straight to your doorstep.",
      icon: MapPin,
      cardBg: "bg-[#262626] text-[#f4f4f4] border-white/20",
      badgeStyle: "bg-white/10 text-[#f4f4f4] border border-white/20",
      isLight: false,
      highlights: [
        "Direct Google Maps integration",
        "Valet & parking instructions",
        "Landmark proximity info"
      ]
    },
    {
      id: "prices",
      question: "“What are your prices?”",
      featureTitle: "Scannable Pricing in AED",
      featureDesc: "Clear, transparent pricing & mobile digital menus so customers build trust instantly.",
      icon: DollarSign,
      cardBg: "bg-[#1c1c1c] text-[#f4f4f4] border-white/18",
      badgeStyle: "bg-white/10 text-[#f4f4f4] border border-white/20",
      isLight: false,
      highlights: [
        "Digital menu & service list",
        "Exact AED pricing tags",
        "Zero PDF downloading"
      ]
    },
    {
      id: "booking",
      question: "“How do I book?”",
      featureTitle: "Instant Booking & WhatsApp",
      featureDesc: "Zero-friction pathways connecting prospects straight to your team in 1 tap.",
      icon: MessageSquare,
      cardBg: "bg-[#d6d6d6] text-[#111111] border-black/20",
      badgeStyle: "bg-black/10 text-[#111111] border border-black/20",
      isLight: true,
      highlights: [
        "Pre-filled WhatsApp message",
        "Table & appointment widget",
        "Instant confirmation flow"
      ]
    }
  ];

  return (
    <section id="customer-questions" className="py-20 lg:py-28 bg-[#000000] text-[#f4f4f4] border-b border-white/20">
      <div className="w-[min(100%-2*var(--gutter),var(--max-w))] mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[#f4f4f4] text-xs font-mono font-medium uppercase tracking-wider mb-4"
          >
            <span>● CUSTOMER QUESTIONS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-archivo text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#f4f4f4] mb-6"
          >
            {heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg text-[#6f6f6f] font-mono leading-relaxed max-w-2xl mx-auto font-normal"
          >
            {description}
          </motion.p>
        </div>

        {/* 4 Monochrome Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard maxTilt={8} className="h-full rounded-2xl">
                  <div
                    className={`border rounded-2xl p-6 flex flex-col justify-between h-full transition-all ${card.cardBg}`}
                  >
                    <div>
                      {/* Question Pill */}
                      <div className={`inline-block px-3 py-1 rounded-full font-archivo text-xs font-bold uppercase tracking-wider mb-5 ${card.badgeStyle}`}>
                        {card.question}
                      </div>

                      {/* Feature Title */}
                      <div className="flex items-center gap-2.5 mb-3">
                        <div className={`p-2 rounded-lg ${card.isLight ? "bg-[#111111] text-[#f4f4f4]" : "bg-[#f4f4f4] text-[#111111]"}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-archivo text-lg font-bold uppercase tracking-tight leading-snug">
                          {card.featureTitle}
                        </h3>
                      </div>

                      {/* Feature Description */}
                      <p className={`text-xs leading-relaxed mb-5 font-mono ${card.isLight ? "text-[#333333]" : "text-[#6f6f6f]"}`}>
                        {card.featureDesc}
                      </p>

                      {/* Highlights */}
                      <ul className="space-y-2 pt-2 border-t border-current/15">
                        {card.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2 text-[11px] font-mono">
                            <Check className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${card.isLight ? "text-[#111111]" : "text-white"}`} />
                            <span className={card.isLight ? "text-[#111111]" : "text-[#f4f4f4]"}>{item}</span>
                          </li>
                        ))}
                      </ul>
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
