"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Globe,
  Shield,
  Headphones,
  Zap,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { FEATURES } from "@/lib/constants";
import { staggerContainer, fadeInUp, slideInLeft } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  MapPin,
  Globe,
  Shield,
  Headphones,
  Zap,
  TrendingDown,
};

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28"
      aria-label="Why choose us"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInLeft}
          >
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Your Trusted Logistics Partner"
              description="With decades of combined expertise, Packways delivers reliability, transparency, and innovation at every step of your supply chain."
              align="left"
            />

            <div className="relative mt-8 overflow-hidden rounded-2xl bg-navy-950 p-8 sm:p-10">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange-500/10 blur-2xl" />
              <blockquote className="relative">
                <p className="text-lg leading-relaxed text-navy-100">
                  &ldquo;We don&apos;t just move cargo — we move businesses
                  forward with precision, care, and an unwavering commitment to
                  on-time delivery.&rdquo;
                </p>
                <footer className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                    JD
                  </div>
                  <div>
                    <p className="font-semibold text-white">James Davidson</p>
                    <p className="text-sm text-navy-400">CEO, Packways Logistics</p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </motion.div>

          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {FEATURES.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <motion.article
                  key={feature.title}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                  className="group rounded-2xl border border-navy-100 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-navy-950/5"
                >
                  <motion.div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white"
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  <h3 className="font-bold text-navy-950">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">
                    {feature.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
