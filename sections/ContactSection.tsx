"use client";

import React, { useEffect, useState } from "react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  FacebookIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/Icons";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "corporate-web",
  ]);
  const [budgetTimeline, setBudgetTimeline] = useState("");
  const [details, setDetails] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<{ services?: string[] }>;
      if (customEvent.detail?.services?.length) {
        setSelectedServices(customEvent.detail.services);
        setSubmitted(false);
        setError(null);
      }
    };
    window.addEventListener("techforge:preselect-services", handler);
    return () =>
      window.removeEventListener("techforge:preselect-services", handler);
  }, []);

  const toggleService = (id: string) => {
    setError(null);
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (selectedServices.length === 0) {
      setError("Select at least one service.");
      return;
    }
    if (details.trim().length < 10) {
      setError("Please describe your project (at least 10 characters).");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const selectedTitles = SERVICES.filter((s) =>
        selectedServices.includes(s.id)
      ).map((s) => s.title);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          services: selectedTitles,
          budgetTimeline: budgetTimeline.trim(),
          details: details.trim(),
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.error || "Unable to send your inquiry.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const channels = [
    {
      label: "Email",
      value: SITE_CONFIG.contact.email,
      href: `mailto:${SITE_CONFIG.contact.email}`,
      icon: <MailIcon size={17} className="text-[#D4FF24]" />,
      external: false,
    },
    {
      label: "Phone",
      value: SITE_CONFIG.contact.phoneDisplay,
      href: SITE_CONFIG.contact.phoneHref,
      icon: <PhoneIcon size={17} className="text-[#D4FF24]" />,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "Techforge Digital",
      href: SITE_CONFIG.contact.linkedinUrl,
      icon: <LinkedInIcon size={17} className="text-[#D4FF24]" />,
      external: SITE_CONFIG.contact.linkedinUrl !== "#",
    },
    {
      label: "Facebook",
      value: "@techforgedigital",
      href: SITE_CONFIG.contact.facebookUrl,
      icon: <FacebookIcon size={17} className="text-[#D4FF24]" />,
      external: SITE_CONFIG.contact.facebookUrl !== "#",
    },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Direct Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <header className="space-y-2">
            <p className="eyebrow-mono text-[#D4FF24]">Contact</p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1] tracking-[-0.03em] text-[#F2F4FA]">
              Let&apos;s Talk
            </h2>
            <p className="text-[16px] leading-[1.6] text-[#F2F4FA]/68">
              Share what you&apos;re building and we&apos;ll reply within 24
              hours with scope and next steps.
            </p>
          </header>

          <div className="glass rounded-[22px] p-5 sm:p-6 divide-y divide-white/[0.08]">
            {channels.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener noreferrer" : undefined}
                className="group py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="shrink-0">{ch.icon}</span>
                  <span className="min-w-0">
                    <span className="block eyebrow-mono">{ch.label}</span>
                    <span className="block font-display text-[15px] font-semibold text-[#F2F4FA] group-hover:text-[#D4FF24] transition-colors break-all sm:break-normal">
                      {ch.value}
                    </span>
                  </span>
                </span>
                <ArrowUpRightIcon
                  size={16}
                  className="text-[#F2F4FA]/40 group-hover:text-[#D4FF24] shrink-0"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Right Direct One-Screen Inquiry Form */}
        <div className="lg:col-span-7 glass rounded-[24px] p-6 sm:p-8">
          {submitted ? (
            <div role="status" aria-live="polite" className="py-10 text-center space-y-5">
              <div className="clay clay-lime mx-auto flex h-14 w-14 items-center justify-center">
                <CheckIcon size={24} />
              </div>
              <h3 className="font-display text-3xl font-bold text-[#F2F4FA]">
                We&apos;ll reply within 24 hours.
              </h3>
              <p className="text-[15px] text-[#F2F4FA]/70">
                Thanks, {name}. Your brief has been logged for {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setDetails("");
                }}
                className="clay clay-surface inline-flex min-h-[44px] items-center px-5 text-[14px] font-medium"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block eyebrow-mono">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => {
                      setError(null);
                      setName(e.target.value);
                    }}
                    className="w-full rounded-[14px] border border-white/15 bg-[#030407]/70 px-4 py-3 text-[15px] text-[#F2F4FA] placeholder:text-[#F2F4FA]/35 focus:border-[#D4FF24] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block eyebrow-mono">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => {
                      setError(null);
                      setEmail(e.target.value);
                    }}
                    className="w-full rounded-[14px] border border-white/15 bg-[#030407]/70 px-4 py-3 text-[15px] text-[#F2F4FA] placeholder:text-[#F2F4FA]/35 focus:border-[#D4FF24] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <span className="block eyebrow-mono">Services Needed</span>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((srv) => {
                    const selected = selectedServices.includes(srv.id);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleService(srv.id)}
                        className={cn(
                          "clay min-h-[38px] inline-flex items-center gap-1.5 px-3.5 text-[13px] font-medium",
                          selected
                            ? "clay-lime font-semibold"
                            : "clay-surface text-[#F2F4FA]/85"
                        )}
                      >
                        {selected && <CheckIcon size={13} />}
                        <span>{srv.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-budget" className="block eyebrow-mono">
                  Budget &amp; Timeline (Optional)
                </label>
                <input
                  id="contact-budget"
                  type="text"
                  placeholder="e.g. $3k–$5k, launch in 4 weeks"
                  value={budgetTimeline}
                  onChange={(e) => setBudgetTimeline(e.target.value)}
                  className="w-full rounded-[14px] border border-white/15 bg-[#030407]/70 px-4 py-3 text-[15px] text-[#F2F4FA] placeholder:text-[#F2F4FA]/35 focus:border-[#D4FF24] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-details" className="block eyebrow-mono">
                  Project Brief
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  placeholder="Goals, key pages/features, or links..."
                  value={details}
                  onChange={(e) => {
                    setError(null);
                    setDetails(e.target.value);
                  }}
                  className="w-full rounded-[14px] border border-white/15 bg-[#030407]/70 px-4 py-3 text-[15px] text-[#F2F4FA] placeholder:text-[#F2F4FA]/35 focus:border-[#D4FF24] focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="font-mono text-[12px] text-[#D4FF24]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="clay clay-lime inline-flex min-h-[48px] items-center justify-center gap-2 px-7 text-[14px] font-semibold disabled:opacity-60"
              >
                <span>{submitting ? "Sending..." : "Send Inquiry"}</span>
                <ArrowRightIcon size={15} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
