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
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { serviceCategories } from "@/data/services";
import {
  captureAttribution,
  formatAttributionForEmail,
} from "@/lib/attribution";
import { cn } from "@/lib/utils";

const CALENDLY_URL = "https://calendly.com/duoplex92/30min";

const goals = [
  "More leads / sales",
  "A new website or product",
  "Automate my operations",
  "Sell (more) on Amazon",
  "Not sure — I need guidance",
];

const budgets = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not sure yet",
];

const timelines = [
  "As soon as possible",
  "Within a month",
  "In 1–3 months",
  "Just exploring",
];

const countryCodes = [
  { flag: "🇵🇰", dial: "+92", name: "Pakistan" },
  { flag: "🇺🇸", dial: "+1", name: "United States / Canada" },
  { flag: "🇬🇧", dial: "+44", name: "United Kingdom" },
  { flag: "🇦🇪", dial: "+971", name: "United Arab Emirates" },
  { flag: "🇸🇦", dial: "+966", name: "Saudi Arabia" },
  { flag: "🇦🇺", dial: "+61", name: "Australia" },
  { flag: "🇩🇪", dial: "+49", name: "Germany" },
  { flag: "🇮🇳", dial: "+91", name: "India" },
  { flag: "🇸🇬", dial: "+65", name: "Singapore" },
];

const pillClass = (active: boolean) =>
  cn(
    "rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-200",
    active
      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
      : "border-charcoal-border bg-white text-gray-600 hover:border-gray-400 hover:text-foreground"
  );

const inputClass =
  "w-full rounded-xl border border-charcoal-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-gray-400 outline-none transition-colors focus:border-duoplex-blue/70";

export function LinkedInLeadForm() {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [step, setStep] = useState(0);
  const [categorySlug, setCategorySlug] = useState("");
  const [goal, setGoal] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [website, setWebsite] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dialCode, setDialCode] = useState("+92");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [booked, setBooked] = useState(false);
  const [sendStatus, setSendStatus] = useState<
    "idle" | "sending" | "sent" | "failed"
  >("idle");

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

  const selectedCategory = serviceCategories.find((c) => c.slug === categorySlug);

  const stepValid = [
    Boolean(categorySlug && goal && budget && timeline),
    Boolean(name.trim() && email.trim() && phone.trim()),
  ];

  const serviceLabel = selectedCategory
    ? `${selectedCategory.label} (LinkedIn lead)`
    : "LinkedIn inquiry";

  const answers = useMemo(
    () =>
      [
        { label: "Service area", value: selectedCategory?.label ?? "" },
        { label: "Main goal", value: goal },
        { label: "Project budget", value: budget },
        { label: "Timeline", value: timeline },
        website.trim() ? { label: "Website", value: website.trim() } : null,
      ].filter(Boolean) as { label: string; value: string }[],
    [selectedCategory, goal, budget, timeline, website]
  );

  const mailtoHref = `mailto:team@duoplex.pro?subject=${encodeURIComponent(
    `LinkedIn lead — ${serviceLabel}`
  )}&body=${encodeURIComponent(
    [
      ...answers.map((a) => `${a.label}: ${a.value}`),
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${dialCode} ${phone.trim()}`,
      company ? `Company: ${company}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  const sendBrief = async () => {
    setSendStatus("sending");
    const attribution = captureAttribution(searchParams, pathname);
    const payloadAnswers = [
      ...answers,
      ...formatAttributionForEmail(attribution),
    ];
    try {
      const res = await fetch("/api/send-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceLabel,
          answers: payloadAnswers,
          brief: "",
          name,
          email,
          phone: `${dialCode} ${phone.trim()}`,
          company,
          leadSource: "linkedin",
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

  return (
    <div
      id="linkedin-form"
      className="overflow-hidden rounded-3xl border border-charcoal-border bg-background shadow-xl"
    >
      <div className="border-b border-charcoal-border bg-[#0A66C2]/5 px-6 py-4 sm:px-8">
        <div className="flex items-center gap-2 text-[#0A66C2]">
          <LinkedInIcon className="h-5 w-5" />
          <p className="text-sm font-semibold">
            Free 30-minute growth strategy call
          </p>
        </div>
        <p className="mt-1 text-sm text-gray-600">
          Two minutes to qualify · Pick a time right after · No pitch deck
        </p>
      </div>

      <div className="p-6 sm:p-8 lg:p-10">
        {submitted ? (
          <div>
            <div className="rounded-2xl border border-duoplex-blue/30 bg-blue-50 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-duoplex-blue">
                <Check className="h-4 w-4" />
                {booked
                  ? "Call booked! Check your email for the Calendly confirmation."
                  : sendStatus === "sent"
                    ? "You're in — pick a time below and we'll prep for your call."
                    : sendStatus === "failed"
                      ? "We couldn't auto-send your details — email us, then book below."
                      : "Sending your details to our team…"}
              </p>
              {sendStatus === "failed" && (
                <a
                  href={mailtoHref}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-charcoal-border bg-white px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-charcoal-light"
                >
                  <Mail className="h-4 w-4" />
                  Email us your details
                </a>
              )}
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-charcoal-border">
              <div className="flex items-center gap-2 border-b border-charcoal-border bg-subtle px-5 py-3.5">
                <CalendarCheck className="h-4 w-4 text-duoplex-blue" />
                <p className="text-sm font-semibold text-foreground">
                  Book your free strategy call
                </p>
              </div>
              <iframe
                src={calendlySrc}
                title="Schedule a call with Duoplex"
                className="h-[680px] w-full border-0"
              />
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (stepValid[1]) {
                setSubmitted(true);
                void sendBrief();
              }
            }}
          >
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Step {step + 1} of 2 — {step === 0 ? "Your goals" : "Your details"}
                </p>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-foreground"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                )}
              </div>
              <div className="mt-3 flex gap-1.5">
                {[0, 1].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-colors duration-300",
                      i <= step ? "bg-duoplex-blue" : "bg-gray-200"
                    )}
                  />
                ))}
              </div>
            </div>

            {step === 0 && (
              <div className="space-y-7">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    What do you need help with?
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {serviceCategories.map((category) => (
                      <button
                        key={category.slug}
                        type="button"
                        onClick={() => setCategorySlug(category.slug)}
                        className={pillClass(categorySlug === category.slug)}
                      >
                        {category.label}
                      </button>
                    ))}
                  </div>
                  {selectedCategory && (
                    <p className="mt-3 text-sm text-gray-500">
                      {selectedCategory.intro}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">
                    What&apos;s your main goal?
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {goals.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setGoal(option)}
                        className={pillClass(goal === option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Project budget
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {budgets.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setBudget(option)}
                        className={pillClass(budget === option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">
                    When do you want to start?
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {timelines.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setTimeline(option)}
                        className={pillClass(timeline === option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="li-website"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Your website{" "}
                    <span className="font-normal text-gray-400">(optional)</span>
                  </label>
                  <input
                    id="li-website"
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yourwebsite.com"
                    className={inputClass}
                  />
                </div>

                <button
                  type="button"
                  disabled={!stepValid[0]}
                  onClick={() => setStep(1)}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all sm:w-auto",
                    stepValid[0]
                      ? "bg-duoplex-blue text-white shadow-md shadow-blue-500/20 hover:opacity-90"
                      : "cursor-not-allowed bg-gray-200 text-gray-400"
                  )}
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="li-name"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Full name
                    </label>
                    <input
                      id="li-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="li-email"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Work email
                    </label>
                    <input
                      id="li-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="li-phone"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Phone / WhatsApp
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
                        id="li-phone"
                        type="tel"
                        required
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
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="li-company"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Company{" "}
                      <span className="font-normal text-gray-400">(optional)</span>
                    </label>
                    <input
                      id="li-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company name"
                      className={inputClass}
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-500">
                  We respond within 1 hour on business days. Your info is only
                  used to prepare for your call.
                </p>

                <button
                  type="submit"
                  disabled={!stepValid[1]}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all sm:w-auto",
                    stepValid[1]
                      ? "bg-duoplex-blue text-white shadow-md shadow-blue-500/20 hover:opacity-90"
                      : "cursor-not-allowed bg-gray-200 text-gray-400"
                  )}
                >
                  Continue to book your call
                  <CalendarCheck className="h-4 w-4" />
                </button>
              </div>
            )}
          </form>
        )}

        {!submitted && (
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-charcoal-border pt-6 text-sm text-gray-500">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-duoplex-blue"
            >
              <PhoneCall className="h-4 w-4" />
              Skip form — book directly
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
