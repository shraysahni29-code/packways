"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, MapPin, Truck } from "lucide-react";
import Button from "@/components/ui/Button";
import RemoteImage from "@/components/ui/RemoteImage";
import { BRAND_IMAGES } from "@/lib/brand-images";
import { fadeInUp, slideInRight, defaultTransition } from "@/lib/animations";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="hero-gradient relative overflow-hidden pt-36 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-28"
      aria-label="Hero"
    >
      <motion.div
        style={{ y, opacity }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-orange-200/25 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-navy-200/15 blur-3xl" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={defaultTransition}
          >
            <span className="eyebrow-badge mb-6">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
              Packaging & Logistics Experts Since 1962
            </span>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl lg:text-[3.4rem]">
              Premium Packaging &{" "}
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Logistics Solutions
              </span>{" "}
              for Your Brand
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy-500">
              Custom boxes, offset printing, and nationwide freight — from our
              Bawana facility to businesses across India and beyond.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="/get-quote" size="lg">
                Request Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#tracking" variant="outline" size="lg">
                <MapPin className="h-4 w-4" />
                Track Shipment
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-navy-100/80 pt-8">
              {[
                { label: "Projects Delivered", value: "10,000+" },
                { label: "On-Time Rate", value: "98.7%" },
                { label: "Support", value: "24/7" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xl font-bold text-navy-950 sm:text-2xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-navy-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative lg:pl-4"
            initial="hidden"
            animate="visible"
            variants={slideInRight}
            transition={{ ...defaultTransition, delay: 0.12 }}
          >
            <div className="image-frame aspect-[5/4] sm:aspect-[4/3]">
              <RemoteImage
                src={BRAND_IMAGES.heroTruck}
                alt="Packways freight trucks on a logistics highway"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/30">
                    <Truck className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      500+ Fleet Vehicles
                    </p>
                    <p className="text-xs text-white/70">
                      Pan-India road & last-mile logistics
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="absolute -bottom-5 -right-3 rounded-2xl border border-white/20 bg-navy-950/90 px-5 py-4 text-white shadow-2xl backdrop-blur-md sm:-right-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <p className="text-2xl font-extrabold text-orange-400">2,847</p>
              <p className="text-xs font-medium text-white/70">
                Active shipments tracked live
              </p>
            </motion.div>

            <div className="absolute -z-10 -bottom-10 -left-6 h-40 w-40 rounded-full bg-orange-300/30 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
