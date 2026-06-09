"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Factory,
  Store,
  Car,
  HeartPulse,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { INDUSTRIES } from "@/lib/constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  ShoppingCart,
  Factory,
  Store,
  Car,
  HeartPulse,
  Cpu,
};

export default function Industries() {
  return (
    <section
      id="industries"
      className="section-padding bg-white"
      aria-label="Industries we serve"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries"
          title="Serving Diverse Sectors Worldwide"
          description="Tailored logistics solutions designed for the unique requirements of every industry we serve."
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {INDUSTRIES.map((industry) => {
            const Icon = iconMap[industry.icon];
            return (
              <motion.article
                key={industry.title}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="premium-card group flex items-start gap-5 p-6 hover:border-orange-200"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white transition-colors group-hover:bg-orange-500">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-950">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">
                    {industry.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
