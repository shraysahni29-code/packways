"use client";

import { motion } from "framer-motion";
import AboutHubInfographic from "./AboutHubInfographic";
import { ABOUT_INTRO, COMPANY_STORY } from "@/lib/about-constants";
import { fadeInUp, slideInRight } from "@/lib/animations";

export default function AboutStorySection() {
  return (
    <section className="py-16 sm:py-24" aria-label="Our story">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          className="mx-auto mb-14 max-w-3xl text-center text-base leading-relaxed text-navy-600 sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {ABOUT_INTRO}
        </motion.p>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <AboutHubInfographic />
          </motion.div>

          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInRight}
          >
            {COMPANY_STORY.map((paragraph, i) => (
              <motion.p
                key={i}
                variants={fadeInUp}
                className="text-base leading-relaxed text-navy-600 sm:text-lg"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
