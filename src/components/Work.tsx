"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { BlurFade } from "@/components/ui/blur-fade";
import { SparklesText } from "@/components/ui/sparkles-text";
import { cn } from "@/lib/utils";

const projects = [
  {
    category: "SaaS · Clinic Management",
    title: "Apointify",
    result: "Stops revenue lost to no-shows",
    description:
      "Built the appointment and clinic management system that fills schedules and recovers no-show revenue — guest booking links patients use in seconds, automatic reminders before every visit, multi-clinic dashboards with revenue visibility, and HIPAA-compliant patient data.",
    href: "https://apointify.app/",
    image: "/images/work/apointify-bg.png",
    span: "lg:col-span-2",
    from: "#60a5fa",
    to: "#2563eb",
  },
  {
    category: "E-commerce · Hardware",
    title: "BTRtec",
    result: "Digitized smart-lock commerce",
    description:
      "Engineered a conversion-focused commerce experience for next-gen smart locks across Canada & the USA — product discovery, door compatibility, secure checkout, and installation-led purchase flows.",
    href: "https://www.btrtec.com/en-ca",
    image: "/images/work/btrtec-bg.png",
    span: "",
    from: "#64748b",
    to: "#0f172a",
  },
  {
    category: "Healthcare · Brand Site",
    title: "Grace Family Acupuncture",
    result: "Practice fully online",
    description:
      "Digitized a five-generation acupuncture practice with a calm, conversion-ready web presence — specialties, patient stories, and booking pathways that turn local search into scheduled care.",
    href: "https://www.gracefamilyacupuncture.com/",
    image: "/images/work/grace-bg.png",
    span: "",
    from: "#34d399",
    to: "#059669",
  },
  {
    category: "EdTech · Transport Ops",
    title: "Care Transport Qatar",
    result: "School fleet command center",
    description:
      "Delivered a multi-portal transportation system for schools — real-time GPS tracking, 2-stage pickup/drop attendance, and dedicated Admin, Parent, and Conductor dashboards for safer student journeys.",
    href: "https://care-transport.netlify.app",
    image: "/images/work/care-transport-bg.png",
    span: "lg:col-span-2",
    from: "#38bdf8",
    to: "#059669",
  },
];

export function Work() {
  return (
    <section id="work" data-no-word-scrub className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <BlurFade delay={0.05} inView>
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-medium uppercase tracking-widest text-duoplex-green">
                Selected work
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Results we&apos;ve{" "}
                <SparklesText
                  className="inline-block text-3xl font-bold tracking-tight text-duoplex-green sm:text-4xl lg:text-5xl"
                  colors={{ first: "#f59e0b", second: "#ec4899" }}
                  sparklesCount={8}
                >
                  engineered.
                </SparklesText>
              </h2>
              <p className="mt-4 max-w-xl text-gray-600">
                Products and businesses we fully digitized — from SaaS platforms
                to commerce, clinics, and operations portals.
              </p>
            </div>
          </BlurFade>
          <BlurFade delay={0.15} inView>
            <a
              href="mailto:team@duoplex.pro?subject=Case%20Studies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-foreground"
            >
              Request full case studies
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </BlurFade>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {projects.map((project, i) => (
            <BlurFade
              key={project.title}
              delay={0.1 + i * 0.08}
              inView
              className={project.span}
            >
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <MagicCard
                  className="h-full min-h-[360px] rounded-2xl"
                  gradientFrom={project.from}
                  gradientTo={project.to}
                  gradientColor="#f8fafc"
                  gradientOpacity={0.35}
                >
                  <div className="relative flex h-full min-h-[360px] flex-col justify-end overflow-hidden p-8">
                    <div className="absolute inset-0 overflow-hidden">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={cn(
                          "object-cover object-center opacity-[0.32] saturate-[0.9]",
                          "scale-105 transition-all duration-700 ease-out",
                          "group-hover:opacity-[0.48] group-hover:scale-110 group-hover:saturate-100",
                        )}
                        priority={i < 2}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/40" />
                      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
                    </div>

                    <div className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-charcoal-border bg-background/90 opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4 text-foreground" />
                    </div>

                    <div className="relative z-10">
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                        {project.category}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-foreground">
                        {project.title}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-600">
                        {project.description}
                      </p>
                      <p className="mt-5 inline-flex items-center rounded-full border border-charcoal-border bg-background/90 px-3 py-1 text-sm font-semibold text-foreground shadow-sm backdrop-blur-sm">
                        {project.result}
                      </p>
                    </div>

                    <BorderBeam
                      size={100}
                      duration={10}
                      delay={i * 0.4}
                      colorFrom={project.from}
                      colorTo={project.to}
                      borderWidth={1.5}
                    />
                  </div>
                </MagicCard>
              </a>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
