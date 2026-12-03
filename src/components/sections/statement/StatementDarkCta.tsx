"use client";

import { Fragment, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href?: string };

type StatementDarkCtaProps = {
  label?: string;
  title?: string;
  primaryButton?: Cta;
  secondaryButton?: Cta;
  ariaLabel?: string;
  className?: string;
};

const StatementDarkCta = ({
  label = "Ready to start",
  title = "Make it easy for customers to choose you",
  primaryButton = { text: "Book a Free 15-Min Call", href: "#contact-arch-window" },
  secondaryButton = { text: "Explore the Demos", href: "#interactive-portfolio" },
  ariaLabel,
  className,
}: StatementDarkCtaProps) => {
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const words = title.split(/\s+/).filter(Boolean);
  const hidden = { opacity: 0, y: kit.distance };
  const shown = { opacity: 1, y: 0 };

  return (
    <section
      ref={section}
      id="statement-cta"
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-[#000000] py-24 lg:py-36 text-[#f4f4f4] border-b border-white/20 overflow-hidden", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <motion.p
            initial={reduce ? false : hidden}
            whileInView={shown}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[#f4f4f4] text-xs font-mono font-medium uppercase tracking-wider mb-8"
          >
            <span>{label}</span>
          </motion.p>
        )}

        <h2
          aria-label={title}
          className="font-archivo text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-[#f4f4f4] leading-[0.96] max-w-4xl mb-10"
        >
          {words.map((word, i) => (
            <Fragment key={i}>
              <motion.span
                aria-hidden="true"
                initial={reduce ? false : hidden}
                whileInView={shown}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 + i * 0.04 }}
                className="inline-block"
              >
                {word}
              </motion.span>
              {i < words.length - 1 && " "}
            </Fragment>
          ))}
        </h2>

        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : hidden}
            whileInView={shown}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 + words.length * 0.04 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            {primaryButton && (
              <a href={primaryButton.href ?? "#"} className="btn-primary-white py-3.5 px-8 font-mono text-xs uppercase tracking-wider">
                <span>{primaryButton.text}</span>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href ?? "#"} className="btn-outline-white py-3.5 px-8 font-mono text-xs uppercase tracking-wider">
                <span>{secondaryButton.text}</span>
              </a>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default StatementDarkCta;
