"use client";

import { motion } from "framer-motion";
import RemoteImage from "@/components/ui/RemoteImage";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  centered?: boolean;
}

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt = "",
  centered = true,
}: PageHeroProps) {
  return (
    <section className="page-hero relative overflow-hidden pt-32 pb-14 sm:pt-36 sm:pb-16">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-200/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-navy-200/15 blur-3xl" />

      {image && (
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] lg:block">
          <div className="relative h-full w-full">
            <RemoteImage
              src={image}
              alt={imageAlt}
              sizes="40vw"
              className="object-cover opacity-[0.12]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#fffaf5] via-[#fffaf5]/80 to-transparent" />
          </div>
        </div>
      )}

      <div
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          centered ? "text-center" : "text-left"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className={centered ? "mx-auto max-w-3xl" : "max-w-3xl"}
        >
          {eyebrow && (
            <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
              {eyebrow}
            </span>
          )}
          <div className={`accent-line mb-5 ${centered ? "mx-auto" : ""}`} />
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl lg:leading-tight">
            {title}{" "}
            {highlight && (
              <span className="text-orange-500">{highlight}</span>
            )}
          </h1>
          {description && (
            <p className="mt-5 text-base leading-relaxed text-navy-500 sm:text-lg">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
