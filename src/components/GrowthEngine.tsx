"use client";

import { useState } from "react";
import {
  Bot,
  CheckCircle2,
  Layers,
  Megaphone,
  Monitor,
  Server,
  Target,
} from "lucide-react";

const tabs = [
  {
    id: "conversion",
    label: "Conversion Engineering",
    subtitle: "UI/UX & Frontend",
    icon: Monitor,
    color: "duoplex-blue",
    copy: "We completely overhaul your user experience around verified conversion psychology. No generic layouts. We design customized interfaces optimized for lightning-fast mobile execution.",
    target:
      "Slashing page load speeds down to <1.5 seconds and lifting landing page conversion by up to 2.5x.",
    bullets: [
      "Bespoke high-fidelity Figma engineering protocols.",
      "Next.js and Shadcn development pipelines for zero server lag.",
      "Advanced browser micro-interactions keeping users locked to the screen.",
    ],
    visual: {
      metric1: { label: "Load Time", value: "0.9s", trend: "-68%" },
      metric2: { label: "Conversion", value: "2.4x", trend: "+140%" },
      metric3: { label: "Bounce Rate", value: "-42%", trend: "improved" },
    },
  },
  {
    id: "automation",
    label: "Operational Automation",
    subtitle: "Backend & Cloud",
    icon: Server,
    color: "duoplex-green",
    copy: "We eliminate manual admin tasks. We build intelligent, cloud-based backend frameworks that automatically capture, track, sequence, and alert your team to live buyer intent in real time.",
    target:
      "Reducing client lead response time down to 60 seconds completely hands-free.",
    bullets: [
      "Instant multi-channel webhook distribution (WhatsApp, SMS, CRM).",
      "High-availability Ubuntu Server system configuration.",
      "Autonomous AI agent systems handling late-night client filtering.",
    ],
    visual: {
      metric1: { label: "Response Time", value: "47s", trend: "-96%" },
      metric2: { label: "Manual Tasks", value: "4.5h", trend: "-84%" },
      metric3: { label: "Uptime", value: "99.9%", trend: "stable" },
    },
  },
  {
    id: "growth",
    label: "Growth Amplification",
    subtitle: "Meta & Performance Paid Traffic",
    icon: Megaphone,
    color: "purple-400",
    copy: "Traffic without optimization is just a donation to ad networks. We funnel targeted buyers through specialized ad accounts built explicitly around clean data tracking and real cash return on investment.",
    target:
      "Lowering customer acquisition costs (CAC) while building scalable, profitable ad spend models.",
    bullets: [
      "Complete Meta Business Manager data pixel architecture rebuilds.",
      "High-impact motion graphic creative assets built on psychological hooks.",
      "Granular funnel splitting isolating cold targets from hot remarketing assets.",
    ],
    visual: {
      metric1: { label: "CAC", value: "-34%", trend: "reduced" },
      metric2: { label: "ROAS", value: "4.8x", trend: "+120%" },
      metric3: { label: "Pixel Health", value: "98%", trend: "verified" },
    },
  },
];

const colorMap: Record<string, string> = {
  "duoplex-blue": "text-duoplex-blue border-duoplex-blue bg-duoplex-blue",
  "duoplex-green": "text-duoplex-green border-duoplex-green bg-duoplex-green",
  "purple-400": "text-purple-400 border-purple-400 bg-purple-400",
};

export function GrowthEngine() {
  const [activeTab, setActiveTab] = useState(0);
  const active = tabs[activeTab];
  const ActiveIcon = active.icon;

  return (
    <section id="growth-engine" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,128,239,0.06)_0%,_transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 text-duoplex-blue">
            <Layers className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-widest">
              The DUOPLEX Growth Engine
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Our Unified Execution Architecture
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-col sm:flex-row gap-2 mb-10">
          {tabs.map((tab, index) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === index;
            const textColor = colorMap[tab.color].split(" ")[0];

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(index)}
                className={`flex-1 flex items-center gap-3 px-5 py-4 rounded-lg border transition-all duration-300 text-left ${
                  isActive
                    ? `border-${tab.color}/50 bg-charcoal-light`
                    : "border-charcoal-border bg-charcoal/40 hover:border-charcoal-border hover:bg-charcoal/60"
                }`}
              >
                <TabIcon
                  className={`w-5 h-5 shrink-0 ${isActive ? textColor : "text-gray-500"}`}
                />
                <div>
                  <p
                    className={`text-sm font-semibold ${isActive ? "text-white" : "text-gray-400"}`}
                  >
                    {tab.label}
                  </p>
                  <p className="text-[10px] font-mono text-gray-500 uppercase">
                    {tab.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6 animate-fade-in-up" key={activeTab}>
            <p className="text-gray-300 leading-relaxed text-lg">{active.copy}</p>

            <div className="rounded-lg border border-charcoal-border bg-charcoal/60 p-5">
              <div className="flex items-start gap-3">
                <Target
                  className={`w-5 h-5 shrink-0 mt-0.5 ${colorMap[active.color].split(" ")[0]}`}
                />
                <div>
                  <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-1">
                    Target Result
                  </p>
                  <p className="text-sm text-gray-200 leading-relaxed">
                    {active.target}
                  </p>
                </div>
              </div>
            </div>

            <ul className="space-y-3">
              {active.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${colorMap[active.color].split(" ")[0]}`}
                  />
                  <span className="text-sm text-gray-400">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual Panel */}
          <div
            className="rounded-xl border border-charcoal-border bg-charcoal/80 overflow-hidden animate-fade-in-up"
            key={`visual-${activeTab}`}
          >
            <div className="px-5 py-3 border-b border-charcoal-border bg-charcoal-light/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ActiveIcon
                  className={`w-4 h-4 ${colorMap[active.color].split(" ")[0]}`}
                />
                <span className="text-xs font-mono text-gray-400">
                  {active.label} — Live Metrics
                </span>
              </div>
              <span className="text-[10px] font-mono text-duoplex-green flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-duoplex-green animate-pulse" />
                ACTIVE
              </span>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-3 gap-4">
                {Object.values(active.visual).map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-charcoal-border bg-background/40 p-4 text-center"
                  >
                    <p className="text-[10px] font-mono text-gray-500 uppercase mb-1">
                      {metric.label}
                    </p>
                    <p
                      className={`text-2xl font-bold font-mono ${colorMap[active.color].split(" ")[0]}`}
                    >
                      {metric.value}
                    </p>
                    <p className="text-[10px] font-mono text-gray-600 mt-1">
                      {metric.trend}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-charcoal-border bg-background/30 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Bot className="w-4 h-4 text-gray-500" />
                  <span className="text-[10px] font-mono text-gray-500 uppercase">
                    System Architecture Preview
                  </span>
                </div>
                <div className="space-y-2 font-mono text-xs">
                  {activeTab === 0 && (
                    <>
                      <ArchLine label="Figma" status="synced" />
                      <ArchLine label="Next.js Edge" status="deployed" />
                      <ArchLine label="CDN Cache" status="hit 99.2%" />
                    </>
                  )}
                  {activeTab === 1 && (
                    <>
                      <ArchLine label="Webhook Router" status="active" />
                      <ArchLine label="CRM Sync" status="real-time" />
                      <ArchLine label="AI Agent" status="filtering" />
                    </>
                  )}
                  {activeTab === 2 && (
                    <>
                      <ArchLine label="Meta Pixel" status="verified" />
                      <ArchLine label="Funnel Split" status="3 segments" />
                      <ArchLine label="Creative A/B" status="running" />
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArchLine({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 px-2 rounded bg-charcoal/50">
      <span className="text-gray-400">{label}</span>
      <span className="text-duoplex-green">{status}</span>
    </div>
  );
}
