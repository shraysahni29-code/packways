"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Leaf,
  Package,
  Star,
  Clock,
  Lock,
  type LucideIcon,
} from "lucide-react";
import { TRUST_SIGNALS } from "@/lib/platform-features-constants";
import { TESTIMONIALS } from "@/lib/constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Leaf,
  Package,
  Star,
  Clock,
  Lock,
};

const CLIENT_LOGOS = [
  "Aura Beauty",
  "Metro Retail",
  "GreenHarvest",
  "Nova Beverages",
  "StyleCart",
  "MediCore",
] as const;

export default function TrustSignals() {
  return (
    <div className="mx-auto max-w-7xl space-y-16">
      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        {TRUST_SIGNALS.map((signal) => {
          const Icon = iconMap[signal.icon];
          return (
            <motion.div
              key={signal.title}
              variants={fadeInUp}
              className="premium-card p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50">
                <Icon className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="font-bold text-navy-950">{signal.title}</h3>
              <p className="mt-2 text-sm text-navy-500">{signal.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="rounded-2xl bg-navy-950 px-8 py-12 text-center sm:px-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
          Trusted By
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {CLIENT_LOGOS.map((name) => (
            <span
              key={name}
              className="text-lg font-bold text-white/60 transition-colors hover:text-white"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        className="grid gap-6 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        {TESTIMONIALS.map((t) => (
          <motion.blockquote
            key={t.name}
            variants={fadeInUp}
            className="premium-card p-6"
          >
            <div className="mb-3 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-navy-600">
              &ldquo;{t.review}&rdquo;
            </p>
            <footer className="mt-4 border-t border-navy-100 pt-4">
              <p className="font-semibold text-navy-950">{t.name}</p>
              <p className="text-xs text-navy-400">
                {t.role}, {t.company}
              </p>
            </footer>
          </motion.blockquote>
        ))}
      </motion.div>
    </div>
  );
}
