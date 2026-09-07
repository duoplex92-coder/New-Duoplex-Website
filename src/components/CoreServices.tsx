"use client";

import { useState } from "react";
import {
  Code2,
  Cpu,
  Globe,
  Palette,
  PenTool,
  PhoneCall,
  Layout,
  ScanSearch,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HeroHeading } from "@/components/ui/hero-heading";

interface ServiceBlock {
  title: string;
  icon: LucideIcon;
  capabilities: string[];
  painEliminated: string;
}

interface Category {
  id: string;
  toggleLabel: string;
  title: string;
  accent: "duoplex-blue" | "duoplex-green" | "purple-400";
  services: ServiceBlock[];
}

const categories: Category[] = [
  {
    id: "design",
    toggleLabel: "Design & Branding",
    title: "Website Design, Branding & User Experience",
    accent: "duoplex-blue",
    services: [
      {
        title: "Website Design & Development",
        icon: Layout,
        capabilities: [
          "Custom business websites and landing pages designed to convert visitors into customers.",
          "Mobile-first, responsive design that looks sharp on every device and screen size.",
          "Fast, SEO-ready builds that rank on Google and load in under two seconds.",
        ],
        painEliminated:
          "Replaces outdated, slow websites that lose customer trust — with a modern online presence that works as your best salesperson, 24/7.",
      },
      {
        title: "UI/UX & Product Design",
        icon: Palette,
        capabilities: [
          "User experience design for web apps, dashboards, and SaaS products.",
          "Wireframes, prototypes, and design systems built in Figma for easy handoff.",
          "Conversion-focused interfaces backed by user research and testing.",
        ],
        painEliminated:
          "Ends confusing user journeys and high drop-off rates — your product becomes intuitive from the first click, so users stay and convert.",
      },
      {
        title: "Branding & Content Design",
        icon: PenTool,
        capabilities: [
          "Brand identity, messaging, and visual style that set you apart from competitors.",
          "Website copy and content written around what your customers actually search for.",
          "Motion graphics and animations that make your brand feel premium.",
        ],
        painEliminated:
          "Eliminates generic, forgettable branding — your business gets a distinct voice and look that customers recognize and remember.",
      },
    ],
  },
  {
    id: "technology",
    toggleLabel: "AI & Automation",
    title: "AI Voice Agents, Automation & Development",
    accent: "duoplex-green",
    services: [
      {
        title: "AI Voice Agents & Receptionists",
        icon: PhoneCall,
        capabilities: [
          "AI receptionists that answer every call 24/7 in a natural human voice — no hold music, no voicemail.",
          "Appointment booking straight into your calendar, with every caller qualified and logged to your CRM.",
          "Trained on your services, pricing, and policies, with instant human handoff for complex calls.",
        ],
        painEliminated:
          "Ends missed calls and lost jobs — the average small business loses six figures a year to unanswered phones. Your line is now answered every time, even at 2 a.m.",
      },
      {
        title: "AI Workflow & Business Automation",
        icon: Cpu,
        capabilities: [
          "Fixed-scope automations built on n8n and Make — lead qualification, review requests, and back-office work.",
          "Workflow automation connecting your CRM, email, WhatsApp, and internal tools.",
          "Custom AI agents trained on your business data to qualify leads and cut busywork.",
        ],
        painEliminated:
          "Stops leads going cold and staff drowning in repetitive admin — automation responds in seconds and frees your team for real work.",
      },
      {
        title: "Web & Mobile App Development",
        icon: Smartphone,
        capabilities: [
          "Custom web application and software development on modern, scalable stacks.",
          "Mobile-friendly progressive web apps and cross-platform experiences.",
          "API development and third-party integrations that connect your entire toolset.",
        ],
        painEliminated:
          "Removes the limits of off-the-shelf software — you get technology built around your exact business processes, not the other way around.",
      },
    ],
  },
  {
    id: "growth",
    toggleLabel: "AI Search & E-Commerce",
    title: "AI Search Visibility, E-Commerce & Amazon Growth",
    accent: "purple-400",
    services: [
      {
        title: "AI Search Optimization (AEO)",
        icon: ScanSearch,
        capabilities: [
          "Get your brand cited by ChatGPT, Perplexity, Gemini, and Google AI Overviews — where buyers now research.",
          "30-day AI Visibility Audit showing exactly which questions you win and lose against competitors.",
          "Schema, entity, and authority optimization, plus funnel work that turns AI visibility into sales.",
        ],
        painEliminated:
          "Ends being invisible where buying decisions now start — when customers ask AI who to hire, your brand is the answer, not your competitor.",
      },
      {
        title: "E-Commerce Solutions",
        icon: ShoppingCart,
        capabilities: [
          "Online store design and development with seamless, friction-free checkout.",
          "International payments, multi-currency support, and cross-border selling.",
          "High-performance storefronts that handle sales events without crashing.",
        ],
        painEliminated:
          "Removes cart abandonment, payment failures, and platform limits — your store sells globally and stays fast even at peak traffic.",
      },
      {
        title: "Amazon Marketplace Services",
        icon: Store,
        capabilities: [
          "Complete Amazon account management — from setup and listings to daily operations.",
          "Amazon SEO and A+ Content that push your products up the search results.",
          "Amazon PPC advertising tuned weekly for profitable, scalable sales.",
        ],
        painEliminated:
          "Takes the full-time job of running Amazon off your plate — your products rank, ads stay profitable, and your account stays healthy.",
      },
    ],
  },
];

const accentStyles: Record<
  Category["accent"],
  {
    text: string;
    border: string;
    bg: string;
    glow: string;
    cardHover: string;
  }
> = {
  "duoplex-blue": {
    text: "text-duoplex-blue",
    border: "border-duoplex-blue/40",
    bg: "bg-duoplex-blue",
    glow: "shadow-sm",
    cardHover: "hover:border-duoplex-blue/40",
  },
  "duoplex-green": {
    text: "text-duoplex-green",
    border: "border-duoplex-green/40",
    bg: "bg-duoplex-green",
    glow: "shadow-sm",
    cardHover: "hover:border-duoplex-green/40",
  },
  "purple-400": {
    text: "text-purple-500",
    border: "border-purple-500/40",
    bg: "bg-purple-500",
    glow: "shadow-sm",
    cardHover: "hover:border-purple-500/40",
  },
};

const categoryIcons: LucideIcon[] = [Palette, Code2, TrendingUp];

export function CoreServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = categories[activeIndex];
  const styles = accentStyles[active.accent];
  const CategoryIcon = categoryIcons[activeIndex];

  return (
    <section id="core-services" className="relative py-24" data-no-word-scrub>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-4 text-duoplex-blue">
            <Globe className="w-5 h-5" />
            <span className="text-xs font-medium uppercase tracking-widest">
              360&deg; Digital Solutions
            </span>
          </div>
          <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl">
            <HeroHeading text="Every digital service your business needs. One partner." />
          </h2>
          <p className="text-gray-600 leading-relaxed">
            From website design and development to AI automation, digital
            marketing, and e-commerce — we cover the complete digital journey
            so you never have to coordinate multiple vendors again.
          </p>
        </div>

        {/* 3-Position Toggle Switch */}
        <div className="mb-14">
          <div
            role="tablist"
            aria-label="Service categories"
            className="relative mx-auto max-w-4xl rounded-xl border border-charcoal-border bg-charcoal p-1.5"
          >
            <div
              className={`absolute top-1.5 bottom-1.5 rounded-lg ${styles.bg} transition-all duration-300 ease-out opacity-15`}
              style={{
                width: `calc((100% - 12px) / 3)`,
                left: `calc(6px + ${activeIndex} * ((100% - 12px) / 3))`,
              }}
            />
            <div
              className={`absolute top-1.5 bottom-1.5 rounded-lg border ${styles.border} bg-charcoal-light transition-all duration-300 ease-out ${styles.glow}`}
              style={{
                width: `calc((100% - 12px) / 3)`,
                left: `calc(6px + ${activeIndex} * ((100% - 12px) / 3))`,
              }}
            />

            <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-1">
              {categories.map((category, index) => {
                const isActive = activeIndex === index;
                const Icon = categoryIcons[index];

                return (
                  <button
                    key={category.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`relative z-10 flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-300 ${
                      isActive ? "text-foreground" : "text-gray-500 hover:text-foreground"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 hidden sm:block ${
                        isActive
                          ? accentStyles[category.accent].text
                          : "text-gray-400"
                      }`}
                    />
                    <span className="text-center leading-snug">
                      {category.toggleLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Title */}
        <div
          className="flex items-center gap-3 mb-10 animate-fade-in-up"
          key={`header-${activeIndex}`}
        >
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-lg border ${styles.border} bg-charcoal-light`}
          >
            <CategoryIcon className={`w-5 h-5 ${styles.text}`} />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
            {active.title}
          </h3>
        </div>

        {/* Service Blocks */}
        <div
          className="grid gap-6 lg:grid-cols-3 animate-fade-in-up"
          key={`services-${activeIndex}`}
        >
          {active.services.map((service, serviceIndex) => {
            const ServiceIcon = service.icon;

            return (
              <article
                key={service.title}
                className={`group relative flex flex-col rounded-xl border border-charcoal-border bg-background p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${styles.cardHover}`}
              >
                <div
                  className={`absolute top-0 left-7 right-7 h-px ${styles.bg} opacity-0 group-hover:opacity-40 transition-opacity duration-300`}
                />

                <div className="flex items-start gap-3 mb-5">
                  <div
                    className={`flex items-center justify-center w-9 h-9 rounded-lg border border-charcoal-border bg-charcoal-light shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                  >
                    <ServiceIcon className={`w-4 h-4 ${styles.text}`} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      Service {activeIndex + 1}.{serviceIndex + 1}
                    </span>
                    <h4 className="text-base font-bold leading-snug mt-0.5">
                      {service.title}
                    </h4>
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-3">
                    What&apos;s included
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-2.5 text-sm text-gray-600 leading-relaxed"
                      >
                        <span
                          className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${styles.bg}`}
                        />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`rounded-lg border border-charcoal-border bg-subtle p-4 mt-auto`}
                >
                  <div className="flex items-start gap-2">
                    <Sparkles className={`w-4 h-4 shrink-0 mt-0.5 ${styles.text}`} />
                    <div>
                      <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1.5">
                        What it solves for you
                      </p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {service.painEliminated}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
