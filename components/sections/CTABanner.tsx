"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FOOTER_CONTACT } from "@/lib/footer-constants";
import { fadeInUp, defaultTransition } from "@/lib/animations";

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 sm:py-20" aria-label="Call to action">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_rgba(249,115,22,0.12)_0%,_transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={defaultTransition}
        >
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Want to know more about us ...
            </h2>
            <div className="mt-3 h-1 w-16 bg-orange-500" />
            <p className="mt-5 text-base italic text-white/90 sm:text-lg">
              &ldquo;You have a packaging issue, We have a solution&rdquo;
            </p>
            <p className="mt-2 text-sm text-white/70 sm:text-base">
              Give us a quick call{" "}
              <a
                href={FOOTER_CONTACT.phoneHref}
                className="font-semibold text-white hover:text-orange-400"
              >
                {FOOTER_CONTACT.phone}
              </a>{" "}
              and our team will help you...
            </p>
          </div>

          <Link
            href="/contact"
            className="shrink-0 rounded-xl bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
