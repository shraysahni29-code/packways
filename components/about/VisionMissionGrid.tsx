"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Target,
  Activity,
  Users,
  type LucideIcon,
} from "lucide-react";
import { VISION_MISSION_CARDS, VALUES_INTRO } from "@/lib/about-constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  Target,
  Activity,
  Users,
};

export default function VisionMissionGrid() {
  return (
    <section className="bg-navy-50 py-20 sm:py-28" aria-label="Vision and mission">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          className="mx-auto mb-12 max-w-3xl text-center text-base leading-relaxed text-navy-600 sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {VALUES_INTRO}
        </motion.p>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {VISION_MISSION_CARDS.map((card) => {
            const Icon = iconMap[card.icon];
            return (
              <motion.article
                key={card.title}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-xl hover:shadow-navy-950/5 sm:p-8"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 shadow-lg shadow-orange-500/25 transition-transform group-hover:scale-110">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-navy-950">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-500">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
