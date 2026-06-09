import type { ShipmentTracking } from "@/lib/tracking-data";

export async function fetchShipmentTracking(
  trackingNumber: string
): Promise<{ shipment?: ShipmentTracking; error?: string }> {
  try {
    const res = await fetch(
      `/api/tracking?number=${encodeURIComponent(trackingNumber)}`
    );
    const data = await res.json();

    if (!res.ok) {
      return { error: data.error ?? "Unable to fetch tracking information." };
    }

    return { shipment: data as ShipmentTracking };
  } catch {
    return { error: "Network error. Please try again." };
  }
}
