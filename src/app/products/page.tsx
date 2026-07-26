import type { Metadata } from "next";
import {
  ArrowUpRight,
  Bell,
  Boxes,
  CalendarCheck,
  Clock,
  LayoutDashboard,
  Link2,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FinalChoice } from "@/components/FinalChoice";
import { Footer } from "@/components/Footer";
import { HeroHeading } from "@/components/ui/hero-heading";

export const metadata: Metadata = {
  title: "Our Products — Duoplex.pro",
  description:
    "Meet Apointify — appointment scheduling for clinics with guest booking links, automatic reminders, multi-clinic management, and revenue tracking. HIPAA compliant. Free 14-day trial.",
};

const apointifyBenefits = [
  {
    icon: Link2,
    title: "Guest booking links",
    description:
      "Patients book in seconds from a unique link — no account, no app to download, no phone tag with the front desk. Fewer barriers means fuller schedules.",
  },
  {
    icon: Bell,
    title: "Automatic reminders",
    description:
      "Patients get reminded before every visit, so appointments aren't forgotten — the #1 cause of no-shows. Cancellations happen early enough to refill the slot.",
  },
  {
    icon: LayoutDashboard,
    title: "Revenue visibility",
    description:
      "See exactly what your clinic earned, what was lost to no-shows, and which practitioners' schedules have gaps — in one dashboard, not a spreadsheet.",
  },
  {
    icon: Boxes,
    title: "Multiple clinics, one account",
    description:
      "Manage every location from a single dashboard — schedules, staff, and revenue across your whole practice.",
  },
  {
    icon: Users,
    title: "Roles that match your team",
    description:
      "Front desk manages the schedule, practitioners see their own day, admins see everything.",
  },
  {
    icon: Clock,
    title: "Availability control",
    description:
      "Set each practitioner's hours once; booking links only ever show real open slots.",
  },
];

const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section
          data-no-word-scrub
          className="relative overflow-hidden border-b border-charcoal-border"
        >
          <div
            className="absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "linear-gradient(var(--charcoal-border) 1px, transparent 1px), linear-gradient(90deg, var(--charcoal-border) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage:
                "radial-gradient(ellipse 70% 70% at 50% 0%, black, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 70% at 50% 0%, black, transparent 75%)",
            }}
          />
          <div className="relative mx-auto max-w-5xl px-6 py-20 text-center lg:px-8">
            <p className="text-xs font-medium uppercase tracking-widest text-duoplex-green">
              Our Products
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <HeroHeading text="Fixed-scope engines, ready to deploy." />
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
              Productized systems that package our engineering into clear,
              outcome-driven offers — so you know exactly what you get and when.
            </p>
          </div>
        </section>

        {/* Featured product: Apointify */}
        <section className="border-b border-charcoal-border bg-subtle">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center rounded-full border border-duoplex-blue/30 bg-blue-50 px-3 py-1 text-xs font-medium text-duoplex-blue">
                  Featured product
                </span>
                <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
                  Apointify
                </h2>
                <p className="mt-2 text-base font-medium text-duoplex-blue">
                  Stop losing money to no-shows.
                </p>
                <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
                  <p>
                    Apointify is the appointment and clinic management system
                    that fills your schedule, reminds your patients, and
                    recovers the revenue empty chairs are costing you —
                    starting in 14 days, free.
                  </p>
                  <p>
                    Every empty chair is money you already spent: the staff was
                    paid, the room was ready, the patient just didn&apos;t
                    come. For a typical small clinic, two no-shows a day at
                    $150 per visit is{" "}
                    <strong className="font-semibold text-foreground">
                      over $6,000 lost every month
                    </strong>
                    . Most clinics accept this as normal. It isn&apos;t.
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="https://apointify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background shadow-sm transition-all hover:opacity-90 active:scale-[0.98]"
                  >
                    Start free 14-day trial
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="mailto:team@duoplex.pro?subject=Apointify%20Demo"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-charcoal-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-charcoal-light"
                  >
                    Book a demo
                  </a>
                </div>
                <p className="mt-4 text-xs text-gray-500">
                  No credit card required · Set up in one day · HIPAA compliant
                </p>
              </div>

              {/* Product visual */}
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-100/60 via-emerald-50/40 to-transparent blur-2xl" />
                <div className="relative overflow-hidden rounded-2xl border border-charcoal-border bg-background shadow-xl">
                  <div className="flex items-center gap-1.5 border-b border-charcoal-border bg-subtle px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                    <span className="ml-3 text-xs font-medium text-gray-500">
                      apointify.app
                    </span>
                  </div>
                  <div className="space-y-5 p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-duoplex-blue/10">
                        <CalendarCheck className="h-5 w-5 text-duoplex-blue" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Book your appointment
                        </p>
                        <p className="text-xs text-gray-500">
                          No account needed · under a minute
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
                        Available times
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((slot, i) => (
                          <span
                            key={slot}
                            className={`rounded-lg border px-2 py-2 text-center text-sm font-medium ${
                              i === 2
                                ? "border-duoplex-blue bg-duoplex-blue text-white"
                                : "border-charcoal-border bg-background text-gray-700"
                            }`}
                          >
                            {slot}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-charcoal-border bg-subtle px-4 py-3">
                      <span className="flex items-center gap-2 text-sm text-gray-600">
                        <Bell className="h-4 w-4 text-duoplex-green" />
                        Reminder set
                      </span>
                      <span className="rounded-md bg-duoplex-green px-3 py-1.5 text-xs font-semibold text-white">
                        Confirmed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="mt-16">
              <h3 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
                How Apointify recovers that revenue
              </h3>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {apointifyBenefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-charcoal-border bg-background p-6 shadow-sm"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-charcoal-border bg-subtle">
                        <Icon className="h-5 w-5 text-duoplex-blue" />
                      </span>
                      <h3 className="mt-4 text-base font-bold">{benefit.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Trust & compliance */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-charcoal-border bg-background px-6 py-5">
                <p className="text-sm font-semibold text-foreground">
                  Your patients&apos; data is safe:
                </p>
                <span className="text-sm text-gray-600">
                  HIPAA compliant — PHI encrypted &amp; access-controlled
                </span>
                <span className="text-sm text-gray-600">
                  BAA signed with every clinic
                </span>
                <span className="text-sm text-gray-600">
                  FHIR &amp; HL7 support
                </span>
              </div>
            </div>
          </div>
        </section>

        <FinalChoice />
      </main>
      <Footer />
    </>
  );
}
