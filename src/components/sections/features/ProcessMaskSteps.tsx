"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import StickyChapters from "@/components/library/scenes/scroll/StickyChapters";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Step = { title: string; description?: string; imageSrc?: string; imageAlt?: string };

type ProcessMaskStepsProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Step[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Step[] = [
  { title: "1. Book a call", description: "We review how customers find you and what you want them to do during a focused 15-minute call.", imageSrc: "https://storage.googleapis.com/webild/users/user_3DdEKU9fvHvUaJbmDWXRFOrBrhh/uploaded-1796332565754-qfrbdqcr.png?_wi=1" },
  { title: "2. We design", description: "You share your logo, photos, business details and any menu or services list while we craft your custom pages.", imageSrc: "https://storage.googleapis.com/webild/users/user_3DdEKU9fvHvUaJbmDWXRFOrBrhh/uploaded-1796332929341-q0xxgl1y.png?_wi=1" },
  { title: "3. You approve", description: "Review the live draft directly on your phone, test every link, and share feedback before launch.", imageSrc: "https://storage.googleapis.com/webild/users/user_3DdEKU9fvHvUaJbmDWXRFOrBrhh/uploaded-1796332565756-rodeg253.png?_wi=1" },
  { title: "4. We launch", description: "We test key links, connect your domain, and walk you through the site and its accounts with a full handover.", imageSrc: "https://storage.googleapis.com/webild/users/user_3DdEKU9fvHvUaJbmDWXRFOrBrhh/uploaded-1796332929343-dlbxkabj.png?_wi=1" },
];

const MONO_BGS = ["bg-[#1c1c1c] text-[#f4f4f4] border-white/18", "bg-[#262626] text-[#f4f4f4] border-white/20", "bg-[#1c1c1c] text-[#f4f4f4] border-white/18", "bg-[#d6d6d6] text-[#111111] border-black/20"];

const ProcessMaskSteps = ({ label = "Process", title = "From first call to live website", description = "MECLIN confirms the exact scope, deliverable list, and timeline in writing before starting.", items = defaultItems, ariaLabel, className }: ProcessMaskStepsProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const lenis = useLenis();
  const lockRef = useRef<number | null>(null);
  const unlockRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const root = sceneRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const step = Number((entry.target as HTMLElement).dataset.step);
          if (lockRef.current !== null && step !== lockRef.current) return;
          setActive(step);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    root.querySelectorAll("[data-step]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items.length]);

  const select = (index: number) => {
    const chapter = sceneRef.current?.querySelector(`[data-step="${index}"]`)?.parentElement;
    const wrapper = chapter?.offsetParent;
    setActive(index);
    if (!chapter || !(wrapper instanceof HTMLElement)) return;
    const top = wrapper.getBoundingClientRect().top + window.scrollY + chapter.offsetTop + chapter.offsetHeight / 2 - window.innerHeight / 2;
    lockRef.current = index;
    window.clearTimeout(unlockRef.current);
    const unlock = () => {
      lockRef.current = null;
    };
    if (lenis) {
      lenis.scrollTo(top, { immediate: reduce, force: true, onComplete: unlock });
      unlockRef.current = window.setTimeout(unlock, 2500);
    } else {
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      unlockRef.current = window.setTimeout(unlock, 1200);
    }
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "1.5rem" },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  if (!items.length) return null;

  return (
    <section id="process-mask-steps" aria-label={ariaLabel ?? title ?? label ?? "Process"} className={cn("relative overflow-x-clip bg-[#000000] py-20 lg:py-28 text-[#f4f4f4] border-b border-white/20", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="lg:relative">
          <div className="flex flex-col gap-6 lg:sticky lg:top-32">
            {title && (
              <h2 className="font-archivo text-3xl sm:text-5xl lg:text-5xl font-bold uppercase tracking-tight text-[#f4f4f4]">
                {title}
              </h2>
            )}

            {description && (
              <motion.p {...rise(0.2)} className="text-base sm:text-lg font-mono text-[#6f6f6f] leading-relaxed">
                {description}
              </motion.p>
            )}

            <motion.ol {...rise(0.25)} className="mt-8 hidden flex-col border-t border-white/15 lg:flex">
              {items.map((item, index) => (
                <li key={index} className="border-b border-white/15">
                  <button
                    type="button"
                    aria-current={index === active ? "step" : undefined}
                    onClick={() => select(index)}
                    className="flex w-full cursor-pointer items-center gap-4 py-4 text-left"
                  >
                    <p
                      aria-hidden="true"
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-full border text-xs font-mono font-bold leading-none tabular-nums transition-colors duration-300",
                        index === active ? "border-white bg-white text-black" : "border-white/20 text-[#6f6f6f]",
                      )}
                    >
                      0{index + 1}
                    </p>
                    <p className={cn("font-archivo text-xl font-bold uppercase tracking-tight transition-colors duration-300", index === active ? "text-white" : "text-[#6f6f6f]")}>
                      {item.title}
                    </p>
                  </button>

                  {item.description && (
                    <div
                      aria-hidden={index !== active}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out)] motion-reduce:transition-none",
                        index === active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="pb-4 pl-13 text-xs sm:text-sm font-mono leading-relaxed text-[#6f6f6f]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </motion.ol>
          </div>
        </div>

        <div ref={sceneRef}>
          <StickyChapters
            images={items.map((item) => ({ imageSrc: item.imageSrc ?? "", imageAlt: item.imageAlt ?? item.title }))}
            className="w-full px-0 py-8"
            chapterClassName="aspect-auto rounded-2xl"
            renderChapter={(index) => {
              const item = items[index];
              return (
                <div data-step={index} className={cn("flex flex-col gap-4 p-4 rounded-2xl border shadow-xl", MONO_BGS[index % MONO_BGS.length])}>
                  {item.imageSrc && (
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl lg:aspect-[5/4] bg-black">
                      <Media src={item.imageSrc} alt={item.imageAlt ?? item.title} loading={index < 2 ? "eager" : "lazy"} decoding="async" className="absolute inset-0 size-full object-cover object-center grayscale" />
                    </div>
                  )}
                  <h3 className="font-archivo text-xl font-bold uppercase tracking-tight lg:hidden">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-xs font-mono text-[#6f6f6f] leading-relaxed lg:hidden">
                      {item.description}
                    </p>
                  )}
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default ProcessMaskSteps;
