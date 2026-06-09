"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import TopBar from "@/components/layout/TopBar";
import { NAV_LINKS, SERVICES } from "@/lib/constants";

const PACKAGING_LINKS = SERVICES.filter((s) => s.category === "packaging");
const LOGISTICS_LINKS = SERVICES.filter((s) => s.category === "logistics");


function NavLink({
  href,
  label,
  active,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative py-1 text-sm font-medium transition-colors ${
        active
          ? "text-navy-950"
          : "text-navy-700 hover:text-orange-500"
      }`}
    >
      {label}
      {active && (
        <motion.span
          layoutId="nav-underline"
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-500"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [mobileOfferOpen, setMobileOfferOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/we-offer")
      return pathname === "/we-offer" || pathname.startsWith("/we-offer/");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOfferOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 shadow-[0_1px_0_rgba(10,22,40,0.06)]">
      <TopBar />
      <nav
        className="border-b border-navy-100/80 bg-white/95 py-3 backdrop-blur-md"
        aria-label="Main navigation"
      >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-6 lg:flex">
        <ul className="flex items-center gap-7 xl:gap-9">
          <li>
            <NavLink href="/" label="Home" active={isActive("/")} />
          </li>
          <li>
            <NavLink
              href="/about"
              label="About Us"
              active={isActive("/about")}
            />
          </li>

          {/* We Offer dropdown */}
          <li ref={dropdownRef} className="relative">
            <div className="flex items-center gap-0.5">
              <NavLink
                href="/we-offer"
                label="We Offer"
                active={isActive("/we-offer")}
              />
              <button
                type="button"
                onClick={() => setOfferOpen(!offerOpen)}
                className="rounded p-0.5 text-navy-700 transition-colors hover:text-orange-500"
                aria-expanded={offerOpen}
                aria-haspopup="true"
                aria-label="Expand We Offer menu"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${offerOpen ? "rotate-180" : ""}`}
                />
              </button>
            </div>
            <AnimatePresence>
              {offerOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-full z-50 mt-3 max-h-[70vh] w-[min(90vw,520px)] overflow-y-auto rounded-xl border border-navy-100 bg-white py-2 shadow-xl shadow-navy-950/10"
                >
                  <p className="px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-navy-400">
                    Packaging & Printing
                  </p>
                  <div className="grid sm:grid-cols-2">
                    {PACKAGING_LINKS.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/we-offer/${item.slug}`}
                        className="block px-4 py-2 text-sm text-navy-600 transition-colors hover:bg-navy-50 hover:text-orange-500"
                        onClick={() => setOfferOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                  <p className="mt-2 border-t border-navy-100 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-navy-400">
                    Logistics
                  </p>
                  <div className="grid sm:grid-cols-2">
                    {LOGISTICS_LINKS.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/we-offer/${item.slug}`}
                        className="block px-4 py-2 text-sm text-navy-600 transition-colors hover:bg-navy-50 hover:text-orange-500"
                        onClick={() => setOfferOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/we-offer"
                    className="mt-2 block border-t border-navy-100 px-4 py-2.5 text-sm font-semibold text-orange-500 hover:bg-orange-50"
                    onClick={() => setOfferOpen(false)}
                  >
                    View all services →
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {NAV_LINKS.filter(
            (l) => !["Home", "About Us"].includes(l.label)
          ).map((link) => (
            <li key={link.href}>
              <NavLink
                href={link.href}
                label={link.label}
                active={isActive(link.href)}
              />
            </li>
          ))}
        </ul>

        <Button href="/get-quote" size="sm">
          Get a Quote
        </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
        <Button href="/get-quote" size="sm" className="!px-4 !py-2 !text-xs">
          Quote
        </Button>
        <button
          type="button"
          className="rounded-lg p-2 text-navy-700 transition-colors hover:bg-navy-50"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        </div>
      </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-navy-100 bg-white lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              <li>
                <Link
                  href="/"
                  className="block rounded-lg px-4 py-3 text-base font-medium text-navy-700 hover:bg-navy-50"
                  onClick={() => setMobileOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="block rounded-lg px-4 py-3 text-base font-medium text-navy-700 hover:bg-navy-50"
                  onClick={() => setMobileOpen(false)}
                >
                  About Us
                </Link>
              </li>
              <li>
                <div className="flex items-center justify-between rounded-lg px-4 py-3 hover:bg-navy-50">
                  <Link
                    href="/we-offer"
                    className={`text-base font-medium ${
                      isActive("/we-offer") ? "text-orange-500" : "text-navy-700"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    We Offer
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOfferOpen(!mobileOfferOpen)}
                    aria-label="Expand We Offer menu"
                  >
                    <ChevronDown
                      className={`h-4 w-4 text-navy-700 transition-transform ${mobileOfferOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
                {mobileOfferOpen && (
                  <ul className="ml-4 max-h-64 overflow-y-auto border-l border-navy-100 py-1">
                    <li className="px-4 py-1 text-[10px] font-semibold uppercase tracking-widest text-navy-400">
                      Packaging & Printing
                    </li>
                    {PACKAGING_LINKS.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/we-offer/${item.slug}`}
                          className="block px-4 py-2 text-sm text-navy-600 hover:text-orange-500"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                    <li className="px-4 py-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-navy-400">
                      Logistics
                    </li>
                    {LOGISTICS_LINKS.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/we-offer/${item.slug}`}
                          className="block px-4 py-2 text-sm text-navy-600 hover:text-orange-500"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              {NAV_LINKS.filter(
                (l) => !["Home", "About Us"].includes(l.label)
              ).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block rounded-lg px-4 py-3 text-base font-medium hover:bg-navy-50 ${
                      isActive(link.href)
                        ? "text-orange-500"
                        : "text-navy-700"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 px-4">
                <Button
                  href="/get-quote"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Get a Quote
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
