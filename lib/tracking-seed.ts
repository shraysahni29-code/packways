import type { ShipmentTracking } from "@/lib/tracking-data";
import { lookupShipment } from "@/lib/tracking-data";

export const SEED_TRACKING_NUMBERS = [
  "PW-2024-78432",
  "PW-2847",
  "PW-2831",
  "PW-2819",
] as const;

export function getSeedShipments(): ShipmentTracking[] {
  return SEED_TRACKING_NUMBERS.map((number) => lookupShipment(number)!);
}
