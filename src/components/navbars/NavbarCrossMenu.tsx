"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { useKitMotion } from "@/components/kit/kitMotion";
import { scrollToBooking } from "@/utils/cal";

type NavItem = { name: string; href: string };
type Social = { label: string; href: string };

type NavbarCrossMenuProps = {
  brand?: string;
  logoSrc?: string;
  monogram?: string;
  navItems?: NavItem[];
  contactLabel?: string;
  contactHref?: string;
  socials?: Social[];
  menuText?: string;
  closeText?: string;
  introDelay?: number;
};

const DEFAULT_ITEMS: NavItem[] = [
  { name: "Work", href: "#interactive-portfolio" },
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process-mask-steps" },
  { name: "Pricing", href: "#packages" },
  { name: "FAQ", href: "#faq" },
];

const NavbarCrossMenu = ({
  brand = "MECLIN",
  logoSrc = "https://storage.googleapis.com/webild/users/user_3DdEKU9fvHvUaJbmDWXRFOrBrhh/uploaded-1796322566533-6igppujp.png",
  navItems = DEFAULT_ITEMS,
  contactLabel = "customerservice@meclin.store",
  contactHref = "mailto:customerservice@meclin.store",
  socials = [],
  menuText = "Menu",
  closeText = "Close",
  introDelay,
}: NavbarCrossMenuProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useMenuDialog(open, panelRef, close);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: "1.5rem" },
          animate: { opacity: 1, y: "0rem" },
          transition: { duration: kit.base, ease: kit.ease, delay },
        };

  const intro = (offset: number) => (introDelay === undefined ? {} : rise(Math.max(introDelay, 0) + offset));

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[80] py-3.5 transition-colors duration-300 pointer-events-none">
        <div className="mx-auto flex h-12 w-[min(100%-2*var(--gutter),var(--max-w))] items-center justify-between pointer-events-auto">
          {/* Brand Logo */}
          <a
            ref={logoRef}
            href="#"
            aria-label={brand}
            data-nav-chrome
            className={`flex items-center gap-2.5 transition-colors duration-500 ${open ? "text-[#f4f4f4]" : "text-[#111111]"}`}
          >
            <motion.div {...intro(0)} className="flex items-center gap-2 bg-[#dadada]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-black/15 shadow-sm">
              {logoSrc ? (
                <img src={logoSrc} alt={`${brand} logo`} className="w-5 h-5 rounded-sm object-cover" />
              ) : (
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#111111] text-[#dadada] font-archivo font-black text-[10px]">M</span>
              )}
              <span className="font-archivo font-extrabold text-base tracking-tighter uppercase">{brand}</span>
            </motion.div>
          </a>

          {/* Desktop Segmented Pill Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <nav aria-label="Desktop Main Navigation" className="bg-white/90 backdrop-blur-md p-1 rounded-full border border-black/15 shadow-sm">
              <ul className="flex items-center gap-0.5 text-xs font-mono font-medium tracking-wide uppercase relative">
                {navItems.map((item, i) => {
                  const isHovered = hoveredIdx === i;
                  return (
                    <li key={`${i}-${item.href}`} className="relative">
                      <a
                        href={item.href}
                        onMouseEnter={() => setHoveredIdx(i)}
                        onMouseLeave={() => setHoveredIdx(hoveredIdx)}
                        className={`relative z-10 block px-4 py-1.5 rounded-full transition-colors duration-200 ${
                          isHovered ? "text-white font-bold" : "text-[#111111]/80 hover:text-[#111111]"
                        }`}
                      >
                        {item.name}
                      </a>
                      {isHovered && (
                        <motion.div
                          layoutId="navActivePill"
                          className="absolute inset-0 bg-[#111111] rounded-full z-0"
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Top Right Call CTA Buttons (Desktop + Mobile 40px Square) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToBooking()}
              className="hidden sm:flex bg-[#111111] hover:bg-black text-[#f4f4f4] py-2 px-5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-sm border border-black/20 items-center gap-1.5 cursor-pointer"
            >
              <span>Book 15-Min Call</span>
              <span className="text-sm">↗</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToBooking()}
              aria-label="Book 15-Min Call"
              className="flex sm:hidden size-[40px] items-center justify-center rounded-full bg-[#111111] text-white border border-black/20 cursor-pointer shadow-sm"
            >
              <span className="text-sm">↗</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              ref={menuRef}
              type="button"
              data-nav-chrome
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className={`flex md:hidden size-[2.75rem] items-center justify-center rounded-full bg-[#dadada]/90 backdrop-blur-md border border-black/15 transition-colors duration-500 ${open ? "text-[#f4f4f4] bg-black" : "text-[#111111]"}`}
            >
              <motion.div {...intro(0.08)} aria-hidden="true" className="flex items-center justify-center">
                <div
                  className={`relative size-[1.5rem] transition-transform duration-700 ease-[var(--ease-in-out)] motion-reduce:transition-none ${open ? "rotate-[135deg]" : "rotate-0"}`}
                >
                  <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                  <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current" />
                </div>
              </motion.div>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduce ? 0.2 : kit.base, ease: kit.easeInOut }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#000000] pb-[var(--gutter)] pt-[6rem] text-[#f4f4f4] lg:pt-[7rem]"
          >
            <nav aria-label="Main" className="mx-auto flex w-[var(--container)] flex-1 flex-col justify-center">
              <ul className="flex flex-col items-start gap-3">
                {navItems.map((item, i) => (
                  <li key={`${i}-${item.href}`}>
                    <a href={item.href} onClick={close} className="block py-[0.1em]">
                      <motion.p
                        {...rise(0.3 + i * 0.06)}
                        className="font-archivo text-4xl sm:text-6xl font-bold tracking-tight uppercase hover:text-[#dadada] transition-colors"
                      >
                        {item.name}
                      </motion.p>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              {...rise(0.3 + navItems.length * 0.06)}
              className="mx-auto mt-[2.5rem] flex w-[var(--container)] flex-col gap-[1rem] border-t border-white/20 pt-[1.25rem] lg:flex-row lg:items-center lg:justify-between"
            >
              <a href={contactHref} onClick={close} className="font-mono text-sm leading-[1.2] opacity-80 hover:opacity-100">
                {contactLabel}
              </a>
              {socials.length > 0 && (
                <div className="flex flex-wrap items-center gap-[1.25rem]">
                  {socials.map((social, i) => (
                    <a key={`${social.label}-${i}`} href={social.href} className="text-xs font-mono tracking-wider uppercase opacity-70 transition-opacity duration-[var(--dur-fast)] hover:opacity-100">
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarCrossMenu;
