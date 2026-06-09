"use client";

import { motion } from "framer-motion";
import { fadeInUp, defaultTransition } from "@/lib/animations";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <motion.div
      className={`mb-14 max-w-2xl ${alignClass}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeInUp}
      transition={defaultTransition}
    >
      {eyebrow && (
        <span
          className={`mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] ${
            light ? "text-orange-400" : "text-orange-500"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <div className={`accent-line mb-5 ${align === "center" ? "mx-auto" : ""}`} />
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight ${
          light ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-navy-200" : "text-navy-500"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
