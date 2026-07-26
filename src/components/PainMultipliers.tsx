"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

const cards = [
  {
    number: "01",
    title: "The Marketing Value Leak",
    headline: "You pay for clicks, not paying customers.",
    body: "You pay premium ad costs for premium clicks, but your digital landing page doesn't know how to convert them. Slow page response, cluttered mobile navigation, and generic layouts scare potential buyers away before they check out. You don't have a traffic problem; you have an infrastructure problem.",
    link: "View UI/UX Solutions",
    accent: "bg-duoplex-blue",
    accentText: "text-duoplex-blue",
    hoverBorder: "hover:border-duoplex-blue/50",
  },
  {
    number: "02",
    title: "The Lost Lead Epidemic",
    headline: "Customer interest fades within 5 minutes.",
    body: "If your marketing pipeline relies on human employees manually pulling leads from ad accounts, copying them to spreadsheets, and calling hours later, you are throwing away hot revenue. Automations must instantly connect interest to your business response.",
    link: "View Automation Solutions",
    accent: "bg-duoplex-green",
    accentText: "text-duoplex-green",
    hoverBorder: "hover:border-duoplex-green/50",
  },
  {
    number: "03",
    title: "The Template Trap",
    headline: "Looking cheap destroys premium pricing.",
    body: "Using stock templates makes your corporate application look identical to thousands of cut-rate competitors. It ruins trust instantly, destroys your authority, and makes it impossible to command premium pricing. Your digital presence must match your real-world capability.",
    link: "View Immersive 3D Solutions",
    accent: "bg-purple-500",
    accentText: "text-purple-400",
    hoverBorder: "hover:border-purple-500/50",
  },
];

export function PainMultipliers() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="pain-multipliers" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Where is Your Growth Strategy Breaking Down?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={card.number}
              className={`group relative rounded-xl border border-charcoal-border bg-charcoal p-8 transition-all duration-500 cursor-pointer overflow-hidden ${card.hoverBorder}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${card.accent} ${
                  hoveredIndex === index ? "opacity-10" : "opacity-0"
                }`}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className={`text-xs font-mono font-bold ${card.accentText}`}
                  >
                    {card.number}
                  </span>
                  <span className="text-xs text-gray-500">/</span>
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">
                    {card.title}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-4 leading-snug">
                  {card.headline}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  {card.body}
                </p>

                <button
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-300 ${card.accentText} group-hover:gap-3`}
                >
                  {card.link}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
