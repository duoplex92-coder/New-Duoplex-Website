"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  Mail,
  PhoneCall,
} from "lucide-react";
import { allServices, serviceCategories } from "@/data/services";
import {
  captureAttribution,
  formatAttributionForEmail,
} from "@/lib/attribution";
import { cn } from "@/lib/utils";
import { HeroHeading } from "@/components/ui/hero-heading";

const CALENDLY_URL = "https://calendly.com/duoplex92/30min";
const NOT_SURE = "not-sure";

type Field = {
  id: string;
  label: string;
  type: "options" | "text" | "textarea";
  options?: string[];
  placeholder?: string;
  optional?: boolean;
};

/** Qualifying questions per service category, designed to surface the client's real problem. */
const categoryQuestions: Record<string, Field[]> = {
  design: [
    {
      id: "projectType",
      label: "What best describes your project?",
      type: "options",
      options: [
        "Brand-new product or website",
        "Redesign of an existing site/app",
        "Brand identity & content",
        "Motion / animation work",
      ],
    },
    {
      id: "mainProblem",
      label: "What's the biggest problem right now?",
      type: "options",
      options: [
        "Visitors don't convert into customers",
        "Looks outdated / doesn't build trust",
        "Users get confused and drop off",
        "Starting from scratch",
      ],
    },
    {
      id: "currentUrl",
      label: "Current website or app (if any)",
      type: "text",
      placeholder: "https://yourwebsite.com",
      optional: true,
    },
  ],
  development: [
    {
      id: "buildType",
      label: "What do you need built?",
      type: "options",
      options: [
        "AI voice agent / receptionist",
        "AI workflow automation",
        "AI agent / chatbot",
        "Website / web application",
      ],
    },
    {
      id: "mainProblem",
      label: "What's the biggest problem right now?",
      type: "options",
      options: [
        "We miss calls and lose leads",
        "Too much manual work",
        "Leads go cold before follow-up",
        "Site is slow or unstable",
        "It doesn't exist yet",
      ],
    },
    {
      id: "stack",
      label: "Current platform or tech stack (if any)",
      type: "text",
      placeholder: "e.g. WordPress, Shopify, custom React…",
      optional: true,
    },
  ],
  "marketing-growth": [
    {
      id: "channels",
      label: "Where do you want to be found?",
      type: "options",
      options: [
        "AI search (ChatGPT, Perplexity, AI Overviews)",
        "Google organic search (SEO)",
        "Both AI & organic search",
        "Not sure yet — need an audit",
      ],
    },
    {
      id: "adBudget",
      label: "Monthly marketing budget",
      type: "options",
      options: ["Under $1,000", "$1,000 – $5,000", "$5,000 – $20,000", "$20,000+"],
    },
    {
      id: "mainProblem",
      label: "What's the biggest problem right now?",
      type: "options",
      options: [
        "Competitors show up in AI answers — we don't",
        "Traffic is dropping since AI search took over",
        "Site doesn't convert the traffic",
        "Need more volume & scale",
      ],
    },
  ],
  "amazon-growth": [
    {
      id: "stage",
      label: "Where is your Amazon store today?",
      type: "options",
      options: [
        "Not launched yet",
        "Launched, but sales are slow",
        "Selling well, want to scale",
      ],
    },
    {
      id: "marketplace",
      label: "Which marketplace(s)?",
      type: "options",
      options: ["US", "UK / EU", "Canada", "UAE", "Multiple"],
    },
    {
      id: "mainProblem",
      label: "What's the biggest problem right now?",
      type: "options",
      options: [
        "Products don't rank / no visibility",
        "Ad spend (ACoS) is too high",
        "Account health issues",
        "Need a launch strategy",
      ],
    },
  ],
  general: [
    {
      id: "goal",
      label: "What's your main goal?",
      type: "options",
      options: [
        "More leads / sales",
        "A new website or product",
        "Automate my operations",
        "Sell (more) on Amazon",
        "Not sure — I need guidance",
      ],
    },
    {
      id: "currentUrl",
      label: "Your website (if any)",
      type: "text",
      placeholder: "https://yourwebsite.com",
      optional: true,
    },
  ],
};

const commonQuestions: Field[] = [
  {
    id: "budget",
    label: "Project budget",
    type: "options",
    options: ["Under $1,000", "$1,000 – $5,000", "$5,000 – $15,000", "$15,000+", "Not sure yet"],
  },
  {
    id: "timeline",
    label: "When do you want to start?",
    type: "options",
    options: ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"],
  },
];

const countryCodes = [
  { flag: "🇵🇰", dial: "+92", name: "Pakistan" },
  { flag: "🇺🇸", dial: "+1", name: "United States / Canada" },
  { flag: "🇬🇧", dial: "+44", name: "United Kingdom" },
  { flag: "🇦🇪", dial: "+971", name: "United Arab Emirates" },
  { flag: "🇸🇦", dial: "+966", name: "Saudi Arabia" },
  { flag: "🇦🇺", dial: "+61", name: "Australia" },
  { flag: "🇩🇪", dial: "+49", name: "Germany" },
  { flag: "🇫🇷", dial: "+33", name: "France" },
  { flag: "🇳🇱", dial: "+31", name: "Netherlands" },
  { flag: "🇪🇸", dial: "+34", name: "Spain" },
  { flag: "🇮🇹", dial: "+39", name: "Italy" },
  { flag: "🇨🇭", dial: "+41", name: "Switzerland" },
  { flag: "🇸🇪", dial: "+46", name: "Sweden" },
  { flag: "🇳🇴", dial: "+47", name: "Norway" },
  { flag: "🇮🇪", dial: "+353", name: "Ireland" },
  { flag: "🇮🇳", dial: "+91", name: "India" },
  { flag: "🇸🇬", dial: "+65", name: "Singapore" },
  { flag: "🇶🇦", dial: "+974", name: "Qatar" },
  { flag: "🇰🇼", dial: "+965", name: "Kuwait" },
  { flag: "🇧🇭", dial: "+973", name: "Bahrain" },
  { flag: "🇴🇲", dial: "+968", name: "Oman" },
  { flag: "🇹🇷", dial: "+90", name: "Türkiye" },
  { flag: "🇿🇦", dial: "+27", name: "South Africa" },
  { flag: "🇳🇿", dial: "+64", name: "New Zealand" },
  { flag: "🇯🇵", dial: "+81", name: "Japan" },
  { flag: "🇨🇳", dial: "+86", name: "China" },
  { flag: "🇧🇷", dial: "+55", name: "Brazil" },
  { flag: "🇲🇽", dial: "+52", name: "Mexico" },
];

const leftPanelPoints = [
  "Expect a response from us within 24 hours",
  "We can sign an NDA before we discuss your project",
  "Access to dedicated product specialists",
];

const stepLabels = ["Service", "Your problem", "Your details"];

export function StartProjectForm() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const paramService = searchParams.get("service") ?? "";
  const initialService = allServices.find((s) => s.slug === paramService);

  // Skip the service step when arriving from a service page CTA
  const [step, setStep] = useState(initialService ? 1 : 0);
  const [categorySlug, setCategorySlug] = useState(
    initialService?.categorySlug ?? ""
  );
  const [serviceSlug, setServiceSlug] = useState(initialService?.slug ?? "");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dialCode, setDialCode] = useState("+92");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [booked, setBooked] = useState(false);
  const [sendStatus, setSendStatus] = useState<
    "idle" | "sending" | "sent" | "failed"
  >("idle");

  const selectedCategory = serviceCategories.find((c) => c.slug === categorySlug);
  const selectedService = allServices.find((s) => s.slug === serviceSlug);
  const questionKey = categorySlug === NOT_SURE ? "general" : categorySlug;

  const questions = useMemo(() => {
    if (!questionKey) return [];
    return [...(categoryQuestions[questionKey] ?? []), ...commonQuestions];
  }, [questionKey]);

  const setAnswer = (id: string, value: string) =>
    setAnswers((prev) => ({ ...prev, [id]: value }));

  const pickCategory = (slug: string) => {
    setCategorySlug(slug);
    setServiceSlug("");
    setAnswers({});
  };

  const stepValid = [
    categorySlug === NOT_SURE || Boolean(serviceSlug),
    questions
      .filter((q) => q.type === "options" && !q.optional)
      .every((q) => answers[q.id]),
    Boolean(name.trim()) && Boolean(email.trim()),
  ];

  const serviceLabel =
    categorySlug === NOT_SURE
      ? "Not sure yet — needs guidance"
      : selectedService
        ? `${selectedService.title} (${selectedService.category})`
        : "";

  const briefLines = [
    `Service: ${serviceLabel}`,
    ...questions
      .filter((q) => answers[q.id])
      .map((q) => `${q.label}: ${answers[q.id]}`),
    brief ? `Project brief: ${brief}` : "",
    `Name: ${name}`,
    `Email: ${email}`,
    phone.trim() ? `Phone: ${dialCode} ${phone.trim()}` : "",
    company ? `Company: ${company}` : "",
  ].filter(Boolean);

  const mailtoHref = `mailto:team@duoplex.pro?subject=${encodeURIComponent(
    `Project brief — ${serviceLabel || "New inquiry"}`
  )}&body=${encodeURIComponent(briefLines.join("\n"))}`;

  // Calendly emails the booking confirmation to both parties on its own;
  // we just track it to update the UI.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (
        e.origin.includes("calendly.com") &&
        e.data?.event === "calendly.event_scheduled"
      ) {
        setBooked(true);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  /** Emails the brief to the team via Resend. */
  const sendBrief = async () => {
    setSendStatus("sending");
    const attribution = captureAttribution(searchParams, pathname);
    try {
      const res = await fetch("/api/send-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceLabel,
          answers: [
            ...questions
              .filter((q) => answers[q.id])
              .map((q) => ({ label: q.label, value: answers[q.id] })),
            ...formatAttributionForEmail(attribution),
          ],
          brief,
          name,
          email,
          phone: phone.trim() ? `${dialCode} ${phone.trim()}` : "",
          company,
          leadSource: attribution.source || undefined,
          attribution,
        }),
      });
      setSendStatus(res.ok ? "sent" : "failed");
    } catch {
      setSendStatus("failed");
    }
  };

  const calendlySrc = `${CALENDLY_URL}?hide_gdpr_banner=1&name=${encodeURIComponent(
    name
  )}&email=${encodeURIComponent(email)}`;

  const pillClass = (active: boolean) =>
    cn(
      "rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-200",
      active
        ? "border-slate-900 bg-slate-900 text-white shadow-sm"
        : "border-charcoal-border bg-white text-gray-600 hover:border-gray-400 hover:text-foreground"
    );

  const inputClass =
    "w-full rounded-xl border border-charcoal-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-gray-400 outline-none transition-colors focus:border-duoplex-blue/70";

  return (
    <div className="grid overflow-hidden rounded-3xl border border-charcoal-border bg-background shadow-xl lg:grid-cols-[5fr_7fr]">
      {/* Left panel */}
      <div
        data-no-word-scrub
        className="relative overflow-hidden bg-slate-950 p-8 text-white sm:p-10 lg:p-12"
      >
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #60a5fa 0%, #2563eb 55%, transparent 75%)",
          }}
        />
        <div className="relative z-10 flex h-full flex-col">
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            <HeroHeading
              text="Have a project idea in mind? Let's get started."
              textColor="#ffffff"
            />
          </h2>

          <ul className="mt-8 space-y-4">
            {leftPanelPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-duoplex-blue/15">
                  <Check className="h-3 w-3 text-duoplex-blue" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4 text-duoplex-blue" />
              Book a call directly
            </a>
            <p className="mt-4 text-sm text-slate-400">
              Prefer email?{" "}
              <a
                href="mailto:team@duoplex.pro"
                className="font-medium text-white underline decoration-duoplex-blue decoration-2 underline-offset-4 hover:text-duoplex-blue"
              >
                team@duoplex.pro
              </a>
            </p>
          </div>

          <p className="mt-auto hidden pt-10 text-xs text-slate-500 lg:block">
            Free 30-minute strategy call · No pitch decks, no pressure
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="p-6 sm:p-10 lg:p-12">
        {submitted ? (
          <div>
            <div className="rounded-2xl border border-duoplex-blue/30 bg-blue-50 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-duoplex-blue">
                <Check className="h-4 w-4" />
                {booked
                  ? "Call booked! Calendly is emailing the confirmation to you and our team."
                  : sendStatus === "sent"
                    ? "Brief sent to our team — now pick a time for your call."
                    : sendStatus === "failed"
                      ? "We couldn't auto-send your brief — please email it with the button below, then pick a time."
                      : "Sending your brief to our team… pick a time for your call below."}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {sendStatus === "failed" && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-charcoal-border bg-white px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-charcoal-light"
                  >
                    <Mail className="h-4 w-4" />
                    Email us this brief
                  </a>
                )}
                {!booked && (
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-foreground"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Edit answers
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-charcoal-border">
              <div className="flex items-center gap-2 border-b border-charcoal-border bg-subtle px-5 py-3.5">
                <CalendarCheck className="h-4 w-4 text-duoplex-blue" />
                <p className="text-sm font-semibold text-foreground">
                  Choose a date &amp; time for your free 30-minute call
                </p>
              </div>
              <iframe
                src={calendlySrc}
                title="Schedule a call with Duoplex"
                className="h-[700px] w-full"
              />
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (stepValid[2]) {
                setSubmitted(true);
                void sendBrief();
              }
            }}
          >
            {/* Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Step {step + 1} of 3 — {stepLabels[step]}
                </p>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-foreground"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                )}
              </div>
              <div className="mt-3 flex gap-1.5">
                {stepLabels.map((label, i) => (
                  <span
                    key={label}
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-colors duration-300",
                      i <= step ? "bg-duoplex-blue" : "bg-gray-200"
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Step 1: service */}
            {step === 0 && (
              <div>
                <p className="text-base font-semibold text-foreground">
                  What do you need?
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {serviceCategories.map((category) => (
                    <button
                      key={category.slug}
                      type="button"
                      onClick={() => pickCategory(category.slug)}
                      className={pillClass(categorySlug === category.slug)}
                    >
                      {category.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => pickCategory(NOT_SURE)}
                    className={pillClass(categorySlug === NOT_SURE)}
                  >
                    Not sure yet
                  </button>
                </div>

                {selectedCategory && (
                  <div className="mt-8">
                    <p className="text-sm font-semibold text-foreground">
                      Which {selectedCategory.label.toLowerCase()} service?
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedCategory.services.map((service) => (
                        <button
                          key={service.slug}
                          type="button"
                          onClick={() => setServiceSlug(service.slug)}
                          className={pillClass(serviceSlug === service.slug)}
                        >
                          {service.title}
                        </button>
                      ))}
                    </div>
                    {selectedService && (
                      <p className="mt-3 text-sm text-gray-500">
                        {selectedService.tagline}
                      </p>
                    )}
                  </div>
                )}

                {categorySlug === NOT_SURE && (
                  <p className="mt-4 text-sm text-gray-500">
                    No problem — a couple of quick questions and we&apos;ll
                    point you in the right direction on the call.
                  </p>
                )}
              </div>
            )}

            {/* Step 2: qualifying questions */}
            {step === 1 && (
              <div className="space-y-7">
                {questions.map((field) => (
                  <div key={`${questionKey}-${field.id}`}>
                    <p className="text-sm font-semibold text-foreground">
                      {field.label}
                      {field.optional && (
                        <span className="ml-2 font-normal text-gray-400">
                          (optional)
                        </span>
                      )}
                    </p>

                    {field.type === "options" && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {field.options?.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setAnswer(field.id, option)}
                            className={pillClass(answers[field.id] === option)}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}

                    {field.type === "text" && (
                      <input
                        type="text"
                        value={answers[field.id] ?? ""}
                        onChange={(e) => setAnswer(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        className={cn("mt-3", inputClass)}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Step 3: details */}
            {step === 2 && (
              <div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sp-name"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Name
                    </label>
                    <input
                      id="sp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sp-email"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Email
                    </label>
                    <input
                      id="sp-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sp-phone"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Phone number{" "}
                      <span className="font-normal text-gray-400">(optional)</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        aria-label="Country code"
                        value={dialCode}
                        onChange={(e) => setDialCode(e.target.value)}
                        className="w-[7.5rem] shrink-0 cursor-pointer rounded-xl border border-charcoal-border bg-white px-2.5 py-3 text-sm text-foreground outline-none transition-colors focus:border-duoplex-blue/70"
                      >
                        {countryCodes.map((c) => (
                          <option key={c.dial + c.name} value={c.dial}>
                            {c.flag} {c.dial}
                          </option>
                        ))}
                      </select>
                      <input
                        id="sp-phone"
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/[^\d\s-]/g, ""))
                        }
                        placeholder="300 1234567"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="sp-company"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Company{" "}
                      <span className="font-normal text-gray-400">(optional)</span>
                    </label>
                    <input
                      id="sp-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company name"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="sp-brief"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Project brief{" "}
                      <span className="font-normal text-gray-400">(optional)</span>
                    </label>
                    <textarea
                      id="sp-brief"
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="What are you building or fixing? What does success look like?"
                      rows={4}
                      className={cn(inputClass, "resize-y")}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Nav buttons */}
            <div className="mt-9">
              {step < 2 ? (
                <button
                  type="button"
                  disabled={!stepValid[step]}
                  onClick={() => setStep(step + 1)}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all sm:w-auto",
                    stepValid[step]
                      ? "bg-duoplex-blue text-white shadow-md shadow-blue-500/20 hover:opacity-90 active:scale-[0.99]"
                      : "cursor-not-allowed bg-gray-200 text-gray-400"
                  )}
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!stepValid[2]}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all sm:w-auto",
                    stepValid[2]
                      ? "bg-duoplex-blue text-white shadow-md shadow-blue-500/20 hover:opacity-90 active:scale-[0.99]"
                      : "cursor-not-allowed bg-gray-200 text-gray-400"
                  )}
                >
                  Continue to book your call
                  <CalendarCheck className="h-4 w-4" />
                </button>
              )}
              {!stepValid[step] && (
                <p className="mt-3 text-xs text-gray-500">
                  {step === 0
                    ? "Pick a service to continue."
                    : step === 1
                      ? "Answer the questions above to continue."
                      : "Add your name and email to continue."}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
