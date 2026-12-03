"use client";

import { motion } from "motion/react";
import { Clock, MapPin, Phone, MessageSquare, Utensils, ChevronRight, Check } from "lucide-react";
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
      id: "open",
      question: "“Are you open?”",
      featureTitle: "Live Hours & Location",
      featureDesc: "Clear opening status, current operating hours, and 1-tap Google Maps directions right on your landing hero.",
      icon: Clock,
      mockupType: "hours",
      cardBg: "bg-[#1c1c1c] text-[#f4f4f4] border-white/18",
      badgeStyle: "bg-white/10 text-[#f4f4f4] border border-white/20",
      isLight: false,
      highlights: [
        "Live Open/Closed status indicator",
        "Google Maps 1-tap navigation link",
        "Direct phone call button for quick inquiries"
      ]
    },
    {
      id: "offer",
      question: "“What do you offer?”",
      featureTitle: "Scannable Digital Menus",
      featureDesc: "Fast, mobile-first visual menus and clear service pricing so visitors find what they need without downloading PDFs.",
      icon: Utensils,
      mockupType: "menu",
      cardBg: "bg-[#262626] text-[#f4f4f4] border-white/20",
      badgeStyle: "bg-white/10 text-[#f4f4f4] border border-white/20",
      isLight: false,
      highlights: [
        "Loads instantly on any Dubai smartphone",
        "Categorized tabs (Starters, Mains, Drinks)",
        "High-res dish photos and item prices"
      ]
    },
    {
      id: "book",
      question: "“How do I book?”",
      featureTitle: "Direct WhatsApp & Call Buttons",
      featureDesc: "Zero-friction pathways connecting prospects straight to your team via prefilled WhatsApp or booking widgets.",
      icon: MessageSquare,
      mockupType: "booking",
      cardBg: "bg-[#d6d6d6] text-[#111111] border-black/20",
      badgeStyle: "bg-black/10 text-[#111111] border border-black/20",
      isLight: true,
      highlights: [
        "Pre-filled WhatsApp message generator",
        "Fast table & appointment booking widget",
        "Zero copy-pasting numbers or hidden footers"
      ]
    }
  ];

  return (
    <section id="customer-questions" className="py-20 lg:py-28 bg-[#000000] text-[#f4f4f4] border-b border-white/20">
      <div className="w-[min(100%-2*var(--gutter),var(--max-w))] mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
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
            className="text-base sm:text-lg text-[#6f6f6f] leading-relaxed max-w-2xl mx-auto font-normal"
          >
            {description}
          </motion.p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard maxTilt={8} className="h-full rounded-2xl">
                  <div
                    className={`border rounded-2xl p-6 lg:p-8 flex flex-col justify-between h-full transition-all ${card.cardBg}`}
                  >
                    <div>
                      {/* Real Question Badge */}
                      <div className={`inline-block px-3.5 py-1 rounded-full font-archivo text-xs font-bold uppercase tracking-wider mb-6 ${card.badgeStyle}`}>
                        {card.question}
                      </div>

                      {/* Feature Title */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`p-2.5 rounded-xl ${card.isLight ? "bg-[#111111] text-[#f4f4f4]" : "bg-[#f4f4f4] text-[#111111]"}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-archivo text-xl font-bold uppercase tracking-tight leading-snug">
                          {card.featureTitle}
                        </h3>
                      </div>

                      {/* Feature Description */}
                      <p className={`text-xs sm:text-sm leading-relaxed mb-6 font-mono ${card.isLight ? "text-[#333333]" : "text-[#6f6f6f]"}`}>
                        {card.featureDesc}
                      </p>

                      {/* Mockup Preview Element */}
                      <div className={`border rounded-xl p-4 mb-6 text-xs font-mono shadow-inner ${card.isLight ? "bg-white/60 border-black/15" : "bg-[#000000] border-white/15"}`}>
                        {card.mockupType === "hours" && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between pb-2 border-b border-white/15">
                              <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                                <span className="font-bold text-white">Open Now • Closes 11 PM</span>
                              </div>
                              <span className="text-[10px] text-[#6f6f6f]">Mon - Sun</span>
                            </div>
                            <div className="flex items-center justify-between text-[#6f6f6f] pt-1">
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-white" />
                                <span>Al Serkal Avenue, Dubai</span>
                              </div>
                              <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white">1.2 km</span>
                            </div>
                          </div>
                        )}

                        {card.mockupType === "menu" && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between border-b border-white/15 pb-1.5 text-[11px]">
                              <span className="text-white font-bold border-b-2 border-white pb-0.5">Popular Dishes</span>
                              <span className="text-[#6f6f6f]">Drinks</span>
                              <span className="text-[#6f6f6f]">Desserts</span>
                            </div>
                            <div className="flex items-center justify-between pt-1">
                              <span className="font-medium text-white">Saffron Lamb Kebab</span>
                              <span className="font-mono text-white font-bold">AED 85</span>
                            </div>
                            <div className="flex items-center justify-between text-[#6f6f6f]">
                              <span className="font-medium">Truffle Hummus Dip</span>
                              <span className="font-mono text-white font-bold">AED 42</span>
                            </div>
                          </div>
                        )}

                        {card.mockupType === "booking" && (
                          <div className="space-y-2">
                            <div className="bg-[#111111] text-white p-2.5 rounded-lg flex items-center justify-between font-bold border border-black/20">
                              <div className="flex items-center gap-2">
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Book Table via WhatsApp</span>
                              </div>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-[#333333] px-1 font-mono">
                              <span>Instant Confirmation</span>
                              <div className="flex items-center gap-1">
                                <Phone className="w-3 h-3 text-[#111111]" />
                                <span>04 340 0000</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Bullet Highlights */}
                      <ul className="space-y-2 mb-4">
                        {card.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2 text-xs font-mono">
                            <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${card.isLight ? "text-[#111111]" : "text-white"}`} />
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
