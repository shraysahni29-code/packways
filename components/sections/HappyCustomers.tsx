"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { CUSTOMER_LOGOS } from "@/lib/customer-logos";

const VISIBLE_COUNT = 5;

export default function HappyCustomers() {
  const [startIndex, setStartIndex] = useState(0);
  const maxStart = Math.max(0, CUSTOMER_LOGOS.length - VISIBLE_COUNT);

  const visible = CUSTOMER_LOGOS.slice(
    startIndex,
    startIndex + VISIBLE_COUNT
  );

  const prev = () => setStartIndex((i) => Math.max(0, i - 1));
  const next = () => setStartIndex((i) => Math.min(maxStart, i + 1));

  return (
    <section className="section-padding bg-navy-50/50" aria-label="Happy customers">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-navy-950 sm:text-3xl">
            A Few Of Our Happy Customers
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 bg-orange-500" />
          <p className="mx-auto mt-4 max-w-2xl text-sm text-navy-500 sm:text-base">
            We collaborate with our partners to deliver long-lasting solutions.{" "}
            <Link href="/contact" className="font-medium text-orange-500 hover:underline">
              Contact us to learn more
            </Link>
          </p>
        </div>

        <div className="relative mt-12 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            disabled={startIndex === 0}
            aria-label="Previous logos"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy-200 text-navy-400 transition-colors hover:border-orange-500 hover:text-orange-500 disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="grid w-full max-w-4xl grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
            <AnimatePresence mode="popLayout">
              {visible.map((logo) => (
                <motion.div
                  key={logo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className="premium-card flex h-20 items-center justify-center px-4"
                >
                  <span
                    className="text-center text-sm font-bold tracking-wide sm:text-base"
                    style={{ color: logo.accent }}
                  >
                    {logo.name}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={next}
            disabled={startIndex >= maxStart}
            aria-label="Next logos"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy-200 text-navy-400 transition-colors hover:border-orange-500 hover:text-orange-500 disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
