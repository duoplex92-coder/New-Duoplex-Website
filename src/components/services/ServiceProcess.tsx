"use client";

import { ChevronRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { getServiceIcon, type ServiceIconName } from "@/lib/service-icons";

const defaultSteps: {
  iconName: ServiceIconName;
  title: string;
  description: string;
}[] = [
  {
    iconName: "compass",
    title: "Discover & scope",
    description:
      "We audit your funnel, stack, and goals — then define a clear path to revenue.",
  },
  {
    iconName: "clipboard",
    title: "Design & validate",
    description:
      "Prototypes and systems shaped around conversion psychology and your brand.",
  },
  {
    iconName: "rocket",
    title: "Engineer & scale",
    description:
      "We ship, automate, and tune acquisition so profitable growth compounds.",
  },
];

export function ServiceProcess({
  title = "Proven process for smarter delivery",
  steps = defaultSteps,
  accentText = "text-duoplex-blue",
  accentSoft = "bg-blue-50",
  gradientFrom = "#60a5fa",
  gradientTo = "#2563eb",
}: {
  title?: string;
  steps?: { iconName: ServiceIconName | string; title: string; description: string }[];
  accentText?: string;
  accentSoft?: string;
  gradientFrom?: string;
  gradientTo?: string;
}) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <BlurFade delay={0.05} inView>
          <div className="mx-auto max-w-2xl text-center">
            <p className={`text-xs font-medium uppercase tracking-widest ${accentText}`}>
              How we work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h2>
          </div>
        </BlurFade>

        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => {
            const Icon = getServiceIcon(step.iconName);
            return (
              <BlurFade key={step.title} delay={0.1 + i * 0.08} inView className="h-full">
                <div className="relative h-full">
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-charcoal-border bg-[#f9fafc] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl hover:shadow-blue-500/10">
                  {/* Accent bar revealed on hover */}
                  <div
                    className="absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, ${gradientFrom}, ${gradientTo})`,
                    }}
                  />

                  {/* Ghost step number */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-3 right-4 text-[5.5rem] font-bold leading-none tracking-tight text-slate-900/[0.05] transition-colors duration-300 group-hover:text-slate-900/[0.09]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border border-black/[0.04] ${accentSoft} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                  >
                    <Icon className={`h-6 w-6 ${accentText}`} />
                  </div>

                  <p className={`mt-6 text-[11px] font-semibold uppercase tracking-widest ${accentText}`}>
                    Step {i + 1} of {steps.length}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                  </div>

                  {/* Connector chevron between cards */}
                  {i < steps.length - 1 && (
                    <div className="absolute -right-[1.35rem] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-charcoal-border bg-white shadow-sm md:flex">
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  )}
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
