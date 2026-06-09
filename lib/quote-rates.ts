import type { ServiceSlug } from "@/lib/services-data";

export type ServiceCategory = "packaging" | "logistics";

export const QUOTE_RATES: Record<
  ServiceSlug,
  {
    category: ServiceCategory;
    base: number;
    perKm: number;
    perKg?: number;
    perUnit?: number;
  }
> = {
  "packaging-solutions": { category: "packaging", base: 2500, perKm: 18, perUnit: 8 },
  "offset-printing-solutions": { category: "packaging", base: 3500, perKm: 16, perUnit: 6 },
  "creative-designing-solutions": { category: "packaging", base: 5000, perKm: 12, perUnit: 15 },
  "digital-printing-solutions": { category: "packaging", base: 2000, perKm: 14, perUnit: 10 },
  "air-freight": { category: "logistics", base: 15000, perKm: 45, perKg: 180 },
  "ocean-freight": { category: "logistics", base: 25000, perKm: 8, perKg: 35 },
  "road-transportation": { category: "logistics", base: 3500, perKm: 22, perKg: 12 },
  "warehousing": { category: "logistics", base: 8000, perKm: 10, perKg: 5 },
  "customs-clearance": { category: "logistics", base: 6000, perKm: 5, perKg: 8 },
  "last-mile-delivery": { category: "logistics", base: 500, perKm: 28, perKg: 15 },
  "rail-freight": { category: "logistics", base: 12000, perKm: 12, perKg: 8 },
  "cold-chain-logistics": { category: "logistics", base: 18000, perKm: 35, perKg: 45 },
  "express-courier": { category: "logistics", base: 800, perKm: 32, perKg: 25 },
  "freight-forwarding": { category: "logistics", base: 10000, perKm: 15, perKg: 20 },
  "project-cargo": { category: "logistics", base: 50000, perKm: 55, perKg: 8 },
  "reverse-logistics": { category: "logistics", base: 2000, perKm: 24, perKg: 14 },
};
