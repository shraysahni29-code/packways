"use client";

import Link from "next/link";
import RemoteImage from "@/components/ui/RemoteImage";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft, ArrowRight, Box } from "lucide-react";
import Button from "@/components/ui/Button";
import type { ServiceSlug } from "@/lib/services-data";
import { SERVICE_DETAILS } from "@/lib/services-data";
import { SERVICE_IMAGE_FALLBACKS } from "@/lib/service-image-fallbacks";
import { SERVICE_ICON_MAP } from "@/lib/service-icons";
import { fadeInUp } from "@/lib/animations";

interface ServiceDetailProps {
  slug: ServiceSlug;
}

export default function ServiceDetail({ slug }: ServiceDetailProps) {
  const service = SERVICE_DETAILS[slug];
  const Icon = SERVICE_ICON_MAP[service.icon] ?? Box;

  return (
    <>
      <section className="hero-gradient relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/we-offer"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-navy-500 transition-colors hover:text-orange-500"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to We Offer
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/30">
                <Icon className="h-7 w-7 text-white" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-orange-500">
                {service.tagline}
              </p>
              <p className="mt-5 leading-relaxed text-navy-600">
                {service.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/get-quote" size="lg">
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  Contact Us
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="image-frame aspect-[4/3]"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <RemoteImage
                src={service.image}
                alt={service.title}
                fallback={SERVICE_IMAGE_FALLBACKS[slug]}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-2xl font-bold text-navy-950">
                What&apos;s Included
              </h2>
              <ul className="mt-6 space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                    <span className="text-navy-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="rounded-2xl bg-navy-950 p-8 text-white shadow-2xl shadow-navy-950/20"
            >
              <h2 className="text-2xl font-bold">Key Benefits</h2>
              <ul className="mt-6 space-y-4">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
                    <span className="text-navy-200">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
