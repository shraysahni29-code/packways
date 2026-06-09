"use client";

import { motion } from "framer-motion";
import { BookOpen, Download } from "lucide-react";
import { RESOURCE_ITEMS } from "@/lib/platform-features-constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export default function ResourceCentre() {
  return (
    <motion.div
      className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={staggerContainer}
    >
      {RESOURCE_ITEMS.map((resource) => (
        <motion.article
          key={resource.title}
          variants={fadeInUp}
          className="premium-card group flex flex-col p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
              {resource.category}
            </span>
            <span className="text-xs font-medium text-navy-400">
              {resource.type}
            </span>
          </div>
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50">
            <BookOpen className="h-5 w-5 text-navy-600" />
          </div>
          <h3 className="font-bold text-navy-950">{resource.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
            {resource.description}
          </p>
          <button
            type="button"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange-500 transition-colors hover:text-orange-600"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
        </motion.article>
      ))}
    </motion.div>
  );
}
