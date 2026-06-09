"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export default function Testimonials() {
  return (
    <section
      className="section-padding bg-navy-950"
      aria-label="Customer testimonials"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Industry Leaders"
          description="Hear from businesses that rely on Packways to power their global supply chains."
          light
        />

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.article
              key={testimonial.name}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              className="glass-dark relative rounded-2xl p-8"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-orange-500/20" />

              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-orange-500 text-orange-500"
                  />
                ))}
              </div>

              <p className="mb-6 leading-relaxed text-navy-200">
                &ldquo;{testimonial.review}&rdquo;
              </p>

              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${testimonial.color} text-sm font-bold text-white`}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-navy-400">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
