"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, AlertCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import RemoteImage from "@/components/ui/RemoteImage";
import TrackingResult from "@/components/tracking/TrackingResult";
import { BRAND_IMAGES } from "@/lib/brand-images";
import {
  isValidTrackingFormat,
  SAMPLE_TRACKING_NUMBER,
  type ShipmentTracking,
} from "@/lib/tracking-data";
import { fetchShipmentTracking } from "@/lib/tracking-client";
import { fadeInUp, defaultTransition } from "@/lib/animations";

export default function Tracking() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [result, setResult] = useState<ShipmentTracking | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const runTracking = useCallback(async (number: string) => {
    setLoading(true);
    setError("");

    const { shipment, error: fetchError } = await fetchShipmentTracking(number);

    if (shipment) {
      setResult(shipment);
    } else {
      setResult(null);
      setError(fetchError ?? "Shipment not found.");
    }
    setLoading(false);
    setInitialLoading(false);
  }, []);

  useEffect(() => {
    runTracking(SAMPLE_TRACKING_NUMBER);
  }, [runTracking]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmed = trackingNumber.trim();
    if (!trimmed) {
      setError("Please enter a tracking number.");
      return;
    }

    if (!isValidTrackingFormat(trimmed)) {
      setError(
        "Invalid format. Use Packways ID like PW-2024-78432 or PW-2847."
      );
      return;
    }

    await runTracking(trimmed);
  };

  const quickTrack = async (id: string) => {
    setTrackingNumber(id);
    await runTracking(id);
  };

  return (
    <section
      id="tracking"
      className="section-padding bg-navy-50"
      aria-label="Shipment tracking"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Track & Trace"
          title="Real-Time Shipment Visibility"
          description="Enter your Packways tracking ID — data is loaded live from our database."
        />

        <motion.div
          className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={defaultTransition}
        >
          <div className="relative hidden lg:block">
            <div className="image-frame aspect-[4/5]">
              <RemoteImage
                src={BRAND_IMAGES.logisticsTruck}
                alt="Packways freight truck on the highway"
                sizes="50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
                  Live GPS Tracking
                </p>
                <p className="mt-2 text-2xl font-bold">
                  Every shipment monitored end to end
                </p>
                <p className="mt-2 text-sm text-white/70">
                  From our Bawana facility to your doorstep across India.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-4 h-36 w-44 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-40 sm:w-52">
              <RemoteImage
                src={BRAND_IMAGES.warehouse}
                alt="Packways warehouse and packaging"
                sizes="200px"
                className="object-cover"
              />
            </div>

            <div className="absolute -left-4 top-8 rounded-2xl border border-navy-100 bg-white p-4 shadow-xl">
              <p className="text-2xl font-extrabold text-orange-500">98.7%</p>
              <p className="text-xs font-medium text-navy-500">On-time delivery</p>
            </div>
          </div>

          <div className="premium-card p-6 sm:p-8">
            <form onSubmit={handleTrack} className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
                <label htmlFor="tracking-number" className="sr-only">
                  Shipment Tracking Number
                </label>
                <input
                  id="tracking-number"
                  type="text"
                  placeholder="Enter tracking ID (e.g. PW-2024-78432)"
                  value={trackingNumber}
                  onChange={(e) => {
                    setTrackingNumber(e.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border border-navy-200 bg-navy-50/50 py-4 pl-12 pr-4 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
              <Button type="submit" size="lg" className="shrink-0" ariaLabel="Track shipment">
                {loading ? "Tracking..." : "Track Shipment"}
              </Button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-navy-400">
              <span>Try:</span>
              {["PW-2024-78432", "PW-2847", "PW-2819"].map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => quickTrack(id)}
                  className="rounded-full bg-navy-50 px-2.5 py-1 font-mono text-navy-600 transition-colors hover:bg-orange-50 hover:text-orange-600"
                >
                  {id}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {initialLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-8 border-t border-navy-100 pt-8 text-center text-sm text-navy-500"
                >
                  Loading shipment data...
                </motion.div>
              ) : error ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  {error}
                </motion.div>
              ) : result ? (
                <motion.div
                  key={result.trackingNumber}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="mt-8 border-t border-navy-100 pt-8"
                >
                  <TrackingResult shipment={result} />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
