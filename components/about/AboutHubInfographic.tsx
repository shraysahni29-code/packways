"use client";

import { motion } from "framer-motion";
import { Package, Sprout } from "lucide-react";
import { HUB_VALUES } from "@/lib/about-constants";

const positionClasses: Record<string, string> = {
  "top-left": "left-0 top-[2%] sm:top-[4%]",
  "top-right": "right-0 top-[2%] sm:top-[4%]",
  "middle-right": "right-0 top-[38%]",
  "bottom-right": "bottom-[8%] right-0",
  "bottom-left": "bottom-[8%] left-0",
  "middle-left": "left-0 top-[38%]",
};

const hubLines: { x1: number; y1: number; x2: number; y2: number; color: string }[] = [
  { x1: 28, y1: 22, x2: 50, y2: 42, color: "#fbbf24" },
  { x1: 72, y1: 22, x2: 50, y2: 42, color: "#38bdf8" },
  { x1: 78, y1: 50, x2: 50, y2: 42, color: "#3b82f6" },
  { x1: 72, y1: 78, x2: 50, y2: 42, color: "#ea580c" },
  { x1: 28, y1: 78, x2: 50, y2: 42, color: "#fb923c" },
  { x1: 22, y1: 50, x2: 50, y2: 42, color: "#f97316" },
];

export default function AboutHubInfographic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg">
      {/* Connection lines */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        {hubLines.map((line, i) => (
          <motion.line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={line.color}
            strokeWidth="0.4"
            strokeDasharray="2 2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
          />
        ))}
        {hubLines.map((line, i) => (
          <circle
            key={`dot-${i}`}
            cx={line.x1}
            cy={line.y1}
            r="1"
            fill={line.color}
          />
        ))}
      </svg>

      {/* Central hub */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-10 w-[52%] -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, type: "spring" }}
      >
        <div className="glass rounded-2xl border border-navy-100 bg-white p-5 shadow-xl shadow-navy-950/10 sm:p-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/30">
              <Package className="h-7 w-7 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide text-navy-950 sm:text-base">
                PACKWAYS
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-navy-400 sm:text-xs">
                Logistics
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Surrounding value cards */}
      {HUB_VALUES.map((item, i) => (
        <motion.div
          key={item.id}
          className={`absolute w-[42%] sm:w-[40%] ${positionClasses[item.position]}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
          whileHover={{ scale: 1.03 }}
        >
          <div
            className="rounded-xl border-2 bg-white px-3 py-3 shadow-md sm:px-4 sm:py-4"
            style={{ borderColor: item.color }}
          >
            {"icon" in item && item.icon === "sprout" ? (
              <div className="flex justify-center">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <Sprout className="h-5 w-5" style={{ color: item.color }} />
                </div>
              </div>
            ) : (
              <p className="text-center text-[11px] font-medium leading-snug text-navy-700 sm:text-xs">
                {item.text}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
