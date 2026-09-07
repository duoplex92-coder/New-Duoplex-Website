"use client";

import { useEffect, useState } from "react";
import { Award, Clock, Layers, TrendingUp } from "lucide-react";

const metrics = [
  {
    icon: Clock,
    value: "10+",
    label: "Years Building Digital",
    suffix: "Years",
  },
  {
    icon: Layers,
    value: "16",
    label: "Services In-House",
    suffix: "Services",
  },
  {
    icon: TrendingUp,
    value: "84%",
    label: "Manual Work Automated",
    suffix: "Reduction",
  },
  {
    icon: Award,
    value: "23+ hrs",
    label: "Saved Weekly Per Client",
    suffix: "Hours",
  },
];

const badges = [
  "Website Design & Build",
  "AI Voice Agents",
  "Workflow Automation",
  "AI Search (AEO)",
  "Amazon PPC & Listings",
  "CRM Integration",
];

export function ProofMatrix() {
  const [activeMetric, setActiveMetric] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % metrics.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 border-y border-charcoal-border bg-subtle">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
            <span className="text-foreground font-semibold">
              The numbers behind the work:
            </span>{" "}
            10+ years building digital products, 16 services delivered in-house,
            and automations that cut one client&apos;s weekly manual work from
            28 hours down to 4.5.
          </p>
        </div>

        {/* Rotating Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 animate-blur-grid">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const isActive = activeMetric === index;

            return (
              <div
                key={metric.label}
                className={`rounded-xl border p-5 text-center transition-all duration-500 ${
                  isActive
                    ? "border-duoplex-green/40 bg-duoplex-green/5 shadow-sm scale-[1.02]"
                    : "border-charcoal-border bg-background"
                }`}
              >
                <Icon
                  className={`w-5 h-5 mx-auto mb-2 transition-colors duration-500 ${
                    isActive ? "text-duoplex-green" : "text-gray-400"
                  }`}
                />
                <p
                  className={`text-2xl font-bold transition-colors duration-500 ${
                    isActive ? "text-duoplex-green" : "text-foreground"
                  }`}
                >
                  {metric.value}
                </p>
                <p className="text-[10px] font-medium text-gray-500 uppercase mt-1 tracking-wider">
                  {metric.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Sector Badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map((badge) => (
            <span
              key={badge}
              className="px-4 py-1.5 rounded-full border border-charcoal-border bg-background text-xs font-medium text-gray-600 hover:border-duoplex-blue/40 hover:text-duoplex-blue transition-colors duration-300"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
