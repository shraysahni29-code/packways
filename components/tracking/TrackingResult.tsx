"use client";

import { Package, ArrowRight, Clock, Truck } from "lucide-react";
import type { ShipmentTracking } from "@/lib/tracking-data";
import TrackingTimeline from "./TrackingTimeline";

interface TrackingResultProps {
  shipment: ShipmentTracking;
}

export default function TrackingResult({ shipment }: TrackingResultProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl bg-navy-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/25">
            <Package className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="font-semibold text-navy-950">{shipment.title}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-navy-500">
              {shipment.origin}
              <ArrowRight className="h-3.5 w-3.5" />
              {shipment.destination}
            </p>
            <p className="mt-1 font-mono text-xs text-navy-400">
              {shipment.trackingNumber}
            </p>
          </div>
        </div>

        <div className="flex gap-6 text-sm">
          <div>
            <p className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-navy-400">
              <Truck className="h-3.5 w-3.5" />
              Progress
            </p>
            <p className="mt-1 text-lg font-bold text-orange-500">
              {shipment.progress}%
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-navy-400">
              <Clock className="h-3.5 w-3.5" />
              ETA
            </p>
            <p className="mt-1 font-semibold text-navy-950">{shipment.eta}</p>
          </div>
        </div>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-navy-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-orange-400 transition-all duration-700"
          style={{ width: `${shipment.progress}%` }}
        />
      </div>

      <TrackingTimeline steps={shipment.steps} />

      <p className="text-center text-xs text-navy-400">
        Last updated: {shipment.lastUpdated}
      </p>
    </div>
  );
}
