"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { serviceCategories } from "@/data/services";

const serviceColumnTitles: Record<string, string> = {
  design: "Design Services",
  development: "AI & Development",
  "marketing-growth": "AI Search & Growth",
  "amazon-growth": "Amazon Services",
};

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Products", href: "/products" },
  { label: "360\u00b0 Digital Solutions", href: "/core-services" },
];

const socials = [
  {
    label: "X (Twitter)",
    href: "https://x.com/Duoplex92",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/duoplex92/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/duoplex/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61558243211921",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    window.location.href = `mailto:team@duoplex.pro?subject=${encodeURIComponent(
      "Newsletter subscription"
    )}&body=${encodeURIComponent(`Please subscribe ${email} to Duoplex updates.`)}`;
    setSubscribed(true);
  };

  return (
    <footer className="border-t border-charcoal-border bg-gray-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        {/* Top: brand + newsletter */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex">
              <Image
                src="/images/black-logo.svg"
                alt="Duoplex"
                width={150}
                height={32}
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-gray-600">
              A digital product and growth studio. We digitalize your business,
              put AI to work answering calls and busywork, and grow your sales —
              from AI voice agents and automation to AI search visibility and
              Amazon growth.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-600 transition-colors hover:border-gray-400 hover:text-slate-900"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="w-full max-w-md">
            <h3 className="text-sm font-semibold text-slate-900">
              Get growth tips in your inbox
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Practical insights on design, automation, and marketing. No spam.
            </p>
            {subscribed ? (
              <p className="mt-4 rounded-xl border border-duoplex-green/30 bg-duoplex-green/10 px-4 py-3 text-sm text-duoplex-green">
                Thanks! Check your email app to confirm your subscription.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-gray-400 outline-none transition-colors focus:border-duoplex-green/60"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-duoplex-green px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Subscribe
                </button>
              </form>
            )}
            <div className="mt-6 space-y-2.5">
              <a
                href="mailto:team@duoplex.pro"
                className="inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-slate-900"
              >
                <Mail className="h-4 w-4" />
                team@duoplex.pro
              </a>
              <br />
              <Link
                href="/start-project"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 transition-colors hover:text-duoplex-green"
              >
                Start a project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Link columns: 4 service categories + company */}
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-gray-200 pt-12 md:grid-cols-3 lg:grid-cols-5">
          {serviceCategories.map((category) => (
            <div key={category.slug}>
              <h3 className="text-sm font-semibold text-slate-900">
                {serviceColumnTitles[category.slug] ?? category.label}
              </h3>
              <ul className="mt-5 space-y-3">
                {category.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-sm text-gray-600 transition-colors hover:text-slate-900"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Company</h3>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 transition-colors hover:text-slate-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 md:flex-row">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Duoplex.pro — All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/services"
              className="text-xs text-gray-500 transition-colors hover:text-slate-900"
            >
              Services
            </Link>
            <Link
              href="/#work"
              className="text-xs text-gray-500 transition-colors hover:text-slate-900"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="text-xs text-gray-500 transition-colors hover:text-slate-900"
            >
              About Us
            </Link>
            <a
              href="mailto:team@duoplex.pro"
              className="text-xs text-gray-500 transition-colors hover:text-slate-900"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
