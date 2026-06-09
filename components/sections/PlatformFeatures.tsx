"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calculator,
  LayoutDashboard,
  CalendarCheck,
  Award,
  BookOpen,
  HelpCircle,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { PLATFORM_FEATURES } from "@/lib/platform-features-constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  Calculator,
  LayoutDashboard,
  CalendarCheck,
  Award,
  BookOpen,
  HelpCircle,
};

export default function PlatformFeatures() {
  return (
    <section className="section-padding bg-navy-50" aria-label="Platform features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tools & Resources"
          title="Everything You Need in One Place"
          description="Explore our client tools — from instant quotes and bookings to guides and support."
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {PLATFORM_FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.article
                key={feature.slug}
                variants={fadeInUp}
                className="premium-card group flex flex-col p-6 sm:p-8"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-navy-950">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                  {feature.teaser}
                </p>
                <Link
                  href={feature.href}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-orange-500 transition-colors hover:text-orange-600"
                >
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
