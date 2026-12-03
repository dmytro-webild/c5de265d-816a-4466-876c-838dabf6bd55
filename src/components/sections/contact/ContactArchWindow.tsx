"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Calendar, MessageSquare, Mail, CheckCircle2, AlertCircle, ExternalLink, Loader2, Sparkles, Send } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { MECLIN_CONFIG } from "@/config/meclin";
import TiltCard from "@/components/ui/TiltCard";
import { CAL_LINK, embedCalInline, openCalModal } from "@/utils/cal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ContactFormData = {
  name: string;
  projectType: string;
  phone: string;
  email: string;
  existingLink?: string;
  helpDetails?: string;
};

type ContactArchWindowProps = {
  title?: string;
  description?: string;
  email?: string;
  calendarUrl?: string;
  whatsAppNumber?: string;
  whatsAppMessage?: string;
  formDestinationUrl?: string;
  projectTypes?: string[];
  fields?: {
    name?: string;
    email?: string;
    phone?: string;
    projectType?: string;
    existingLink?: string;
    helpDetails?: string;
  };
  submitText?: string;
  successTitle?: string;
  successDescription?: string;
  onSubmit?: (data: ContactFormData) => Promise<boolean> | boolean | void;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactArchWindow = ({
  title = "Book a free 15-minute website review",
  description = "Bring your website, Google Maps listing, or Instagram link. We will share one practical change to get more customer bookings.",
  email = MECLIN_CONFIG.contactEmail,
  whatsAppNumber = MECLIN_CONFIG.whatsAppNumber,
  whatsAppMessage = MECLIN_CONFIG.whatsAppMessage,
  formDestinationUrl = MECLIN_CONFIG.formDestinationUrl,
  projectTypes = [
    "Restaurant or Café",
    "Salon or Spa",
    "Clinic or Medical",
    "Plumbing / Repair Service",
    "Gym or Fitness",
    "Other Local Business"
  ],
  submitText = "Book Your Free Call",
  successTitle = "Review request received",
  successDescription = "We will contact you shortly via WhatsApp or email to confirm your free 15-minute website review session.",
  onSubmit,
  ariaLabel,
  className,
}: ContactArchWindowProps) => {
  const [activeTab, setActiveTab] = useState<"calendar" | "form" | "whatsapp">("calendar");
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    projectType: projectTypes[0] || "Restaurant or Café",
    phone: "",
    email: "",
    existingLink: "",
    helpDetails: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissionState, setSubmissionState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const uid = useId();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  useEffect(() => {
    if (activeTab === "calendar") {
      embedCalInline("my-cal-inline-secret");
    }
  }, [activeTab]);

  const hidden = { opacity: 0, y: kit.distance };
  const shown = { opacity: 1, y: 0 };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name or business owner name.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter a valid phone or WhatsApp number.";
    } else if (formData.phone.replace(/\D/g, "").length < 7) {
      newErrors.phone = "Please enter a complete contact phone number.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmissionState("submitting");
    setErrorMessage("");

    try {
      if (onSubmit) {
        const result = await onSubmit(formData);
        if (result === false) {
          throw new Error("Submission was rejected by custom handler.");
        }
      }

      if (formDestinationUrl && formDestinationUrl.trim() !== "") {
        const response = await fetch(formDestinationUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error(`Server returned status ${response.status}`);
        }
        setSubmissionState("success");
      } else {
        setSubmissionState("success");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to send request. Please try again or WhatsApp us directly.";
      setErrorMessage(msg);
      setSubmissionState("error");
    }
  };

  const encodedWhatsAppUrl = `https://wa.me/${whatsAppNumber.replace(/\D/g, "")}?text=${encodeURIComponent(whatsAppMessage)}`;

  const inputClass = (fieldName: string) =>
    cn(
      "w-full min-w-0 rounded-lg border border-white/20 bg-[#111111] px-4 py-3 text-xs font-mono text-[#f4f4f4] placeholder:text-[#6f6f6f] focus:border-white transition-colors outline-none",
      errors[fieldName] && "border-red-500"
    );

  const labelClass = "text-xs font-mono uppercase tracking-wider text-[#f4f4f4]";

  const words = title.split(/\s+/).filter(Boolean);

  const heading = (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-[#f4f4f4] w-fit">
        <Sparkles className="h-3.5 w-3.5 text-white" />
        <span>Direct Access · Dubai &amp; UAE</span>
      </div>

      <h2 aria-label={title} className="font-archivo text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-tight text-[#f4f4f4] leading-tight max-w-lg">
        {words.map((word, i) => (
          <Fragment key={i}>
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : hidden}
              whileInView={shown}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.04 }}
              className="inline-block"
            >
              {word}
            </motion.div>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
      </h2>

      {description && (
        <motion.p
          initial={reduce ? false : hidden}
          whileInView={shown}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
          className="text-xs sm:text-sm font-mono text-[#6f6f6f] leading-relaxed max-w-lg"
        >
          {description}
        </motion.p>
      )}

      <div className="flex flex-col gap-3 pt-2 font-mono text-xs text-[#f4f4f4]">
        {email && (
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 hover:underline underline-offset-4 font-bold"
          >
            <Mail className="h-4 w-4 text-white" />
            <span>{email}</span>
          </a>
        )}
        {whatsAppNumber && (
          <a
            href={encodedWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:underline underline-offset-4 font-bold"
          >
            <MessageSquare className="h-4 w-4 text-white" />
            <span>WhatsApp: +{whatsAppNumber}</span>
          </a>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs font-mono text-[#6f6f6f]">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-white flex-shrink-0" />
          <span>No commitment or sales pitch</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-white flex-shrink-0" />
          <span>Focused 15-minute breakdown</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-white flex-shrink-0" />
          <span>Tailored for Dubai &amp; UAE market</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-white flex-shrink-0" />
          <span>Instant WhatsApp message option</span>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={ref} id="contact-arch-window" aria-label={ariaLabel ?? title} className={cn("relative bg-[#000000] py-20 lg:py-28 text-[#f4f4f4] border-b border-white/18", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5 xl:col-span-5">{heading}</div>

        <div className="lg:col-span-7 xl:col-span-7">
          <TiltCard maxTilt={5} className="rounded-2xl">
            <div className="min-w-0 rounded-2xl border border-white/18 bg-[#1c1c1c] p-6 sm:p-8 shadow-2xl">
              {/* Action Tabs */}
              <div className="flex border-b border-white/18 mb-6 font-mono text-xs uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setActiveTab("calendar")}
                  className={cn(
                    "flex-1 pb-3 font-bold transition-colors border-b-2 flex items-center justify-center gap-2 cursor-pointer",
                    activeTab === "calendar" ? "border-white text-white" : "border-transparent text-[#6f6f6f] hover:text-white"
                  )}
                >
                  <Calendar className="h-4 w-4" />
                  <span>Calendar Embed</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("form")}
                  className={cn(
                    "flex-1 pb-3 font-bold transition-colors border-b-2 flex items-center justify-center gap-2 cursor-pointer",
                    activeTab === "form" ? "border-white text-white" : "border-transparent text-[#6f6f6f] hover:text-white"
                  )}
                >
                  <Send className="h-4 w-4" />
                  <span>Callback Form</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("whatsapp")}
                  className={cn(
                    "flex-1 pb-3 font-bold transition-colors border-b-2 flex items-center justify-center gap-2 cursor-pointer",
                    activeTab === "whatsapp" ? "border-white text-white" : "border-transparent text-[#6f6f6f] hover:text-white"
                  )}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Direct</span>
                </button>
              </div>

              {/* TAB 1: CALENDAR EMBED */}
              {activeTab === "calendar" && (
                <div className="flex flex-col space-y-4 font-mono">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6f6f6f]">
                    <span>Select an available 15-minute time slot:</span>
                    <button
                      type="button"
                      onClick={() => openCalModal()}
                      data-cal-link={CAL_LINK}
                      data-cal-namespace="secret"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs text-[#f4f4f4] hover:bg-white hover:text-[#111111] transition-colors cursor-pointer font-mono uppercase"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Book via Modal</span>
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="relative min-h-[580px] w-full rounded-xl border border-white/18 bg-[#000000] overflow-hidden">
                    <div
                      id="my-cal-inline-secret"
                      style={{ width: "100%", height: "100%", minHeight: "580px", overflow: "scroll" }}
                      data-cal-link={CAL_LINK}
                      data-cal-namespace="secret"
                      data-cal-config='{"layout":"month_view","theme":"dark"}'
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: CALLBACK FORM */}
              {activeTab === "form" && (
                <div>
                  {submissionState === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-10 px-4 space-y-4"
                    >
                      <div className="h-16 w-16 rounded-full bg-white text-black flex items-center justify-center font-bold">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                      <h3 className="font-archivo text-2xl font-bold uppercase text-[#f4f4f4]">{successTitle}</h3>
                      <p className="max-w-md text-xs font-mono text-[#6f6f6f] leading-relaxed">{successDescription}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmissionState("idle");
                          setFormData({
                            name: "",
                            projectType: projectTypes[0] || "Restaurant or Café",
                            phone: "",
                            email: "",
                            existingLink: "",
                            helpDetails: "",
                          });
                        }}
                        className="btn-outline-white text-xs mt-4 px-6 py-2 cursor-pointer font-mono uppercase"
                      >
                        Send Another Request
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="flex flex-col gap-4" noValidate>
                      {submissionState === "error" && (
                        <div className="rounded-lg bg-red-950/40 border border-red-500/40 p-3 text-xs font-mono text-red-300 flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <strong>Submission Error:</strong> {errorMessage}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* Name */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor={`${uid}-name`} className={labelClass}>
                            Your Name <span className="text-white">*</span>
                          </label>
                          <input
                            id={`${uid}-name`}
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Tariq Mansoor"
                            className={inputClass("name")}
                            aria-invalid={Boolean(errors.name)}
                          />
                          {errors.name && <p className="text-xs text-red-400 font-mono mt-0.5">{errors.name}</p>}
                        </div>

                        {/* Phone or WhatsApp */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor={`${uid}-phone`} className={labelClass}>
                            Phone or WhatsApp <span className="text-white">*</span>
                          </label>
                          <input
                            id={`${uid}-phone`}
                            name="phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+971 50 852 0527"
                            className={inputClass("phone")}
                            aria-invalid={Boolean(errors.phone)}
                          />
                          {errors.phone && <p className="text-xs text-red-400 font-mono mt-0.5">{errors.phone}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor={`${uid}-email`} className={labelClass}>
                            Email Address <span className="text-white">*</span>
                          </label>
                          <input
                            id={`${uid}-email`}
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="owner@mybusiness.ae"
                            className={inputClass("email")}
                            aria-invalid={Boolean(errors.email)}
                          />
                          {errors.email && <p className="text-xs text-red-400 font-mono mt-0.5">{errors.email}</p>}
                        </div>

                        {/* Business Type */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor={`${uid}-projectType`} className={labelClass}>
                            Business Type <span className="text-white">*</span>
                          </label>
                          <select
                            id={`${uid}-projectType`}
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            className={cn(inputClass("projectType"), "cursor-pointer appearance-none")}
                          >
                            {projectTypes.map((type) => (
                              <option key={type} value={type} className="bg-[#111111] text-white">
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Existing Link */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor={`${uid}-existingLink`} className={labelClass}>
                          Existing Website, Instagram, or Google Maps link <span className="text-[#6f6f6f] font-normal text-[10px] lowercase">(optional)</span>
                        </label>
                        <input
                          id={`${uid}-existingLink`}
                          name="existingLink"
                          type="url"
                          value={formData.existingLink}
                          onChange={handleChange}
                          placeholder="https://instagram.com/mybusiness or Google Maps link"
                          className={inputClass("existingLink")}
                        />
                      </div>

                      {/* Help Details */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor={`${uid}-helpDetails`} className={labelClass}>
                          What would you like help with? <span className="text-[#6f6f6f] font-normal text-[10px] lowercase">(optional)</span>
                        </label>
                        <textarea
                          id={`${uid}-helpDetails`}
                          name="helpDetails"
                          rows={3}
                          value={formData.helpDetails}
                          onChange={handleChange}
                          placeholder="e.g. We need a digital menu on WhatsApp, direct online table reservations, and Google Maps location alignment."
                          className={cn(inputClass("helpDetails"), "resize-none")}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submissionState === "submitting"}
                        className="bg-[#f4f4f4] hover:bg-white text-[#111111] mt-2 w-full flex items-center justify-center gap-2 py-3.5 text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                      >
                        {submissionState === "submitting" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending Request...</span>
                          </>
                        ) : (
                          <>
                            <span>{submitText}</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                      <p className="text-[11px] font-mono text-center text-[#6f6f6f] mt-1">
                        Free 15-minute call · No obligation · Privacy guaranteed
                      </p>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 3: WHATSAPP DIRECT */}
              {activeTab === "whatsapp" && (
                <div className="flex flex-col items-center text-center py-6 px-2 space-y-6">
                  <div className="h-16 w-16 rounded-full bg-white text-black flex items-center justify-center">
                    <MessageSquare className="h-8 w-8" />
                  </div>

                  <div>
                    <h3 className="font-archivo text-xl font-bold uppercase text-[#f4f4f4]">Message MECLIN on WhatsApp</h3>
                    <p className="text-xs font-mono text-[#6f6f6f] max-w-sm mt-1">
                      Start an immediate conversation with our Dubai design team directly from your phone or desktop.
                    </p>
                  </div>

                  <div className="w-full max-w-md rounded-xl bg-[#262626] p-4 border border-white/18 text-left font-mono">
                    <p className="text-[11px] font-semibold text-[#6f6f6f] uppercase tracking-wider mb-2">Prefilled Message Preview:</p>
                    <div className="rounded-lg bg-[#111111] p-3 text-xs text-[#f4f4f4] border border-white/15">
                      "{whatsAppMessage}"
                    </div>
                  </div>

                  <a
                    href={encodedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full max-w-md bg-[#f4f4f4] hover:bg-white text-[#111111] py-3.5 px-6 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 rounded-lg transition-colors"
                  >
                    <MessageSquare className="h-4 w-4 fill-current" />
                    <span>Open WhatsApp Chat</span>
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </a>

                  <p className="text-xs font-mono text-[#6f6f6f]">
                    Typically responds in under 15 minutes during UAE business hours (GST).
                  </p>
                </div>
              )}
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};

export default ContactArchWindow;
