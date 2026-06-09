"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { REGIONS } from "@/lib/constants";
import { fadeInUp, defaultTransition } from "@/lib/animations";

const connections = [
  [0, 1],
  [1, 2],
  [1, 3],
  [3, 4],
  [2, 5],
  [0, 4],
];

export default function GlobalNetwork() {
  return (
    <section className="section-padding bg-white" aria-label="Global network">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Global Network"
          title="Connected Across Six Continents"
          description="Our integrated logistics network spans the globe, ensuring your cargo reaches any destination efficiently."
        />

        <motion.div
          className="premium-card relative mx-auto max-w-4xl overflow-hidden bg-gradient-to-br from-navy-50 to-white p-4 sm:p-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={defaultTransition}
        >
          <svg
            viewBox="0 0 100 70"
            className="h-auto w-full"
            aria-label="World map showing Packways logistics network"
            role="img"
          >
            <defs>
              <linearGradient id="mapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f0f4f8" />
                <stop offset="100%" stopColor="#d9e2ec" />
              </linearGradient>
              <linearGradient id="routeAnim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#f97316" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Simplified continent shapes */}
            <ellipse cx="22" cy="30" rx="14" ry="10" fill="#bcccdc" opacity="0.5" />
            <ellipse cx="48" cy="25" rx="12" ry="8" fill="#bcccdc" opacity="0.5" />
            <ellipse cx="72" cy="32" rx="16" ry="12" fill="#bcccdc" opacity="0.5" />
            <ellipse cx="58" cy="42" rx="8" ry="6" fill="#bcccdc" opacity="0.5" />
            <ellipse cx="50" cy="52" rx="12" ry="10" fill="#bcccdc" opacity="0.5" />
            <ellipse cx="82" cy="58" rx="8" ry="6" fill="#bcccdc" opacity="0.5" />

            {/* Animated route connections */}
            {connections.map(([from, to], i) => {
              const start = REGIONS[from];
              const end = REGIONS[to];
              return (
                <motion.line
                  key={`${from}-${to}`}
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="url(#routeAnim)"
                  strokeWidth="0.4"
                  strokeDasharray="2 2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: i * 0.2 }}
                  className="route-line"
                />
              );
            })}

            {/* Region markers */}
            {REGIONS.map((region, i) => (
              <g key={region.name}>
                <motion.circle
                  cx={region.x}
                  cy={region.y}
                  r="2.5"
                  fill="#f97316"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                />
                <motion.circle
                  cx={region.x}
                  cy={region.y}
                  r="4"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="0.3"
                  opacity="0.4"
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{
                    delay: 0.5 + i * 0.1,
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                <text
                  x={region.x}
                  y={region.y + 6}
                  textAnchor="middle"
                  className="fill-navy-700 text-[2.5px] font-semibold"
                >
                  {region.name}
                </text>
              </g>
            ))}
          </svg>

          {/* Region stats below map */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {REGIONS.map((region) => (
              <div
                key={region.name}
                className="rounded-xl bg-white p-3 text-center shadow-sm"
              >
                <p className="text-xs font-semibold text-navy-950">
                  {region.name}
                </p>
                <p className="mt-1 text-[10px] text-navy-400">Active Hub</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
