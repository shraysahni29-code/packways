"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RECENT_WORK_ITEMS,
  RECENT_WORK_CATEGORIES,
  type RecentWorkCategory,
} from "@/lib/recent-work-constants";
import CatalogueImage from "@/components/catalogue/CatalogueImage";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const spanClasses = {
  normal: "col-span-1 row-span-1 min-h-[180px] sm:min-h-[200px]",
  tall: "col-span-1 row-span-2 min-h-[360px] sm:min-h-[400px]",
  wide: "col-span-2 row-span-1 min-h-[180px] sm:min-h-[200px]",
};

export default function RecentWork() {
  const [activeCategory, setActiveCategory] =
    useState<RecentWorkCategory>("All");

  const filtered =
    activeCategory === "All"
      ? RECENT_WORK_ITEMS
      : RECENT_WORK_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="pb-12 sm:pb-16" aria-label="Recent work portfolio">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {RECENT_WORK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/25"
                  : "bg-navy-50 text-navy-600 hover:bg-navy-100 hover:text-navy-950"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          key={activeCategory}
          className="grid auto-rows-[minmax(180px,auto)] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                className={`group relative overflow-hidden rounded-xl bg-navy-100 ${spanClasses[item.span]} ${
                  item.span === "wide" ? "max-lg:col-span-2" : ""
                } ${item.span === "tall" ? "max-lg:row-span-2" : ""}`}
              >
                <CatalogueImage src={item.image} alt={item.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="mb-1 inline-block rounded-full bg-orange-500 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-navy-300 sm:text-sm">
                    {item.client}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
