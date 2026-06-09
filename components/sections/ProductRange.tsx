"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import RemoteImage from "@/components/ui/RemoteImage";
import { PRODUCT_RANGE_ITEMS } from "@/lib/product-range-constants";
import { fadeInUp } from "@/lib/animations";

export default function ProductRange() {
  return (
    <section className="section-padding bg-white" aria-label="Product range">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Products"
          title="Product Range"
          description="Explore our full catalogue of packaging, printing, and protective solutions — built for retail, food service, e-commerce, and industrial use."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_RANGE_ITEMS.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.35) }}
              className="premium-card group overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy-100">
                <RemoteImage
                  src={product.image}
                  alt={product.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  {product.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-navy-950">{product.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="mt-10 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-colors hover:bg-orange-600"
          >
            View Full Catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
