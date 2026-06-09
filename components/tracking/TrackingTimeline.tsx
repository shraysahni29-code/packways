"use client";

import { CheckCircle2, Circle, MapPin } from "lucide-react";
import type { TrackingStep } from "@/lib/tracking-data";

interface TrackingTimelineProps {
  steps: TrackingStep[];
  compact?: boolean;
}

export default function TrackingTimeline({
  steps,
  compact = false,
}: TrackingTimelineProps) {
  return (
    <div className="relative">
      <div
        className={`absolute left-[11px] w-0.5 bg-navy-100 ${compact ? "top-2 bottom-2" : "top-3 bottom-3"}`}
      />
      <div className={compact ? "space-y-4" : "space-y-6"}>
        {steps.map((step) => {
          const isCompleted = step.status === "completed";
          const isActive = step.status === "active";

          return (
            <div key={step.label} className="relative flex items-start gap-4">
              {isCompleted ? (
                <CheckCircle2 className="relative z-10 h-6 w-6 shrink-0 text-orange-500" />
              ) : isActive ? (
                <div className="relative z-10 shrink-0">
                  <MapPin className="h-6 w-6 text-orange-500" />
                  <span className="absolute -inset-1 animate-ping rounded-full bg-orange-400/30" />
                </div>
              ) : (
                <Circle className="relative z-10 h-6 w-6 shrink-0 text-navy-200" />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p
                    className={`font-semibold ${
                      isActive
                        ? "text-orange-500"
                        : isCompleted
                          ? "text-navy-950"
                          : "text-navy-300"
                    }`}
                  >
                    {step.label}
                  </p>
                  {step.timestamp && (
                    <span className="text-xs text-navy-400">{step.timestamp}</span>
                  )}
                </div>
                {step.detail && (
                  <p className="mt-0.5 text-sm text-navy-500">{step.detail}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
