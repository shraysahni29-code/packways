"use client";

import Link from "next/link";
import RemoteImage from "@/components/ui/RemoteImage";
import { motion } from "framer-motion";
import { ArrowRight, Box } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";
import { SERVICE_DETAILS, type ServiceSlug } from "@/lib/services-data";
import { SERVICE_IMAGE_FALLBACKS } from "@/lib/service-image-fallbacks";
import { SERVICE_ICON_MAP } from "@/lib/service-icons";
import { fadeInUp } from "@/lib/animations";

const listedServices = SERVICES.filter(
  (service) => service.slug in SERVICE_DETAILS
);

export default function Services() {
  return (
    <section className="section-padding bg-navy-50/50" aria-label="Services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Packaging, Printing & Logistics"
          description="Comprehensive packaging, print, and freight solutions — from custom boxes and offset printing to air, sea, and road logistics."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {listedServices.map((service, index) => {
            const detail = SERVICE_DETAILS[service.slug as ServiceSlug];
            const Icon = SERVICE_ICON_MAP[service.icon] ?? Box;

            return (
              <motion.article
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
              >
                <Link
                  href={`/we-offer/${service.slug}`}
                  className="premium-card group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative h-64 overflow-hidden bg-navy-100 sm:h-72">
                    <RemoteImage
                      src={detail.image}
                      alt={service.title}
                      fallback={SERVICE_IMAGE_FALLBACKS[service.slug as ServiceSlug]}
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                    <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-500 shadow-lg">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="text-2xl font-bold text-navy-950">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-navy-500">
                      {service.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-orange-500">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
