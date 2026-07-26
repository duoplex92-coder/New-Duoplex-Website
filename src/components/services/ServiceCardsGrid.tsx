"use client";

import Link from "next/link";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { getServiceIcon, type ServiceIconName } from "@/lib/service-icons";
import { cn } from "@/lib/utils";

export type ServiceCardItem = {
  title: string;
  description: string;
  href: string;
  iconName: ServiceIconName | string;
  accentText: string;
  gradientFrom: string;
  gradientTo: string;
};

export function ServiceCardsGrid({
  eyebrow = "Capabilities",
  title = "See all our services",
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: ServiceCardItem[];
}) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <BlurFade delay={0.05} inView>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-duoplex-blue">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {title}
            </h2>
          </div>
        </BlurFade>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = getServiceIcon(item.iconName);
            return (
              <BlurFade key={item.href + item.title} delay={0.06 + i * 0.05} inView>
                <Link href={item.href} className="group block h-full">
                  <MagicCard
                    className="h-full rounded-2xl"
                    gradientFrom={item.gradientFrom}
                    gradientTo={item.gradientTo}
                    gradientColor="#eff6ff"
                    gradientOpacity={0.45}
                  >
                    <div className="relative flex h-full min-h-[200px] flex-col overflow-hidden p-7">
                      <Icon
                        aria-hidden
                        className={cn(
                          "pointer-events-none absolute -bottom-4 -right-4 h-36 w-36",
                          "text-slate-900/[0.04] transition-all duration-500",
                          "group-hover:scale-110 group-hover:text-slate-900/[0.07]",
                        )}
                        strokeWidth={1.25}
                      />

                      <div
                        className={cn(
                          "relative z-10 flex h-11 w-11 items-center justify-center rounded-xl",
                          "border border-blue-100 bg-blue-50/80",
                        )}
                      >
                        <Icon className={`h-5 w-5 ${item.accentText}`} />
                      </div>

                      <h3 className="relative z-10 mt-5 text-lg font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="relative z-10 mt-2 text-sm leading-relaxed text-gray-600">
                        {item.description}
                      </p>

                      <BorderBeam
                        size={70}
                        duration={9}
                        delay={i * 0.35}
                        colorFrom={item.gradientFrom}
                        colorTo={item.gradientTo}
                        borderWidth={1.25}
                      />
                    </div>
                  </MagicCard>
                </Link>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
