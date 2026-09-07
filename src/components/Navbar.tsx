"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "./ui/Button";
import { AnimatedGradientText } from "./ui/animated-gradient-text";
import { ShimmerButton } from "./ui/shimmer-button";
import { serviceCategories } from "@/data/services";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenCategory("");
  };

  const startProject = () => {
    closeMobile();
    window.location.href = "/start-project";
  };

  const mobileLinks = [
    { href: "/products", label: "Our Products" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About Us" },
  ];

  const mobileMenu = mounted
    ? createPortal(
        <>
          <div
            className={cn(
              "fixed inset-0 z-[90] bg-black/50 transition-opacity duration-300 md:hidden",
              mobileOpen
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            )}
            onClick={closeMobile}
            aria-hidden={!mobileOpen}
          />

          <aside
            id="mobile-nav"
            aria-hidden={!mobileOpen}
            className={cn(
              "fixed inset-y-0 right-0 z-[100] flex w-[min(100vw-3rem,20rem)] flex-col bg-background shadow-2xl transition-transform duration-300 ease-out md:hidden",
              mobileOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
            )}
          >
            <div className="flex items-center justify-between border-b border-charcoal-border px-5 py-4">
              <Image
                src="/images/black-logo.svg"
                alt="Duoplex"
                width={130}
                height={28}
                className="h-6 w-auto"
              />
              <button
                type="button"
                aria-label="Close menu"
                onClick={closeMobile}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-charcoal-border text-gray-500 transition-colors hover:bg-subtle hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              <p className="px-1 pb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
                Services
              </p>
              <div className="space-y-2">
                {serviceCategories.map((column) => {
                  const ColIcon = column.icon;
                  const open = openCategory === column.label;
                  return (
                    <div
                      key={column.label}
                      className="overflow-hidden rounded-2xl border border-charcoal-border"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenCategory(open ? "" : column.label)
                        }
                        className={cn(
                          "flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors",
                          open ? "bg-subtle" : "bg-background hover:bg-subtle"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <ColIcon className={`h-4 w-4 ${column.accent.text}`} />
                          <span className="text-sm font-semibold text-foreground">
                            {column.label}
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-gray-400 transition-transform duration-200",
                            open && "rotate-180"
                          )}
                        />
                      </button>
                      {open && (
                        <div className="space-y-0.5 border-t border-charcoal-border p-2">
                          {column.services.map((item) => {
                            const ItemIcon = item.icon;
                            return (
                              <Link
                                key={item.slug}
                                href={`/services/${item.slug}`}
                                onClick={closeMobile}
                                className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-subtle"
                              >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-charcoal-border bg-subtle">
                                  <ItemIcon
                                    className={`h-4 w-4 ${column.accent.text}`}
                                  />
                                </span>
                                <span className="text-sm font-medium text-foreground">
                                  {item.title}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <Link
                href="/services"
                onClick={closeMobile}
                className="mt-3 flex items-center justify-between rounded-2xl border border-charcoal-border bg-subtle px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-charcoal-light"
              >
                View all services
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="mt-7 space-y-1">
                {mobileLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobile}
                    className="flex items-center justify-between rounded-xl px-2 py-3 text-base font-medium text-foreground transition-colors hover:bg-subtle"
                  >
                    {link.href === "/gallery" ? (
                      <AnimatedGradientText className="text-base font-medium">
                        {link.label}
                      </AnimatedGradientText>
                    ) : (
                      link.label
                    )}
                    <ArrowRight className="h-4 w-4 text-gray-300" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-charcoal-border p-5">
              <ShimmerButton
                onClick={startProject}
                className="w-full py-3.5 text-sm font-semibold"
                background="#0f172a"
                shimmerSize="0.1em"
              >
                Start a project
                <ArrowRight className="ml-2 h-4 w-4" />
              </ShimmerButton>
              <p className="mt-3 text-center text-xs text-gray-400">
                Free 30-minute strategy call · No pressure
              </p>
            </div>
          </aside>
        </>,
        document.body
      )
    : null;

  const solidHeader = scrolled || pathname === "/gallery";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solidHeader
            ? "border-b border-charcoal-border bg-background"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/black-logo.svg"
              alt="Duoplex"
              width={160}
              height={34}
              priority
              className="h-7 w-auto"
            />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                aria-expanded={servicesOpen}
                className={`flex items-center gap-1 text-sm transition-colors ${
                  servicesOpen
                    ? "text-foreground"
                    : "text-gray-600 hover:text-foreground"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {servicesOpen && (
                <div className="absolute left-1/2 top-full -translate-x-1/2 pt-4">
                  <div className="w-[min(1040px,calc(100vw-2rem))] rounded-2xl border border-charcoal-border bg-background p-3 shadow-xl">
                    <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                      {serviceCategories.map((column) => {
                        const ColIcon = column.icon;
                        return (
                          <div key={column.label} className="flex flex-col">
                            <div className="flex items-center gap-2 px-3 py-2">
                              <ColIcon
                                className={`h-4 w-4 ${column.accent.text}`}
                              />
                              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                {column.label}
                              </span>
                            </div>
                            <div className="flex flex-col">
                              {column.services.map((item) => {
                                const ItemIcon = item.icon;
                                return (
                                  <Link
                                    key={item.slug}
                                    href={`/services/${item.slug}`}
                                    onClick={() => setServicesOpen(false)}
                                    className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-subtle"
                                  >
                                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-charcoal-border bg-subtle transition-colors group-hover:bg-background">
                                      <ItemIcon
                                        className={`h-4 w-4 ${column.accent.text}`}
                                      />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block text-sm font-medium text-foreground">
                                        {item.title}
                                      </span>
                                      <span className="block text-xs leading-snug text-gray-500">
                                        {item.tagline}
                                      </span>
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-2 flex items-center justify-between rounded-xl border border-charcoal-border bg-subtle px-4 py-3">
                      <p className="text-xs text-gray-500">
                        Not sure where you fit? We&apos;ll map it out with you.
                      </p>
                      <Link
                        href="/services"
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-semibold text-foreground transition-colors hover:text-duoplex-green"
                      >
                        View all services →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/products"
              className="text-sm text-gray-600 transition-colors hover:text-foreground"
            >
              Our Products
            </Link>
            <Link
              href="/gallery"
              className="text-sm font-medium"
            >
              <AnimatedGradientText className="text-sm font-medium">
                Gallery
              </AnimatedGradientText>
            </Link>
            <Link
              href="/about"
              className="text-sm text-gray-600 transition-colors hover:text-foreground"
            >
              About Us
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button
                variant="primary"
                showArrow={false}
                className="!px-4 !py-2 text-sm"
                onClick={startProject}
              >
                Start a project
              </Button>
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => (mobileOpen ? closeMobile() : setMobileOpen(true))}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-charcoal-border bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-subtle md:hidden"
            >
              <span className="relative block h-5 w-5">
                <Menu
                  className={cn(
                    "absolute inset-0 h-5 w-5 transition-all duration-200",
                    mobileOpen
                      ? "rotate-90 scale-50 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  )}
                />
                <X
                  className={cn(
                    "absolute inset-0 h-5 w-5 transition-all duration-200",
                    mobileOpen
                      ? "rotate-0 scale-100 opacity-100"
                      : "-rotate-90 scale-50 opacity-0"
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {mobileMenu}
    </>
  );
}
