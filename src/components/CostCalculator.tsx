"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

const AD_SPEND_OPTIONS = [
  { label: "$1,000", value: 1000 },
  { label: "$5,000", value: 5000 },
  { label: "$10,000", value: 10000 },
  { label: "$25,000", value: 25000 },
  { label: "$50,000+", value: 50000 },
];

const LOAD_TIME_OPTIONS = [
  { label: "1s", value: 1, multiplier: 0.05 },
  { label: "3s", value: 3, multiplier: 0.18 },
  { label: "5s", value: 5, multiplier: 0.32 },
  { label: "7s+", value: 7, multiplier: 0.48 },
];

const FOLLOWUP_OPTIONS = [
  { label: "Instant", value: 0, multiplier: 0.04 },
  { label: "15 Mins", value: 15, multiplier: 0.14 },
  { label: "1 Hour", value: 60, multiplier: 0.28 },
  { label: "24 Hours", value: 1440, multiplier: 0.52 },
];

function calculateLeak(
  adSpend: number,
  loadMultiplier: number,
  followUpMultiplier: number
): number {
  const combinedFriction = (loadMultiplier + followUpMultiplier) / 2;
  return Math.round(adSpend * combinedFriction);
}

export function CostCalculator() {
  const [adSpendIdx, setAdSpendIdx] = useState(2);
  const [loadIdx, setLoadIdx] = useState(2);
  const [followUpIdx, setFollowUpIdx] = useState(2);

  const leak = useMemo(
    () =>
      calculateLeak(
        AD_SPEND_OPTIONS[adSpendIdx].value,
        LOAD_TIME_OPTIONS[loadIdx].multiplier,
        FOLLOWUP_OPTIONS[followUpIdx].multiplier
      ),
    [adSpendIdx, loadIdx, followUpIdx]
  );

  return (
    <section id="calculator" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(33,244,143,0.04)_0%,_transparent_60%)]" />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 text-duoplex-green">
            <Calculator className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-widest">
              Interactive Tool
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Calculate Your Hidden Conversion Loss
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Use the sliders below to see how minor technical bottlenecks are
            actively draining your monthly advertising budget.
          </p>
        </div>

        <div className="rounded-xl border border-charcoal-border bg-charcoal/60 backdrop-blur-sm p-8 space-y-10">
          <SliderControl
            label="Current Monthly Ad Spend"
            options={AD_SPEND_OPTIONS.map((o) => o.label)}
            value={adSpendIdx}
            onChange={setAdSpendIdx}
            max={AD_SPEND_OPTIONS.length - 1}
          />

          <SliderControl
            label="Estimated Mobile Page Load Time"
            options={LOAD_TIME_OPTIONS.map((o) => o.label)}
            value={loadIdx}
            onChange={setLoadIdx}
            max={LOAD_TIME_OPTIONS.length - 1}
          />

          <SliderControl
            label="Average Lead Follow-up Delay"
            options={FOLLOWUP_OPTIONS.map((o) => o.label)}
            value={followUpIdx}
            onChange={setFollowUpIdx}
            max={FOLLOWUP_OPTIONS.length - 1}
          />

          <div className="rounded-lg border-2 border-duoplex-green/30 bg-duoplex-green/5 p-6 text-center transition-all duration-300">
            <p className="text-sm text-gray-400 mb-2">
              Your Estimated Monthly Revenue Leak
            </p>
            <p className="text-4xl sm:text-5xl font-bold font-mono text-duoplex-green tabular-nums transition-all duration-300">
              ${leak.toLocaleString()}
            </p>
            <p className="text-sm text-gray-400 mt-3">
              due to infrastructure friction.{" "}
              <span className="text-gray-300">
                Let&apos;s fix this framework.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SliderControl({
  label,
  options,
  value,
  onChange,
  max,
}: {
  label: string;
  options: string[];
  value: number;
  onChange: (v: number) => void;
  max: number;
}) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-4">
        <label className="text-sm font-medium text-gray-300">{label}</label>
        <span className="text-sm font-mono text-duoplex-green font-semibold">
          {options[value]}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider-thumb w-full h-1.5 rounded-full appearance-none cursor-pointer bg-charcoal-border accent-duoplex-green"
        style={{
          background: `linear-gradient(to right, var(--duoplex-green) 0%, var(--duoplex-green) ${(value / max) * 100}%, var(--charcoal-border) ${(value / max) * 100}%, var(--charcoal-border) 100%)`,
        }}
      />
      <div className="flex justify-between mt-2">
        {options.map((opt, i) => (
          <span
            key={opt}
            className={`text-[10px] font-mono ${
              i === value ? "text-duoplex-green" : "text-gray-600"
            }`}
          >
            {opt}
          </span>
        ))}
      </div>
    </div>
  );
}
