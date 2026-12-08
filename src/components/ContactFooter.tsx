"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  RotateCcw,
  Scissors,
  Send,
  Ticket,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  InquiryValidationErrors,
  RECIPIENT_GMAIL,
  sendPortfolioInquiry,
  validateInquiry,
} from "@/lib/emailService";
import { SectionDivider } from "./SectionDivider";

const INQUIRY_TYPES = [
  "Full-Stack Web App",
  "Mobile / PWA Build",
  "UI/UX & Motion",
  "IoT / Embedded Prototype",
  "General Inquiry",
];

const INITIAL_FORM = {
  fullName: "",
  email: "",
  inquiryType: "Full-Stack Web App",
  subject: "",
  message: "",
};

export function ContactFooter() {
  const { personal } = portfolioData;
  const recipientEmail = RECIPIENT_GMAIL || personal.email;

  const [copied, setCopied] = useState(false);
  const [ticketTorn, setTicketTorn] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const [formState, setFormState] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<InquiryValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const submittingRef = useRef(false);

  // Lock body scroll & support Escape key while inquiry modal is open
  useEffect(() => {
    if (!inquiryOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !submittingRef.current) {
        setInquiryOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [inquiryOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(recipientEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = recipientEmail;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const openModal = () => {
    setSubmitError(null);
    setInquiryOpen(true);
  };

  const closeModal = () => {
    if (submittingRef.current) return;
    setInquiryOpen(false);
  };

  const handleTearPass = () => {
    setTicketTorn(true);
    setTimeout(() => {
      openModal();
    }, 320);
  };

  const updateField = <K extends keyof typeof INITIAL_FORM>(
    field: K,
    value: (typeof INITIAL_FORM)[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (field in fieldErrors) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    const errors = validateInquiry(formState);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError("Please review the highlighted fields before sending.");
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setSubmitSuccess(null);
    setIsSubmitting(true);
    submittingRef.current = true;

    try {
      const result = await sendPortfolioInquiry(formState);
      if (result.ok) {
        setSubmitSuccess(result.message);
        // Clear form only after EmailJS confirms delivery
        setFormState(INITIAL_FORM);
      } else {
        setSubmitError(result.message);
      }
    } catch {
      setSubmitError(
        `Something went wrong while sending your inquiry. Please try again or email ${recipientEmail} directly.`
      );
    } finally {
      setIsSubmitting(false);
      submittingRef.current = false;
    }
  };

  const handleSendAnother = () => {
    setSubmitSuccess(null);
    setSubmitError(null);
    setFieldErrors({});
  };

  const composedSubject = `[Portfolio Inquiry] ${formState.inquiryType}${
    formState.subject.trim() ? ` — ${formState.subject.trim()}` : ""
  }`;
  const composedBody = `Name: ${formState.fullName.trim()}\nEmail: ${formState.email.trim()}\nInquiry Type: ${formState.inquiryType}\n\n${formState.message.trim()}`;

  const mailtoFallbackHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;

  const gmailWebHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    recipientEmail
  )}&su=${encodeURIComponent(composedSubject)}&body=${encodeURIComponent(composedBody)}`;

  return (
    <footer id="contact" className="relative pt-4 overflow-x-clip">
      <SectionDivider index="05" label="CONTACT" />

      {/* Bold Architectural Marquee Ribbon */}
      <div className="relative w-full overflow-hidden border-y border-white/[0.06] bg-[#0B0B0E] py-4 mb-12 sm:mb-16 select-none">
        <div className="flex w-max animate-marquee-slow gap-10 font-mono text-2xl sm:text-4xl font-semibold tracking-[0.14em] text-white/[0.09] uppercase">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>BUILDING THE FUTURE</span>
              <span className="text-emerald-400/35">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 pb-14 sm:pb-16 text-center space-y-8 sm:space-y-10">
        {/* Closing Banner */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-emerald-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Ready to Collaborate?
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#FAFAFA] leading-[1.08] max-w-3xl mx-auto px-1">
            Let&apos;s build your next{" "}
            <span className="font-serif italic">digital product</span> together.
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto leading-relaxed">
            {personal.availabilityDetail} — reply within 24 hours ({personal.timezone}).
          </p>
        </div>

        {/* Interactive Collaboration Pass Ticket */}
        <div className="flex flex-col items-center gap-4 w-full">
          <span className="inline-flex items-center justify-center gap-1.5 font-mono text-[10px] tracking-[0.16em] sm:tracking-[0.2em] text-[#71717A] uppercase px-2">
            <Scissors className="w-3 h-3 text-emerald-400 shrink-0" />
            <span>
              {ticketTorn
                ? "Pass stub redeemed — message channel ready"
                : "Click or tear the stub to open a direct message"}
            </span>
          </span>

          <div className="relative flex flex-col sm:flex-row items-stretch justify-center max-w-xl w-full sm:px-4">
            {/* Main Left Pass Body */}
            <div className="flex-1 rounded-2xl rounded-b-none sm:rounded-b-2xl sm:rounded-r-none bg-gradient-to-br from-[#16161C] via-[#111115] to-[#0B0B0E] border border-white/[0.12] p-5 sm:p-6 text-left flex flex-col justify-between gap-5 sm:gap-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#71717A]">
                <span className="truncate">COLLECTION &apos;26 • {personal.handle}</span>
                <span className="text-emerald-300 shrink-0">PASS #026</span>
              </div>

              <div className="space-y-1">
                <div className="font-serif italic text-2xl sm:text-3xl text-[#FAFAFA]">
                  {personal.name}
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] sm:tracking-[0.16em] text-[#A1A1AA] uppercase">
                  PROJECT COLLABORATION PASS • DSSC BSIT
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.08] font-mono text-[10px] text-[#71717A]">
                <span>{personal.location}</span>
                <span className="text-cyan-300">FULL-STACK • IOT</span>
              </div>
            </div>

            {/* Perforated Tearable Right / Bottom Stub */}
            <motion.button
              type="button"
              onClick={handleTearPass}
              animate={
                ticketTorn
                  ? { y: 10, rotate: 3, opacity: 0.55 }
                  : { y: 0, rotate: 0, opacity: 1 }
              }
              whileHover={!ticketTorn ? { y: -2, scale: 1.01 } : undefined}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="w-full sm:w-44 rounded-2xl rounded-t-none sm:rounded-t-2xl sm:rounded-l-none bg-[#14141A] border border-white/[0.12] border-t-2 border-t-dashed border-t-white/25 sm:border-t sm:border-t-white/[0.12] sm:border-l-2 sm:border-l-dashed sm:border-l-white/25 p-5 flex sm:flex-col items-center justify-between gap-3 text-center cursor-pointer hover:bg-[#191921] transition-colors min-h-[84px]"
            >
              <span className="font-mono text-[9px] tracking-[0.2em] text-emerald-300 uppercase">
                Admit One
              </span>
              <div className="flex sm:flex-col items-center gap-2.5 sm:gap-1">
                <Ticket className="w-5 h-5 sm:w-6 sm:h-6 text-[#FAFAFA] shrink-0" />
                <div className="text-left sm:text-center">
                  <div className="font-serif italic text-lg sm:text-xl text-[#FAFAFA] leading-tight">
                    Direct Brief
                  </div>
                  <div className="font-mono text-[9px] text-[#71717A]">
                    Web • Mobile • IoT
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/[0.08] font-mono text-[10px] text-[#FAFAFA] whitespace-nowrap">
                {ticketTorn ? "Redeemed" : "Tear Stub →"}
              </span>
            </motion.button>
          </div>

          {ticketTorn && (
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-2">
              <button
                type="button"
                onClick={openModal}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#FAFAFA] text-[#09090B] font-mono text-[11px] font-semibold hover:bg-white transition-colors"
              >
                Open Message Form
              </button>
              <button
                type="button"
                onClick={() => setTicketTorn(false)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#111114] border border-white/[0.1] font-mono text-[11px] text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Restore Ticket
              </button>
            </div>
          )}
        </div>

        {/* One-Click Copy Email & Direct Action Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2 max-w-md sm:max-w-none mx-auto">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="group min-h-[46px] inline-flex items-center justify-center gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-[#111114] border border-white/[0.12] hover:border-emerald-400/40 text-sm text-[#FAFAFA] transition-all max-w-full"
          >
            <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-mono text-xs sm:text-[13px] truncate">
              {recipientEmail}
            </span>
            <span className="ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[#A1A1AA] group-hover:text-[#FAFAFA]">
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={openModal}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FAFAFA] text-[#09090B] text-xs sm:text-sm font-semibold hover:bg-white transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            Send Interactive Message
          </button>
        </div>
      </div>

      {/* Minimalist Bottom Footer Bar */}
      <div className="border-t border-white/[0.07] bg-[#070709]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={personal.socials[0].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
            <a
              href={personal.socials[1].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
            <a
              href={`mailto:${recipientEmail}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 font-mono text-[11px] text-[#71717A] text-center">
            <span className="inline-flex items-center gap-1.5 text-emerald-300/85">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {personal.availability}
            </span>
            <span className="hidden sm:inline">•</span>
            <span>© 2026 {personal.name}</span>
          </div>
        </div>
      </div>

      {/* Copy Email Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:bottom-6 sm:right-6 z-[95] flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#141419] border border-emerald-400/35 shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              <Check className="w-3.5 h-3.5" />
            </span>
            <div className="text-left min-w-0">
              <div className="text-xs font-medium text-[#FAFAFA]">
                Email copied to clipboard
              </div>
              <div className="font-mono text-[10px] text-[#A1A1AA] truncate">
                {recipientEmail}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Inquiry Modal */}
      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[85] bg-black/80 backdrop-blur-md p-3 sm:p-5 flex items-center justify-center overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-[#111114] border border-white/[0.12] shadow-2xl my-auto"
            >
              {/* Sticky Modal Header for Smooth Mobile Scrolling */}
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#111114]/95 backdrop-blur-md px-4 sm:px-7 pt-5 pb-4">
                <div className="text-left min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.16em] sm:tracking-[0.18em] text-emerald-300 uppercase">
                    Direct Inquiry // Pass Redeemed
                  </div>
                  <h3
                    id="inquiry-modal-title"
                    className="font-serif italic text-2xl sm:text-3xl text-[#FAFAFA] mt-1 leading-tight"
                  >
                    Start a conversation.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSubmitting}
                  aria-label="Close inquiry modal"
                  className="h-9 w-9 shrink-0 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA] disabled:opacity-40 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-7">

              {submitSuccess ? (
                /* Success Confirmation View */
                <div className="py-8 sm:py-10 text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-lg font-medium text-[#FAFAFA]">
                      Inquiry Delivered
                    </h4>
                    <p
                      role="status"
                      className="text-sm text-[#D4D4D8] max-w-md mx-auto leading-relaxed"
                    >
                      {submitSuccess}
                    </p>
                    <p className="font-mono text-[11px] text-[#71717A] pt-1">
                      Sent directly to{" "}
                      <span className="text-emerald-300">{recipientEmail}</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
                    <button
                      type="button"
                      onClick={handleSendAnother}
                      className="min-h-[42px] px-4 py-2 rounded-full bg-[#18181D] border border-white/[0.12] hover:border-white/25 text-xs font-medium text-[#FAFAFA] transition-colors"
                    >
                      Send Another Message
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="min-h-[42px] px-5 py-2 rounded-full bg-[#FAFAFA] text-[#09090B] text-xs font-semibold hover:bg-white transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 text-left"
                >
                  {/* Error Alert Banner */}
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-3.5 text-xs text-rose-200 flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                      <div className="space-y-2.5 min-w-0">
                        <p className="leading-relaxed">{submitError}</p>
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <a
                            href={gmailWebHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAFAFA] text-[#09090B] font-mono text-[11px] font-semibold hover:bg-white transition-colors"
                          >
                            Open Pre-Filled in Gmail
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                          <a
                            href={mailtoFallbackHref}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-rose-300/30 font-mono text-[11px] text-rose-100 hover:bg-rose-500/15 transition-colors"
                          >
                            Default Mail App
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Full Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-full-name"
                        className="block font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                      >
                        Full Name <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="inquiry-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        disabled={isSubmitting}
                        value={formState.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        placeholder="Alex Rivera"
                        className={`w-full min-h-[44px] rounded-xl bg-[#0B0B0E] border px-3.5 py-2.5 text-base sm:text-sm text-[#FAFAFA] placeholder:text-[#52525B] focus:outline-none disabled:opacity-60 transition-colors ${
                          fieldErrors.fullName
                            ? "border-rose-400/60 focus:border-rose-400"
                            : "border-white/[0.1] focus:border-emerald-400/50"
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p className="text-[11px] text-rose-300">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                      >
                        Email Address <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        required
                        disabled={isSubmitting}
                        value={formState.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        placeholder="alex@company.com"
                        className={`w-full min-h-[44px] rounded-xl bg-[#0B0B0E] border px-3.5 py-2.5 text-base sm:text-sm text-[#FAFAFA] placeholder:text-[#52525B] focus:outline-none disabled:opacity-60 transition-colors ${
                          fieldErrors.email
                            ? "border-rose-400/60 focus:border-rose-400"
                            : "border-white/[0.1] focus:border-emerald-400/50"
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="text-[11px] text-rose-300">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Inquiry Type Chips + Subject Input */}
                  <div className="space-y-2.5">
                    <div className="space-y-1.5">
                      <span className="block font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                        Inquiry Type
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {INQUIRY_TYPES.map((type) => {
                          const active = formState.inquiryType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              disabled={isSubmitting}
                              onClick={() => updateField("inquiryType", type)}
                              className={`min-h-[34px] px-3 py-1.5 rounded-full text-xs border transition-colors disabled:opacity-60 ${
                                active
                                  ? "bg-[#FAFAFA] text-[#09090B] border-transparent font-medium"
                                  : "bg-[#0B0B0E] text-[#A1A1AA] border-white/[0.1] hover:text-[#FAFAFA]"
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="inquiry-subject"
                        className="block font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                      >
                        Subject <span className="text-[#71717A]">(Optional Detail)</span>
                      </label>
                      <input
                        id="inquiry-subject"
                        name="subject"
                        type="text"
                        disabled={isSubmitting}
                        value={formState.subject}
                        onChange={(e) => updateField("subject", e.target.value)}
                        placeholder="e.g., IoT dashboard collaboration or freelance web build"
                        className="w-full min-h-[44px] rounded-xl bg-[#0B0B0E] border border-white/[0.1] px-3.5 py-2.5 text-base sm:text-sm text-[#FAFAFA] placeholder:text-[#52525B] focus:outline-none focus:border-emerald-400/50 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="inquiry-message"
                        className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase"
                      >
                        Message <span className="text-emerald-400">*</span>
                      </label>
                      <span className="font-mono text-[10px] text-[#71717A]">
                        {formState.message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      required
                      rows={4}
                      disabled={isSubmitting}
                      value={formState.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.message)}
                      placeholder="Share what you are building, timeline, or collaboration details..."
                      className={`w-full rounded-xl bg-[#0B0B0E] border px-3.5 py-2.5 text-base sm:text-sm text-[#FAFAFA] placeholder:text-[#52525B] focus:outline-none resize-y min-h-[112px] disabled:opacity-60 transition-colors ${
                        fieldErrors.message
                          ? "border-rose-400/60 focus:border-rose-400"
                          : "border-white/[0.1] focus:border-emerald-400/50"
                      }`}
                    />
                    {fieldErrors.message && (
                      <p className="text-[11px] text-rose-300">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Footer */}
                  <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
                    <span className="font-mono text-[10px] text-[#71717A] text-center sm:text-left break-all">
                      Direct to {recipientEmail}
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FAFAFA] text-[#09090B] text-xs font-semibold hover:bg-white disabled:opacity-65 disabled:cursor-not-allowed transition-colors"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          Send Inquiry
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
