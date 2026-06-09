"use client";

import { motion } from "framer-motion";
import { Plane, Ship, Truck, Warehouse, Package } from "lucide-react";
import { FLOATING_STATS } from "@/lib/constants";

const routes = [
  { x1: 15, y1: 45, x2: 45, y2: 30 },
  { x1: 45, y1: 30, x2: 75, y2: 40 },
  { x1: 30, y1: 60, x2: 60, y2: 55 },
  { x1: 55, y1: 35, x2: 85, y2: 50 },
];

export default function HeroIllustration() {
  return (
    <div className="relative h-[400px] w-full sm:h-[480px] lg:h-[540px]">
      {/* Background glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-navy-50 via-white to-orange-50/50" />

      {/* SVG route lines */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0a1628" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        {routes.map((route, i) => (
          <motion.line
            key={i}
            x1={route.x1}
            y1={route.y1}
            x2={route.x2}
            y2={route.y2}
            stroke="url(#routeGrad)"
            strokeWidth="0.3"
            className="route-line"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: i * 0.3 }}
          />
        ))}
        {/* Connection dots */}
        {[
          [15, 45],
          [45, 30],
          [75, 40],
          [60, 55],
          [85, 50],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="1"
            fill="#f97316"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 + i * 0.2 }}
          />
        ))}
      </svg>

      {/* World map silhouette */}
      <div className="absolute inset-8 flex items-center justify-center opacity-[0.07]">
        <svg viewBox="0 0 200 100" className="h-full w-full" aria-hidden="true">
          <ellipse cx="100" cy="50" rx="90" ry="45" fill="#0a1628" />
        </svg>
      </div>

      {/* Logistics icons */}
      <motion.div
        className="absolute left-[8%] top-[20%] flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xl shadow-navy-950/10"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Ship className="h-7 w-7 text-navy-700" />
      </motion.div>

      <motion.div
        className="absolute right-[12%] top-[15%] flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/30"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Plane className="h-6 w-6 text-white" />
      </motion.div>

      <motion.div
        className="absolute bottom-[25%] left-[20%] flex h-13 w-13 items-center justify-center rounded-2xl bg-navy-950 shadow-xl"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Truck className="h-7 w-7 text-white" />
      </motion.div>

      <motion.div
        className="absolute bottom-[30%] right-[18%] flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xl shadow-navy-950/10"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Warehouse className="h-7 w-7 text-navy-700" />
      </motion.div>

      {/* Central hub */}
      <motion.div
        className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 shadow-2xl shadow-orange-500/40"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
      >
        <Package className="h-9 w-9 text-white" />
        <div className="absolute inset-0 animate-pulse-glow rounded-full border-2 border-orange-400/50" />
      </motion.div>

      {/* Floating shipment cards */}
      {FLOATING_STATS.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="glass absolute rounded-xl px-4 py-3 shadow-lg"
          style={{
            top: `${15 + i * 28}%`,
            right: i === 1 ? "5%" : "2%",
            left: i === 2 ? "5%" : undefined,
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 + i * 0.2 }}
        >
          <p className="text-[10px] font-medium uppercase tracking-wider text-navy-400">
            {stat.label}
          </p>
          <p className="text-lg font-bold text-navy-950">{stat.value}</p>
        </motion.div>
      ))}
    </div>
  );
}
