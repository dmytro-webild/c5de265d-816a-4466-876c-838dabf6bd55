import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, X, Utensils, Coffee, HeartPulse, Sparkle, MapPin, CheckCircle, PhoneCall, ChevronRight } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

type DemoId = "saffron" | "daybreak" | "palm" | "noor" | null;

export default function InteractivePortfolioSection() {
  const [activeDemo, setActiveDemo] = useState<DemoId>(null);
  const [activeTab, setActiveTab] = useState<string>("menu");

  const [resDate, setResDate] = useState("Today, 20:00");
  const [resGuests, setResGuests] = useState("2 Guests");
  const [resSubmitted, setResSubmitted] = useState(false);

  const [clinicDoc, setClinicDoc] = useState("Dr. Sarah Al Mansoor");
  const [clinicTime, setClinicTime] = useState("Tomorrow, 10:00 AM");
  const [clinicSubmitted, setClinicSubmitted] = useState(false);

  const [noorService, setNoorService] = useState("Signature Balayage");
  const [noorSubmitted, setNoorSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDemo(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openDemo = (id: DemoId) => {
    setActiveDemo(id);
    setActiveTab(id === "saffron" ? "menu" : id === "daybreak" ? "drinks" : id === "palm" ? "doctors" : "services");
    setResSubmitted(false);
    setClinicSubmitted(false);
    setNoorSubmitted(false);
  };

  const demos = [
    {
      id: "saffron" as const,
      name: "Saffron Table",
      category: "Restaurant",
      tagline: "Contemporary Middle Eastern & Mediterranean Grill",
      location: "Al Wasl Road, Dubai",
      image: "https://img.b2bpic.net/free-photo/vegetable-stew-with-meat-corn-pieces-chili-pepper-vegetables-basilic-parsley-white-plate_114579-115.jpg",
      icon: Utensils,
      description: "Explore instant digital menu items and test reserving a table with real-time slot selection.",
      features: ["Mobile Digital Menu", "Table Booking Widget", "Opening Hours & Location"]
    },
    {
      id: "daybreak" as const,
      name: "Daybreak Coffee",
      category: "Specialty Café",
      tagline: "Artisanal Coffee Roastery & Micro-Bakery",
      location: "Al Quoz 1, Dubai",
      image: "https://img.b2bpic.net/free-photo/high-angle-coffee-making-with-machine_23-2148865579.jpg",
      icon: Coffee,
      description: "Browse cold brews, V60 single origins, check live cafe hours, and trigger 1-tap WhatsApp orders.",
      features: ["Drinks & Pastry Menu", "Live Store Status", "Direct WhatsApp Ordering"]
    },
    {
      id: "palm" as const,
      name: "Palm Family Clinic",
      category: "Medical & Healthcare",
      tagline: "Boutique Wellness, Dentistry & Family Care",
      location: "Jumeirah Beach Road, Dubai",
      image: "https://img.b2bpic.net/free-photo/portrait-handsome-bearded-dentist-male-glasses-wearing-blue-uniform-sitting-dentist-office-looking-camera_613910-18529.jpg",
      icon: HeartPulse,
      description: "View specialist doctor profiles, operating hours, and test booking a consultation slot.",
      features: ["Doctor Profiles", "Appointment Booking", "Service Pricing List"]
    },
    {
      id: "noor" as const,
      name: "Studio Noor",
      category: "Salon & Aesthetics",
      tagline: "Luxury Hair Design, Facial Spa & Aesthetics",
      location: "DIFC Gate Avenue, Dubai",
      image: "https://img.b2bpic.net/free-photo/body-scrub-dried-shell-essential-oil-soap-bar-napkin-smartphone-black-background_23-2147971434.jpg",
      icon: Sparkle,
      description: "Explore beauty treatments, transparent service packages, and request a personalized quote.",
      features: ["Treatment Catalog", "Instant Quote Form", "Portfolio Showcase"]
    }
  ];

  return (
    <section id="interactive-portfolio" className="py-20 lg:py-28 bg-[#000000] text-[#f4f4f4] border-b border-white/20">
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
            Try it as your customer would.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg text-[#6f6f6f] leading-relaxed max-w-2xl mx-auto"
          >
            Click any concept demo below to open a working preview. Test how fast diners browse menus, check opening hours, or reserve table & appointment slots on mobile.
          </motion.p>
        </div>

        {/* Top Featured Projects (Saffron Table & Daybreak Coffee) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {demos.slice(0, 2).map((demo, idx) => {
            const Icon = demo.icon;
            return (
              <motion.div
                key={demo.id}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard maxTilt={8} className="h-full rounded-2xl">
                  <div
                    onClick={() => openDemo(demo.id)}
                    className="group relative bg-[#1c1c1c] border border-white/18 rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Top Image Preview Banner */}
                      <div className="relative h-64 w-full overflow-hidden bg-black">
                        <img
                          src={demo.image}
                          alt={demo.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 grayscale contrast-125"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c] via-[#1c1c1c]/40 to-transparent" />

                        {/* Concept Demo Badge */}
                        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/90 border border-white/20 text-[#f4f4f4] text-[11px] font-mono uppercase tracking-wider">
                          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                          <span>Concept demo</span>
                        </div>

                        {/* Category Tag */}
                        <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f4f4] text-[#111111] text-xs font-mono font-semibold uppercase tracking-wider">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{demo.category}</span>
                        </div>

                        {/* Banner Content */}
                        <div className="absolute bottom-4 left-4 right-4 text-[#f4f4f4]">
                          <h3 className="font-archivo text-2xl font-bold uppercase tracking-tight mb-1">{demo.name}</h3>
                          <p className="text-xs text-[#6f6f6f] font-mono flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-white" />
                            <span>{demo.location}</span>
                          </p>
                        </div>
                      </div>

                      {/* Body Content */}
                      <div className="p-6">
                        <p className="text-sm font-medium text-[#f4f4f4] mb-3">
                          {demo.tagline}
                        </p>

                        <p className="text-xs text-[#6f6f6f] mb-6 leading-relaxed font-mono">
                          {demo.description}
                        </p>

                        {/* Feature tags */}
                        <div className="flex flex-wrap gap-2 mb-2">
                          {demo.features.map((feat, fIdx) => (
                            <span
                              key={fIdx}
                              className="px-2.5 py-1 rounded bg-[#262626] border border-white/15 text-[#f4f4f4] text-[11px] font-mono"
                            >
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Action Button */}
                    <div className="px-6 pb-6 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#f4f4f4] group-hover:text-white">
                      <span>Try Concept Demo</span>
                      <div className="p-2 rounded-full bg-white/10 group-hover:bg-white group-hover:text-black transition-all">
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Secondary Demos Grid (Palm Family Clinic & Studio Noor) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {demos.slice(2, 4).map((demo, idx) => {
            const Icon = demo.icon;
            return (
              <motion.div
                key={demo.id}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard maxTilt={8} className="h-full rounded-2xl">
                  <div
                    onClick={() => openDemo(demo.id)}
                    className="group relative bg-[#1c1c1c] border border-white/18 rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Image Preview Banner */}
                      <div className="relative h-52 w-full overflow-hidden bg-black">
                        <img
                          src={demo.image}
                          alt={demo.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 grayscale contrast-125"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c] via-[#1c1c1c]/40 to-transparent" />

                        {/* Concept Demo Label */}
                        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/90 border border-white/20 text-[#f4f4f4] text-[11px] font-mono uppercase tracking-wider">
                          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                          <span>Concept demo</span>
                        </div>

                        {/* Category Tag */}
                        <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f4f4] text-[#111111] text-xs font-mono font-semibold uppercase tracking-wider">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{demo.category}</span>
                        </div>

                        {/* Banner Content */}
                        <div className="absolute bottom-4 left-4 right-4 text-[#f4f4f4]">
                          <h3 className="font-archivo text-xl font-bold uppercase tracking-tight mb-0.5">{demo.name}</h3>
                          <p className="text-xs text-[#6f6f6f] font-mono flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-white" />
                            <span>{demo.location}</span>
                          </p>
                        </div>
                      </div>

                      {/* Body Content */}
                      <div className="p-6">
                        <p className="text-sm font-medium text-[#f4f4f4] mb-3">
                          {demo.tagline}
                        </p>

                        <p className="text-xs text-[#6f6f6f] mb-6 leading-relaxed font-mono">
                          {demo.description}
                        </p>

                        {/* Feature tags */}
                        <div className="flex flex-wrap gap-2 mb-2">
                          {demo.features.map((feat, fIdx) => (
                            <span
                              key={fIdx}
                              className="px-2.5 py-1 rounded bg-[#262626] border border-white/15 text-[#f4f4f4] text-[11px] font-mono"
                            >
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Action Button */}
                    <div className="px-6 pb-6 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#f4f4f4] group-hover:text-white">
                      <span>Try Concept Demo</span>
                      <div className="p-2 rounded-full bg-white/10 group-hover:bg-white group-hover:text-black transition-all">
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Accompanying Light Editorial CTA Card (#d6d6d6 light card) */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltCard maxTilt={5} className="rounded-2xl">
            <div className="bg-[#d6d6d6] text-[#111111] rounded-2xl p-8 lg:p-12 text-center relative overflow-hidden border border-black/20">
              <div className="relative z-10 max-w-2xl mx-auto">
                <h3 className="font-archivo text-2xl sm:text-4xl font-bold uppercase tracking-tight mb-4 leading-tight">
                  Ready to give your UAE business a website that converts?
                </h3>
                <p className="text-[#333333] text-sm sm:text-base mb-8 leading-relaxed font-normal">
                  Let us build a customized digital experience tailored to your brand, menu, operating hours, and location in Dubai.
                </p>
                <a
                  href="#contact-arch-window"
                  className="btn-primary"
                >
                  <span>Book a Free Call</span>
                  <PhoneCall className="w-4 h-4" />
                </a>
              </div>
            </div>
          </TiltCard>
        </motion.div>

      </div>

      {/* Interactive Modal Preview Dialog */}
      <AnimatePresence>
        {activeDemo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDemo(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              className="relative z-10 w-full max-w-2xl bg-[#1c1c1c] border border-white/20 rounded-2xl shadow-2xl overflow-hidden my-8 text-[#f4f4f4]"
              role="dialog"
              aria-modal="true"
            >
              {/* Modal Header */}
              <div className="bg-[#111111] p-5 sm:p-6 relative flex items-center justify-between border-b border-white/15">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-white" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-archivo text-xl font-bold uppercase tracking-tight">
                        {demos.find((d) => d.id === activeDemo)?.name}
                      </h3>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-white border border-white/20">
                        Concept demo
                      </span>
                    </div>
                    <p className="text-xs text-[#6f6f6f] font-mono">
                      {demos.find((d) => d.id === activeDemo)?.tagline}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveDemo(null)}
                  className="p-2 rounded-full bg-[#262626] hover:bg-white hover:text-black text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* DEMO 1: SAFFRON TABLE */}
              {activeDemo === "saffron" && (
                <div className="p-6 bg-[#000000] max-h-[75vh] overflow-y-auto">
                  <div className="flex items-center gap-2 border-b border-white/15 pb-3 mb-6 font-mono text-xs">
                    <button
                      onClick={() => setActiveTab("menu")}
                      className={`px-3 py-1.5 rounded font-medium transition-all ${
                        activeTab === "menu" ? "bg-white text-black font-bold" : "text-[#6f6f6f] hover:text-white"
                      }`}
                    >
                      Sample Digital Menu
                    </button>
                    <button
                      onClick={() => setActiveTab("reserve")}
                      className={`px-3 py-1.5 rounded font-medium transition-all ${
                        activeTab === "reserve" ? "bg-white text-black font-bold" : "text-[#6f6f6f] hover:text-white"
                      }`}
                    >
                      Reserve a Table
                    </button>
                  </div>

                  {activeTab === "menu" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">Chef's Signature Starters</span>
                        <span className="text-[10px] text-white bg-[#262626] px-2 py-0.5 rounded font-mono border border-white/20">Mobile Optimized</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 bg-[#1c1c1c] border border-white/15 rounded-xl">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="text-sm font-bold text-white">Saffron Hummus &amp; Warm Pita</h4>
                            <span className="text-sm font-bold font-mono text-white">AED 42</span>
                          </div>
                          <p className="text-xs text-[#6f6f6f]">Creamy chickpeas infused with Iranian saffron, extra virgin olive oil, toasted pine nuts.</p>
                        </div>

                        <div className="p-3 bg-[#1c1c1c] border border-white/15 rounded-xl">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="text-sm font-bold text-white">Charred Wagyu Beef Skewers</h4>
                            <span className="text-sm font-bold font-mono text-white">AED 98</span>
                          </div>
                          <p className="text-xs text-[#6f6f6f]">Marinated in pomegranate molasses, sumac, served with garlic labneh.</p>
                        </div>
                      </div>

                      <div className="pt-2">
                        <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">Main Courses</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 bg-[#1c1c1c] border border-white/15 rounded-xl">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="text-sm font-bold text-white">Sumac Roasted Sea Bass</h4>
                            <span className="text-sm font-bold font-mono text-white">AED 115</span>
                          </div>
                          <p className="text-xs text-[#6f6f6f]">Wild caught sea bass with saffron butter sauce, citrus fennel salad.</p>
                        </div>

                        <div className="p-3 bg-[#1c1c1c] border border-white/15 rounded-xl">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="text-sm font-bold text-white">Slow-Cooked Lamb Shank</h4>
                            <span className="text-sm font-bold font-mono text-white">AED 130</span>
                          </div>
                          <p className="text-xs text-[#6f6f6f]">Braised for 8 hours with cinnamon, dried lime, served over jeweled rice.</p>
                        </div>
                      </div>

                      <div className="mt-4 p-4 bg-[#1c1c1c] border border-white/20 rounded-xl flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-white">Want to see the reservation flow?</p>
                          <p className="text-[11px] text-[#6f6f6f]">Click below to test table booking.</p>
                        </div>
                        <button
                          onClick={() => setActiveTab("reserve")}
                          className="px-4 py-2 bg-white text-black hover:bg-[#dadada] text-xs font-bold font-mono uppercase rounded transition-colors"
                        >
                          Test Booking Form
                        </button>
                      </div>
                    </div>
                  )}

                  {activeTab === "reserve" && (
                    <div>
                      {resSubmitted ? (
                        <div className="text-center py-8 bg-[#1c1c1c] border border-white/20 rounded-xl p-6">
                          <CheckCircle className="w-12 h-12 text-white mx-auto mb-3" />
                          <h4 className="text-lg font-bold font-archivo uppercase text-white mb-1">Reservation Confirmed!</h4>
                          <p className="text-xs text-[#6f6f6f] mb-4">
                            Table for {resGuests} on {resDate} reserved at Saffron Table.
                          </p>
                          <button
                            onClick={() => setResSubmitted(false)}
                            className="text-xs text-white underline font-mono"
                          >
                            Reset Demo Form
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-white uppercase font-archivo">Reserve a Table at Saffron Table</h4>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-mono text-[#6f6f6f] mb-1">Party Size</label>
                              <select
                                value={resGuests}
                                onChange={(e) => setResGuests(e.target.value)}
                                className="w-full bg-[#262626] border border-white/20 rounded-lg p-2.5 text-xs text-white"
                              >
                                <option>2 Guests</option>
                                <option>4 Guests</option>
                                <option>6 Guests</option>
                                <option>8+ Guests</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs font-mono text-[#6f6f6f] mb-1">Preferred Time</label>
                              <select
                                value={resDate}
                                onChange={(e) => setResDate(e.target.value)}
                                className="w-full bg-[#262626] border border-white/20 rounded-lg p-2.5 text-xs text-white"
                              >
                                <option>Today, 20:00</option>
                                <option>Today, 21:30</option>
                                <option>Tomorrow, 19:30</option>
                                <option>Tomorrow, 21:00</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-mono text-[#6f6f6f] mb-1">Your Name &amp; Contact</label>
                            <input
                              type="text"
                              placeholder="e.g. Tariq Mansoor (+971 50 852 0527)"
                              className="w-full bg-[#262626] border border-white/20 rounded-lg p-2.5 text-xs text-white placeholder:text-[#6f6f6f]"
                            />
                          </div>

                          <button
                            onClick={() => setResSubmitted(true)}
                            className="w-full py-3 bg-white text-black font-mono font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 hover:bg-[#dadada]"
                          >
                            <span>Confirm Table Reservation</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* DEMO 2: DAYBREAK COFFEE */}
              {activeDemo === "daybreak" && (
                <div className="p-6 bg-[#000000] max-h-[75vh] overflow-y-auto">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/15 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                      <span className="font-bold text-white font-mono">Open Now • 07:00 - 22:00</span>
                    </div>
                    <span className="font-mono text-[#6f6f6f]">Warehouse 42, Al Quoz 1</span>
                  </div>

                  <h4 className="text-xs font-mono uppercase font-bold text-white mb-3">Popular Cold Brews &amp; Pastries</h4>

                  <div className="space-y-2.5 mb-6">
                    <div className="p-3 bg-[#1c1c1c] border border-white/15 rounded-xl flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-white">Iced Spanish Latte</div>
                        <div className="text-xs text-[#6f6f6f]">Double espresso, sweetened milk, ice</div>
                      </div>
                      <span className="text-xs font-mono font-bold text-white">AED 28</span>
                    </div>

                    <div className="p-3 bg-[#1c1c1c] border border-white/15 rounded-xl flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-white">Single Origin V60 (Ethiopia)</div>
                        <div className="text-xs text-[#6f6f6f]">Notes of jasmine, bergamot, peach</div>
                      </div>
                      <span className="text-xs font-mono font-bold text-white">AED 26</span>
                    </div>

                    <div className="p-3 bg-[#1c1c1c] border border-white/15 rounded-xl flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-white">Pistachio Cream Croissant</div>
                        <div className="text-xs text-[#6f6f6f]">Freshly baked butter croissant, pistachio filling</div>
                      </div>
                      <span className="text-xs font-mono font-bold text-white">AED 24</span>
                    </div>
                  </div>

                  <div className="p-4 bg-[#1c1c1c] border border-white/20 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">1-Tap WhatsApp Order Button</div>
                      <div className="text-[11px] text-[#6f6f6f]">Direct pickup order stream for Al Quoz patrons</div>
                    </div>
                    <a
                      href="#contact-arch-window"
                      onClick={() => setActiveDemo(null)}
                      className="px-3 py-1.5 bg-white text-black font-mono font-bold text-xs uppercase rounded hover:bg-[#dadada]"
                    >
                      Test Action
                    </a>
                  </div>
                </div>
              )}

              {/* DEMO 3: PALM FAMILY CLINIC */}
              {activeDemo === "palm" && (
                <div className="p-6 bg-[#000000] max-h-[75vh] overflow-y-auto">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/15 text-xs">
                    <span className="font-mono text-white font-bold">Mon - Sat: 08:00 AM - 08:00 PM</span>
                    <span className="font-mono text-[#6f6f6f]">Jumeirah Beach Road</span>
                  </div>

                  {clinicSubmitted ? (
                    <div className="text-center py-8 bg-[#1c1c1c] border border-white/20 rounded-xl p-6">
                      <CheckCircle className="w-12 h-12 text-white mx-auto mb-3" />
                      <h4 className="text-lg font-bold font-archivo uppercase text-white mb-1">Consultation Requested!</h4>
                      <p className="text-xs text-[#6f6f6f] mb-4">
                        Appointment request for {clinicDoc} on {clinicTime} logged.
                      </p>
                      <button
                        onClick={() => setClinicSubmitted(false)}
                        className="text-xs text-white underline font-mono"
                      >
                        Reset Demo Form
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono uppercase font-bold text-white">Book Clinic Consultation</h4>
                      
                      <div>
                        <label className="block text-xs font-mono text-[#6f6f6f] mb-1">Select Specialist</label>
                        <select
                          value={clinicDoc}
                          onChange={(e) => setClinicDoc(e.target.value)}
                          className="w-full bg-[#262626] border border-white/20 rounded-lg p-2.5 text-xs text-white"
                        >
                          <option>Dr. Sarah Al Mansoor (Family Physician)</option>
                          <option>Dr. Marcus Vance (Pediatrics Specialist)</option>
                          <option>Dr. Layla Habib (Cosmetic Dentistry)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#6f6f6f] mb-1">Preferred Time Slot</label>
                        <select
                          value={clinicTime}
                          onChange={(e) => setClinicTime(e.target.value)}
                          className="w-full bg-[#262626] border border-white/20 rounded-lg p-2.5 text-xs text-white"
                        >
                          <option>Tomorrow, 10:00 AM</option>
                          <option>Tomorrow, 02:30 PM</option>
                          <option>Day After, 11:00 AM</option>
                        </select>
                      </div>

                      <button
                        onClick={() => setClinicSubmitted(true)}
                        className="w-full py-3 bg-white text-black font-mono font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 hover:bg-[#dadada]"
                      >
                        <span>Request Appointment Slot</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* DEMO 4: STUDIO NOOR */}
              {activeDemo === "noor" && (
                <div className="p-6 bg-[#000000] max-h-[75vh] overflow-y-auto">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/15 text-xs">
                    <span className="font-mono text-white font-bold">Tue - Sun: 10:00 AM - 08:00 PM</span>
                    <span className="font-mono text-[#6f6f6f]">DIFC Gate Avenue</span>
                  </div>

                  {noorSubmitted ? (
                    <div className="text-center py-8 bg-[#1c1c1c] border border-white/20 rounded-xl p-6">
                      <CheckCircle className="w-12 h-12 text-white mx-auto mb-3" />
                      <h4 className="text-lg font-bold font-archivo uppercase text-white mb-1">Quote Request Sent!</h4>
                      <p className="text-xs text-[#6f6f6f] mb-4">
                        Inquiry for {noorService} submitted successfully.
                      </p>
                      <button
                        onClick={() => setNoorSubmitted(false)}
                        className="text-xs text-white underline font-mono"
                      >
                        Reset Demo Form
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono uppercase font-bold text-white">Treatment &amp; Quote Inquiry</h4>
                      
                      <div>
                        <label className="block text-xs font-mono text-[#6f6f6f] mb-1">Select Service</label>
                        <select
                          value={noorService}
                          onChange={(e) => setNoorService(e.target.value)}
                          className="w-full bg-[#262626] border border-white/20 rounded-lg p-2.5 text-xs text-white"
                        >
                          <option>Signature Balayage &amp; Styling (AED 650)</option>
                          <option>Hydrafacial Skin Renewal (AED 480)</option>
                          <option>Luxury Gel Pedicure &amp; Spa (AED 220)</option>
                        </select>
                      </div>

                      <button
                        onClick={() => setNoorSubmitted(true)}
                        className="w-full py-3 bg-white text-black font-mono font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 hover:bg-[#dadada]"
                      >
                        <span>Request Customized Quote</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Modal Footer */}
              <div className="p-4 bg-[#111111] border-t border-white/15 flex items-center justify-between text-xs text-[#6f6f6f] font-mono">
                <span>MECLIN Web Design Sample Concept</span>
                <a
                  href="#contact-arch-window"
                  onClick={() => setActiveDemo(null)}
                  className="text-white font-bold hover:underline flex items-center gap-1"
                >
                  <span>Build your site like this</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
