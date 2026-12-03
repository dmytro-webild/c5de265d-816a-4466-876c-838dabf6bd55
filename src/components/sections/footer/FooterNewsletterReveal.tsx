import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { text: string; href?: string };

type FooterNewsletterRevealProps = {
  brand?: string;
  logoSrc?: string;
  socials?: Link[];
  message?: string;
  messageMuted?: string;
  email?: string;
  newsletterTitle?: string;
  newsletterDescription?: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  submitText?: string;
  successText?: string;
  onSubscribe?: (data: { name: string; email: string }) => void;
  links?: Link[];
  privacyHref?: string;
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const FooterNewsletterReveal = ({
  brand = "MECLIN",
  logoSrc = "https://storage.googleapis.com/webild/users/user_3DdEKU9fvHvUaJbmDWXRFOrBrhh/uploaded-1796322566533-6igppujp.png",
  socials = [],
  message = "Make it easy for customers to choose you,",
  messageMuted = "whether you run a local restaurant, café, salon, clinic or service business in Dubai & UAE.",
  email = "customerservice@meclin.store",
  newsletterTitle = "Get local web insights",
  newsletterDescription = "Practical advice on turning online searches into booked calls and direct visits in Dubai.",
  namePlaceholder = "Your name",
  emailPlaceholder = "Business email",
  submitText = "Subscribe",
  successText = "Thank you. You are on the list.",
  onSubscribe,
  links = [],
  privacyHref = "#privacy-notice",
  copyright = "© 2026 MECLIN.",
  ariaLabel,
  className,
}: FooterNewsletterRevealProps) => {
  const [sent, setSent] = useState(false);
  const uid = useId();
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const hidden = { opacity: 0, y: kit.distance };
  const shown = { opacity: 1, y: 0 };

  const activeSocials = socials.filter((s) => s.href && s.href !== "");
  const activeLinks = links.filter((l) => l.href && l.href !== "");

  const onSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onSubscribe?.({ name: String(data.get("name") ?? ""), email: String(data.get("email") ?? "") });
    setSent(true);
  };

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative overflow-hidden bg-[#000000] text-[#f4f4f4] pt-16 pb-8 border-t border-white/20", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col">
        
        {/* Top bar: Brand emblem & Socials */}
        <div className="flex items-center justify-between border-b border-white/15 pb-8">
          <div className="flex items-center gap-3">
            {logoSrc ? (
              <img src={logoSrc} alt={`${brand} logo`} className="w-8 h-8 rounded-lg object-cover" />
            ) : (
              <span className="flex items-center justify-center w-8 h-8 rounded bg-[#f4f4f4] text-[#111111] font-archivo font-extrabold text-sm">M</span>
            )}
            <span className="font-archivo font-bold text-2xl tracking-tight uppercase">{brand}</span>
          </div>

          {activeSocials.length > 0 && (
            <ul className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#6f6f6f]">
              {activeSocials.map((social, index) => (
                <li key={index}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#f4f4f4] transition-colors">
                    {social.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Content grid */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="flex flex-col gap-6 lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={reduce ? false : hidden}
              whileInView={shown}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="max-w-xl text-2xl sm:text-3xl font-archivo font-medium tracking-tight text-[#f4f4f4] leading-snug"
            >
              <span>{message}</span>{" "}
              <span className="text-[#6f6f6f]">{messageMuted}</span>
            </motion.div>
            
            {email && (
              <motion.a
                href={`mailto:${email}`}
                initial={reduce ? false : hidden}
                whileInView={shown}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                className="font-mono text-lg text-[#f4f4f4] hover:underline underline-offset-4 w-fit"
              >
                {email}
              </motion.a>
            )}
          </div>

          <div className="flex flex-col lg:col-span-6 xl:col-span-5 xl:col-start-8 bg-[#1c1c1c] p-6 sm:p-8 rounded-2xl border border-white/15">
            <motion.h3
              initial={reduce ? false : hidden}
              whileInView={shown}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.05 }}
              className="font-archivo text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#f4f4f4]"
            >
              {newsletterTitle}
            </motion.h3>
            
            {newsletterDescription && (
              <p className="mt-2 text-xs font-mono text-[#6f6f6f] leading-relaxed">
                {newsletterDescription}
              </p>
            )}

            {sent ? (
              <div role="status" className="mt-6 p-4 rounded-lg bg-[#262626] border border-white/20 text-sm font-mono text-[#f4f4f4]">
                {successText}
              </div>
            ) : (
              <form onSubmit={onSend} className="mt-6 flex flex-col gap-4">
                <input
                  id={`${uid}-name`}
                  name="name"
                  placeholder={namePlaceholder}
                  className="w-full bg-[#262626] border border-white/20 rounded-lg px-4 py-3 text-sm font-mono text-[#f4f4f4] outline-none focus:border-white transition-colors placeholder:text-[#6f6f6f]"
                />
                <input
                  id={`${uid}-email`}
                  required
                  type="email"
                  name="email"
                  placeholder={emailPlaceholder}
                  className="w-full bg-[#262626] border border-white/20 rounded-lg px-4 py-3 text-sm font-mono text-[#f4f4f4] outline-none focus:border-white transition-colors placeholder:text-[#6f6f6f]"
                />
                <button type="submit" className="btn-primary-white py-3 font-mono text-xs uppercase tracking-wider">
                  {submitText}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Navigation & copyright */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8">
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-wider text-[#6f6f6f]">
              {activeLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-[#f4f4f4] transition-colors">
                    {link.text}
                  </a>
                </li>
              ))}
              {privacyHref && (
                <li>
                  <a href={privacyHref} className="hover:text-[#f4f4f4] transition-colors">
                    Privacy Policy
                  </a>
                </li>
              )}
            </ul>
          </nav>
          <p className="text-xs font-mono text-[#6f6f6f]">{copyright}</p>
        </div>

        {/* GIANT FOOTER WORDMARK */}
        <div className="mt-12 select-none overflow-hidden text-center">
          <h2 className="font-archivo text-[15vw] sm:text-[17vw] leading-none font-black tracking-tighter text-[#1c1c1c] uppercase hover:text-[#262626] transition-colors duration-500">
            {brand}
          </h2>
        </div>

      </div>
    </footer>
  );
};

export default FooterNewsletterReveal;
