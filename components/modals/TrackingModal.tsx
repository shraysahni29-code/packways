"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle } from "lucide-react";
import TrackingResult from "@/components/tracking/TrackingResult";
import {
  isValidTrackingFormat,
  normalizeTrackingNumber,
  type ShipmentTracking,
} from "@/lib/tracking-data";
import { fetchShipmentTracking } from "@/lib/tracking-client";

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  trackingNumber: string;
}

export default function TrackingModal({
  isOpen,
  onClose,
  trackingNumber,
}: TrackingModalProps) {
  const [shipment, setShipment] = useState<ShipmentTracking | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const normalized = normalizeTrackingNumber(trackingNumber);
    if (!normalized || !isValidTrackingFormat(normalized)) {
      setShipment(null);
      setError("Invalid tracking number format.");
      return;
    }

    setLoading(true);
    setError("");
    fetchShipmentTracking(normalized).then(({ shipment: data, error: err }) => {
      setShipment(data ?? null);
      setError(err ?? (!data ? "Shipment not found." : ""));
      setLoading(false);
    });
  }, [isOpen, trackingNumber]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tracking-modal-title"
            className="fixed inset-x-4 top-1/2 z-50 mx-auto max-h-[90vh] max-w-lg -translate-y-1/2 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:inset-x-auto sm:p-8"
            initial={{ opacity: 0, scale: 0.95, y: "-45%" }}
            animate={{ opacity: 1, scale: 1, y: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, y: "-45%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="mb-6 flex items-start justify-between">
              <h2
                id="tracking-modal-title"
                className="text-xl font-bold text-navy-950"
              >
                Shipment Tracking
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-navy-400 transition-colors hover:bg-navy-50 hover:text-navy-700"
                aria-label="Close tracking modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {loading ? (
              <p className="text-center text-sm text-navy-500">
                Loading from database...
              </p>
            ) : error ? (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                {error}
              </div>
            ) : shipment ? (
              <TrackingResult shipment={shipment} />
            ) : null}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
