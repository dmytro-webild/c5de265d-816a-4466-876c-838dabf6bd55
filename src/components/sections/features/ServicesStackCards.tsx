"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";
import TiltCard from "@/components/ui/TiltCard";
import { openCalModal } from "@/utils/cal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const cardBgs = [
  "bg-[#111111] text-[#f4f4f4] border-white/18",
  "bg-[#1c1c1c] text-[#f4f4f4] border-white/18",
  "bg-[#262626] text-[#f4f4f4] border-white/20",
  "bg-[#d6d6d6] text-[#111111] border-black/20",
];

type Service = { title: string; description?: string; tags?: string[]; imageSrc?: string; imageAlt?: string };

type ScopeNotice = { title: string; text: string; details?: string[] };

type ServicesStackCardsProps = {
  title?: string;
  subtitle?: string;
  cta?: { text: string; href: string };
  items?: Service[];
  scopeNotice?: ScopeNotice;
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Service[] = [
  {
    title: "Conversion-Focused Design",
    description: "Layouts built around one goal: turning visitors into bookings and calls.",
    tags: ["Custom Design", "Mobile First", "High Conversion"],
    imageSrc: "https://img.b2bpic.net/free-photo/homepage-seen-laptop-screen_23-2149416722.jpg",
    imageAlt: "Homepage seen on laptop screen"
  },
  {
    title: "Local Search & Discovery",
    description: "Search setup, Google Maps directions, direct links to Google reviews.",
    tags: ["GOOGLE MAPS", "SEARCH SETUP", "REVIEWS LINK"],
    imageSrc: "https://img.b2bpic.net/free-photo/map-pin-location-direction-position-graphic_53876-120739.jpg",
    imageAlt: "Map Pin Location Direction Position Graphic"
  },
  {
    title: "Direct Conversion Actions",
    description: "Click-to-call, WhatsApp, booking forms on every page.",
    tags: ["Click-to-Call", "WhatsApp", "Booking Forms"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-sportswear-sitting-indoors-looking-smartphone-before-workout_93675-133616.jpg",
    imageAlt: "Beautiful young woman in sportswear sitting indoors and looking at smartphone before workout"
  },
  {
    title: "Launch & Support",
    description: "Fast delivery, hosting setup, ongoing small updates.",
    tags: ["Fast Delivery", "Hosting Setup", "Ongoing Support"],
    imageSrc: "https://img.b2bpic.net/free-photo/young-asia-freelance-creative-designer-programer-focus-working-hand-using-pen-with-tablet-thinking-concentrate-working-late-home-overtime-night-low-light-ambient-living-room-with-city-bokeh_609648-2604.jpg",
    imageAlt: "Young Asia freelance creative designer programer focus working hand using pen with tablet thinking concentrate working l"
  }
];

type CardProps = { item: Service; index: number; last: boolean; reduce: boolean };

const ServiceCard = ({ item, index, last, reduce }: CardProps) => {
  const kit = useKitMotion();
  const sentinel = useRef<HTMLLIElement>(null);
  const liRef = useRef<HTMLLIElement>(null);
  const inView = useInView(liRef, { once: true, amount: 0.2 });
  const ready = useImageReady(liRef, inView);
  const { scrollYProgress } = useScroll({ target: sentinel, offset: ["start end", "start start"] });
  const active = !reduce && !last;
  const scale = useTransform(scrollYProgress, (v) => (active ? 1 - clamp01(v) * 0.05 : 1));
  const dim = useTransform(scrollYProgress, (v) => (active ? clamp01(v) * 0.2 : 0));
  const tags = item.tags?.filter(Boolean) ?? [];
  const blur = {
    hidden: { opacity: 0, y: "1.5rem" },
    shown: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: kit.base, ease: kit.ease, delay } }),
  };
  const step = Math.min(index, 6);
  const isLight = index === 3;

  return (
    <>
      <motion.li
        ref={liRef}
        initial={reduce ? "shown" : "hidden"}
        animate={reduce || (inView && ready) ? "shown" : "hidden"}
        style={reduce ? undefined : { top: `calc(clamp(4.5rem, 3.4rem + 3vw, 6.5rem) + ${step} * clamp(0.5rem, 0.3rem + 0.6vw, 1rem))` }}
        className={cn("relative", !reduce && "sticky", index > 0 && "mt-[clamp(1rem,2vw,1.5rem)]")}
      >
        <TiltCard maxTilt={5} className="rounded-2xl">
          <motion.div
            style={{ scale }}
            className={cn("relative origin-top overflow-hidden rounded-2xl border p-1", cardBgs[index % cardBgs.length])}
          >
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-[var(--gap)] gap-y-[clamp(1.5rem,3vw,2.5rem)] p-[clamp(1.25rem,2.6vw,2.5rem)] lg:min-h-[clamp(22rem,30vw,28rem)] lg:grid-cols-12">
              <motion.p
                aria-hidden="true"
                variants={blur}
                custom={0.05}
                className={cn(
                  "col-start-1 row-start-1 whitespace-nowrap text-xs font-mono tabular-nums uppercase lg:col-span-7",
                  isLight ? "text-[#333333]" : "text-[#6f6f6f]"
                )}
              >
                0{index + 1}
              </motion.p>

              {item.imageSrc && (
                <div className="col-start-2 row-start-1 aspect-[3/4] w-[clamp(5rem,22vw,7rem)] overflow-hidden rounded-xl lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:aspect-auto lg:h-full lg:min-h-[clamp(16rem,24vw,22rem)] lg:w-full">
                  <motion.div
                    variants={{
                      hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                      shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.easeInOut, delay: 0.15 } },
                    }}
                    className="relative h-full w-full overflow-hidden bg-black"
                  >
                    <MotionMedia
                      src={item.imageSrc}
                      alt={item.imageAlt ?? ""}
                      loading="lazy"
                      decoding="async"
                      variants={{ hidden: { scale: 1.12 }, shown: { scale: 1, transition: { duration: kit.slow, ease: kit.ease, delay: 0.15 } } }}
                      className="absolute inset-0 h-full w-full object-cover grayscale contrast-125"
                    />
                  </motion.div>
                </div>
              )}

              <div className="col-span-2 row-start-2 flex min-w-0 flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)] self-end lg:col-span-7 lg:row-start-2">
                <motion.h3
                  variants={blur}
                  custom={0.1}
                  className="font-archivo text-2xl sm:text-4xl font-bold uppercase tracking-tight leading-none"
                >
                  {item.title}
                </motion.h3>

                {item.description && (
                  <motion.p
                    variants={blur}
                    custom={0.18}
                    className={cn(
                      "max-w-[38ch] text-xs sm:text-sm font-mono leading-relaxed",
                      isLight ? "text-[#333333]" : "text-[#6f6f6f]"
                    )}
                  >
                    {item.description}
                  </motion.p>
                )}

                {tags.length > 0 && (
                  <motion.div variants={blur} custom={0.26} className="mt-2 flex flex-wrap gap-2">
                    {tags.map((tag, tagIndex) => (
                      <p
                        key={tagIndex}
                        className={cn(
                          "whitespace-nowrap rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-wider",
                          isLight ? "border-black/20 bg-black/10 text-[#111111]" : "border-white/20 bg-white/10 text-[#f4f4f4]"
                        )}
                      >
                        {tag}
                      </p>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>
            <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
          </motion.div>
        </TiltCard>
      </motion.li>
      <li ref={sentinel} aria-hidden="true" className="h-0 list-none" />
    </>
  );
};

const ServicesStackCards = ({
  title = "A website you can use from day one.",
  subtitle,
  cta = { text: "Book a Free Call", href: "#contact-arch-window" },
  items = defaultItems,
  scopeNotice,
  ariaLabel,
  className,
}: ServicesStackCardsProps) => {
  const reduce = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} id="services" className={cn("relative bg-[#000000] py-20 lg:py-28 text-[#f4f4f4] border-b border-white/20", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-archivo text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#f4f4f4] max-w-2xl"
            >
              {title}
            </motion.h2>

            {subtitle && (
              <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#6f6f6f] leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {cta && (
            <button
              type="button"
              onClick={() => openCalModal()}
              data-cal-link="mouad-el-ismaili-dvkxhh/secret"
              data-cal-namespace="secret"
              className="bg-[#f4f4f4] hover:bg-white text-[#111111] px-6 py-3 rounded-full font-mono text-xs font-bold uppercase tracking-wider shrink-0 self-start lg:self-auto transition-colors cursor-pointer"
            >
              {cta.text}
            </button>
          )}
        </div>

        <ol className="mt-8">
          {items.map((item, index) => (
            <ServiceCard key={index} item={item} index={index} last={index === items.length - 1} reduce={reduce} />
          ))}
        </ol>

        {scopeNotice && (
          <div className="mt-16 rounded-2xl bg-[#1c1c1c] border border-white/18 p-6 md:p-8">
            <h4 className="font-archivo text-xl sm:text-2xl font-bold uppercase text-[#f4f4f4] mb-3">
              {scopeNotice.title}
            </h4>
            <p className="text-xs sm:text-sm font-mono text-[#6f6f6f] max-w-3xl leading-relaxed mb-6">
              {scopeNotice.text}
            </p>
            {scopeNotice.details && scopeNotice.details.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/15">
                {scopeNotice.details.map((detail, idx) => (
                  <span key={idx} className="rounded-full bg-[#262626] border border-white/20 px-3.5 py-1 text-xs font-mono text-[#f4f4f4]">
                    ✓ {detail}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesStackCards;
